import { useMemo, useState } from 'react';
import { Background, Controls, Handle, MarkerType, Position, ReactFlow, useNodesState, type Connection } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { L, tr } from '../lib/i18n';
import { compareFlow, flowOf, hash, lintFlow, shuffle, type FEdge, type FNode, type Flow } from '../lib/algo';
import { useStore } from '../lib/store';
import { Ic } from './kit';

const FN = ({ data }: any) => <div className={`fn ${data.t}${data.bad ? ' badn' : ''}`}>{data.t !== 'start' && <Handle type="target" position={Position.Top} />}<span>{data.x}</span>{data.t === 'cond' ? <><Handle type="source" position={Position.Bottom} id="yes" style={{ left: '28%', background: '#0a9a66' }} /><Handle type="source" position={Position.Bottom} id="no" style={{ left: '72%', background: '#d1345b' }} /></> : data.t !== 'end' && <Handle type="source" position={Position.Bottom} />}</div>;
const types = { f: FN };
const lab = (l: string) => (l === 'yes' ? tr('иә', 'да', 'yes') : l === 'no' ? tr('жоқ', 'нет', 'no') : '');
/** Canvas and an equal list editor: arrows can be drawn, or chosen from menus (keyboard, phone). */
export function FlowEdit({ flow, set, bad, free }: { flow: Flow; set: (f: Flow) => void; bad?: string; free?: boolean }) {
  useStore();
  const slim = innerWidth < 700, C = slim ? 2 : 3, pos = (i: number) => ({ x: (i % C) * (slim ? 195 : 250) + (Math.floor(i / C) % 2) * (slim ? 10 : 40), y: Math.floor(i / C) * (slim ? 105 : 125) });
  const [ns, , onN] = useNodesState<any>(flow.nodes.map((n, i) => ({ id: n.id, type: 'f', position: pos(i), data: n })));
  const nodes = flow.nodes.map((n, i) => ({ ...(ns.find(x => x.id === n.id) ?? { id: n.id, type: 'f', position: pos(i) }), data: { ...n, bad: n.id === bad } }));
  const [add, setAdd] = useState<{ t: FNode['t']; x: string }>({ t: 'proc', x: '' });
  const link = (a: string, l: FEdge['l'], b: string) => set({ ...flow, edges: [...flow.edges.filter(e => !(e.a === a && e.l === l)), ...(b ? [{ a, b, l }] : [])] });
  const con = (c: Connection) => { if (c.source !== c.target || flow.nodes.find(n => n.id === c.source)?.t === 'cond') link(c.source, (c.sourceHandle ?? '') as FEdge['l'], c.target); };
  const nm = (n: FNode) => { const same = flow.nodes.filter(m => m.x === n.x); return n.x + (same.length > 1 ? ` (${same.indexOf(n) + 1})` : ''); };
  return <div className="col">
    <div className="flow"><ReactFlow nodes={nodes} edges={flow.edges.map(e => ({ id: `${e.a}${e.l}${e.b}`, source: e.a, target: e.b, sourceHandle: e.l || undefined, label: lab(e.l), type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed }, style: { strokeWidth: 2 } }))} nodeTypes={types} onNodesChange={onN} onConnect={con} onEdgeClick={(_, e) => link(e.source, (e.sourceHandle ?? '') as FEdge['l'], '')} fitView deleteKeyCode={null} minZoom={.3}><Background /><Controls showInteractive={false} /></ReactFlow></div>
    <small className="mut">{tr('Блоктың төменгі нүктесінен келесі блокқа сызық тарт. Жебені басса, ол өшеді. Ромбта сол жақ нүкте — «иә», оң жақ — «жоқ».', 'Тяни линию от нижней точки блока к следующему. Нажми на стрелку, чтобы удалить её. У ромба левая точка — «да», правая — «нет».', 'Drag from the bottom dot of a block to the next block. Click an arrow to delete it. On a diamond the left dot is yes, the right dot is no.')}</small>
    <details open={slim}><summary>{tr('Жебелерді тізіммен таңдау', 'Выбрать стрелки списком', 'Choose arrows from a list')}</summary><div className="list" style={{ marginTop: 8 }}>{flow.nodes.filter(n => n.t !== 'end').flatMap(n => (n.t === 'cond' ? ['yes', 'no'] : ['']).map(l => <label key={n.id + l} className="drag" style={{ cursor: 'default' }}><code>{nm(n)}{l && ` — ${lab(l)}`} →</code><select style={{ flex: 1 }} value={flow.edges.find(e => e.a === n.id && e.l === l)?.b ?? ''} onChange={e => link(n.id, l as FEdge['l'], e.target.value)}><option value="">…</option>{flow.nodes.filter(m => m.t !== 'start' && (m.id !== n.id || n.t === 'cond')).map(m => <option key={m.id} value={m.id}>{nm(m)}</option>)}</select></label>))}</div></details>
    {free && <div className="row"><select style={{ width: 'auto' }} aria-label={tr('Блок түрі', 'Тип блока', 'Block type')} value={add.t} onChange={e => setAdd({ ...add, t: e.target.value as FNode['t'] })}><option value="proc">{tr('Әрекет', 'Действие', 'Process')}</option><option value="io">{tr('Енгізу / шығару', 'Ввод / вывод', 'Input / output')}</option><option value="cond">{tr('Шарт', 'Условие', 'Decision')}</option><option value="start">{tr('Басы', 'Начало', 'Start')}</option><option value="end">{tr('Соңы', 'Конец', 'End')}</option></select>
      <input style={{ flex: '1 1 200px', width: 'auto' }} maxLength={60} value={add.x} placeholder={tr('Блок мәтіні', 'Текст блока', 'Block text')} onChange={e => setAdd({ ...add, x: e.target.value })} />
      <button className="b" disabled={!add.x.trim() && add.t !== 'start' && add.t !== 'end'} onClick={() => { set({ ...flow, nodes: [...flow.nodes, { id: 'u' + Date.now(), t: add.t, x: add.x.trim() || (add.t === 'start' ? tr('БАСЫ', 'НАЧАЛО', 'START') : tr('СОҢЫ', 'КОНЕЦ', 'END')) }] }); setAdd({ ...add, x: '' }); }}><Ic n="plus" />{tr('Блок қосу', 'Добавить блок', 'Add block')}</button>
      <button className="b" disabled={!flow.nodes.length} onClick={() => { const l = flow.nodes[flow.nodes.length - 1].id; set({ nodes: flow.nodes.slice(0, -1), edges: flow.edges.filter(e => e.a !== l && e.b !== l) }); }}>{tr('Соңғы блокты өшіру', 'Удалить последний блок', 'Delete last block')}</button></div>}
  </div>;
}
export const LintList = ({ f }: { f: Flow }) => { const e = lintFlow(f); return e.length ? <ul className="note warn" style={{ margin: 0, paddingLeft: 32 }}>{e.map(x => <li key={x}>{x}</li>)}</ul> : <p className="note ok" role="status">{tr('Құрылымы дұрыс: басынан соңына дейін барлық жол бар.', 'Структура верна: все пути ведут от начала к концу.', 'The structure is right: every path leads from Start to End.')}</p>; };
/** Rebuild the arrows of a known algorithm. */
export function FlowTask({ algo, onDone }: { algo: string; onDone: (tries: number) => void }) {
  const want = useMemo(() => flowOf(algo), [algo]), [f, set] = useState<Flow>(() => ({ nodes: shuffle(want.nodes, hash(algo)), edges: [] })), [r, setR] = useState<ReturnType<typeof compareFlow> | null>(null), [tries, setT] = useState(0), left = want.edges.length - f.edges.length;
  const name = r?.at && f.nodes.find(n => n.id === r.at)?.x;
  return <div className="col"><FlowEdit flow={f} set={x => { set(x); setR(null); }} bad={r?.ok === false ? r.at : undefined} />
    <div className="row"><button className="b p" disabled={r?.ok} onClick={() => { const x = compareFlow(want, f); setR(x); setT(tries + 1); if (x.ok) onDone(tries + 1); }}><Ic n="check" />{tr('Схеманы тексеру', 'Проверить схему', 'Check the flowchart')}</button><button className="b" onClick={() => { set({ ...f, edges: [] }); setR(null); }}>{tr('Тазалау', 'Очистить', 'Clear')}</button>{left > 0 && <span className="mut">{tr(`Тағы ${left} жебе керек`, `Нужно ещё стрелок: ${left}`, `${left} more arrows needed`)}</span>}
      {tries >= 3 && !r?.ok && <button className="b" onClick={() => { set({ ...f, edges: want.edges }); setR(null); }}>{tr('Үлгіні көрсету', 'Показать образец', 'Show the model')}</button>}</div>
    {r && <p role="status" className={'note ' + (r.ok ? 'ok' : 'bad')}>{r.ok ? tr('Схема дұрыс!', 'Схема верна!', 'The flowchart is right!') : tr(`«${name}» блогынан${r.l ? ` «${lab(r.l)}»` : ''} шыққан жебені тексер.`, `Проверь стрелку${r.l ? ` «${lab(r.l)}»` : ''} из блока «${name}».`, `Check the${r.l ? ` ${lab(r.l)}` : ''} arrow leaving “${name}”.`)}</p>}</div>;
}
void L;
