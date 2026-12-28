// Runs learner Python inside a dedicated Web Worker: no page access, no network after start-up.
// The page terminates this worker if it stops answering, so an endless loop can never freeze the site.
const base = new URL('./', self.location.href).href;

// The standard library ships as readable source (stdlib.json); Pyodide expects a zip, so build one in memory.
const crcT = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
function zip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let off = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = enc.encode(name), d = enc.encode(text), h = new DataView(new ArrayBuffer(30)), e = new DataView(new ArrayBuffer(46)), c = crc(d);
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(12, 0x5821, true); h.setUint32(14, c, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, n.length, true);
    e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(14, 0x5821, true); e.setUint32(16, c, true); e.setUint32(20, d.length, true); e.setUint32(24, d.length, true); e.setUint16(28, n.length, true); e.setUint32(42, off, true);
    parts.push(h.buffer, n, d); dir.push(e.buffer, n); off += 30 + n.length + d.length;
  }
  const size = dir.reduce((s, b) => s + b.byteLength, 0), z = new DataView(new ArrayBuffer(22)), count = dir.length / 2;
  z.setUint32(0, 0x06054b50, true); z.setUint16(8, count, true); z.setUint16(10, count, true); z.setUint32(12, size, true); z.setUint32(16, off, true);
  return new Blob([...parts, ...dir, z.buffer]).arrayBuffer();
}

const ready = (async () => {
  const [lib, mod] = await Promise.all([
    fetch(base + 'stdlib.json').then(r => r.json()), import(base + 'pyodide.mjs')]);
  const archive = await zip(lib), real = self.fetch;
  self.fetch = (u, o) => String(u).endsWith('python_stdlib.zip') ? Promise.resolve(new Response(archive.slice(0))) : real(u, o);
  const py = await mod.loadPyodide({ indexURL: base });
  py.runPython(`import sys, os
import cvc_runtime
os.makedirs('/city', exist_ok=True); os.chdir('/city')`);
  const rt = py.pyimport('cvc_runtime');
  rt.heap = () => py._module.HEAP8.length;
  // Learner code must not reach the browser or the network.
  for (const n of ['js', 'pyodide_js']) try { py.unregisterJsModule(n); } catch {}
  for (const n of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'indexedDB', 'caches', 'BroadcastChannel', 'Worker', 'WebTransport'])
    try { Object.defineProperty(self, n, { value: undefined, configurable: false }); } catch {}
  return rt;
})();
ready.then(() => postMessage({ ready: true }), e => postMessage({ fatal: String(e?.message ?? e) }));
onmessage = async ({ data }) => {
  try { const rt = await ready; postMessage({ id: data.id, res: JSON.parse(rt.handle(JSON.stringify(data.req))) }); }
  catch (e) { postMessage({ id: data.id, error: String(e?.message ?? e) }); }
};
