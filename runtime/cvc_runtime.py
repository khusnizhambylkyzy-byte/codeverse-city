"""CodeVerse City runtime: runs learner code with limits, input replay, tracing,
a drawing-command turtle and a warehouse robot. Same file runs in Pyodide and in CPython tests."""
import sys, io, ast, json, os, time, types, random, builtins, math, traceback, collections

MAX_OUT, MAX_CMDS = 20000, 20000
BLOCKED = {'js', 'pyodide', 'pyodide_js', '_pyodide', '_pyodide_core', 'os', 'subprocess', 'socket', 'shutil', 'ctypes',
           'importlib', 'urllib', 'http', 'multiprocessing', 'threading', 'asyncio', 'webbrowser', 'pathlib', 'cvc_runtime', 'micropip'}
heap = lambda: 0          # replaced by the worker with the real WebAssembly heap size
HEAP_LIMIT = 512 * 1024 * 1024

class NeedInput(BaseException): pass
class TimeLimit(BaseException): pass
class MemLimit(BaseException): pass
class OutLimit(BaseException): pass

# ---------- turtle ----------
CMDS = []
def _emit(*a):
    if len(CMDS) >= MAX_CMDS: raise OutLimit()
    CMDS.append(list(a))

class Turtle:
    _n = 0
    def __init__(self, shape='classic', visible=True):
        self.i = Turtle._n; Turtle._n += 1
        self._x = self._y = self._h = 0.0
        self._down = True; self._w = 1; self._pc = 'black'; self._fc = 'black'; self._sp = 3; self._vis = visible; self._fill = None; self._shape = shape
        _emit('new', self.i, shape, visible)
    def _go(self, x, y):
        x, y = float(x), float(y)
        _emit('line' if self._down else 'move', self.i, round(self._x, 2), round(self._y, 2), round(x, 2), round(y, 2), self._pc, self._w)
        self._x, self._y = x, y
        if self._fill is not None: self._fill.append((round(x, 2), round(y, 2)))
    def forward(self, d):
        a = math.radians(self._h); self._go(self._x + d * math.cos(a), self._y + d * math.sin(a))
    fd = forward
    def back(self, d): self.forward(-d)
    bk = backward = back
    def setheading(self, a): self._h = a % 360; _emit('turn', self.i, round(self._h, 2))
    seth = setheading
    def left(self, a): self.setheading(self._h + a)
    lt = left
    def right(self, a): self.setheading(self._h - a)
    rt = right
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._go(x, y)
    setpos = setposition = goto
    def teleport(self, x, y): d, self._down = self._down, False; self._go(x, y); self._down = d
    def setx(self, x): self._go(x, self._y)
    def sety(self, y): self._go(self._x, y)
    def home(self): self._go(0, 0); self.setheading(0)
    def circle(self, r, extent=360, steps=None):
        n = steps or max(8, min(60, int(abs(r) * abs(extent) / 360 / 2) + 12))
        w = extent / n; l = 2 * r * math.sin(math.radians(w / 2))
        if r < 0: w, l = -w, -l
        h = self._h + w / 2; h0 = self._h
        for _ in range(n):
            a = math.radians(h); self._go(self._x + l * math.cos(a), self._y + l * math.sin(a)); h += w
        self.setheading(h0 + w * n)
    def dot(self, size=None, *color):
        c = _col(color) if color else self._pc
        _emit('dot', self.i, round(self._x, 2), round(self._y, 2), size or max(self._w + 4, self._w * 2), c)
    def stamp(self): _emit('stamp', self.i, round(self._x, 2), round(self._y, 2), round(self._h, 2), self._fc, self._shape); return len(CMDS)
    def penup(self): self._down = False
    pu = up = penup
    def pendown(self): self._down = True
    pd = down = pendown
    def isdown(self): return self._down
    def pensize(self, w=None):
        if w is None: return self._w
        self._w = w
    width = pensize
    def pencolor(self, *c):
        if not c: return self._pc
        self._pc = _col(c)
    def fillcolor(self, *c):
        if not c: return self._fc
        self._fc = _col(c)
    def color(self, *c):
        if not c: return self._pc, self._fc
        if len(c) == 2: self._pc, self._fc = _col(c[:1]), _col(c[1:])
        else: self._pc = self._fc = _col(c)
    def begin_fill(self): self._fill = [(round(self._x, 2), round(self._y, 2))]; _emit('bf', self.i)
    def end_fill(self):
        if self._fill: _emit('fill', self.i, self._fill, self._fc)
        self._fill = None
    def filling(self): return self._fill is not None
    def shape(self, n=None):
        if n is None: return self._shape
        if n not in ('arrow', 'turtle', 'circle', 'square', 'triangle', 'classic'): raise TurtleError('There is no shape named ' + str(n))
        self._shape = n; _emit('shape', self.i, n)
    def shapesize(self, *a, **k): pass
    def speed(self, s=None):
        if s is None: return self._sp
        s = {'fastest': 0, 'fast': 10, 'normal': 6, 'slow': 3, 'slowest': 1}.get(s, s)
        self._sp = s if 0 <= s <= 10 else 0; _emit('speed', self.i, self._sp)
    def hideturtle(self): self._vis = False; _emit('vis', self.i, False)
    ht = hideturtle
    def showturtle(self): self._vis = True; _emit('vis', self.i, True)
    st = showturtle
    def isvisible(self): return self._vis
    def position(self): return (round(self._x, 2), round(self._y, 2))
    pos = position
    def xcor(self): return round(self._x, 6)
    def ycor(self): return round(self._y, 6)
    def heading(self): return round(self._h, 6)
    def distance(self, x, y=None):
        if y is None: x, y = x
        return math.hypot(self._x - x, self._y - y)
    def towards(self, x, y=None):
        if y is None: x, y = x
        return math.degrees(math.atan2(y - self._y, x - self._x)) % 360
    def write(self, s, move=False, align='left', font=('Arial', 8, 'normal')):
        _emit('text', self.i, round(self._x, 2), round(self._y, 2), str(s), self._pc, align, font[1] if len(font) > 1 else 8)
    def clear(self): _emit('clear', self.i)
    def reset(self): self.__init__(); _emit('clear', self.i)
    def getscreen(self): return Screen()

class TurtleError(Exception): pass
def _col(c):
    if len(c) == 1: c = c[0]
    if isinstance(c, str):
        if not c or (not c.startswith('#') and not c.replace(' ', '').isalnum()): raise TurtleError('bad color string: ' + str(c))
        return c.lower()
    if isinstance(c, (tuple, list)) and len(c) == 3:
        k = 255 if all(isinstance(v, (int, float)) and v <= 1 for v in c) else 1
        return '#%02x%02x%02x' % tuple(max(0, min(255, int(v * k))) for v in c)
    raise TurtleError('bad color arguments: ' + str(c))

class Screen:
    def bgcolor(self, *c): _emit('bg', 0, _col(c)) if c else None
    def setup(self, *a, **k): pass
    def title(self, *a): pass
    def tracer(self, *a): pass
    def update(self): pass
    def colormode(self, *a): pass
    def mainloop(self): pass
    def exitonclick(self): pass
    def window_width(self): return 480
    def window_height(self): return 400

def make_turtle():
    CMDS.clear(); Turtle._n = 0
    mod = types.ModuleType('turtle'); box = []
    def main():
        if not box: box.append(Turtle())
        return box[0]
    names = [n for n in dir(Turtle) if not n.startswith('_')]
    def wrap(n):
        def f(*a, **k): return getattr(main(), n)(*a, **k)
        f.__name__ = n; return f
    for n in names: setattr(mod, n, wrap(n))
    for n in dir(Screen):
        if not n.startswith('_'): setattr(mod, n, getattr(Screen(), n))
    mod.done = mod.mainloop
    mod.Turtle = mod.Pen = mod.RawTurtle = Turtle; mod.Screen = Screen
    mod.__all__ = [n for n in dir(mod) if not n.startswith('_')]
    return mod

# ---------- warehouse robot (Robot Factory game) ----------
class RobotError(Exception): pass
def make_robot(world):
    mod = types.ModuleType('robot')
    st = dict(x=world.get('x', 0), y=world.get('y', 0), d=world.get('d', 0), got=0)
    walls = {tuple(w) for w in world.get('walls', [])}; items = {tuple(i) for i in world.get('items', [])}
    W, H = world.get('w', 8), world.get('h', 6); D = [(1, 0), (0, 1), (-1, 0), (0, -1)]
    def free():
        nx, ny = st['x'] + D[st['d']][0], st['y'] + D[st['d']][1]
        return 0 <= nx < W and 0 <= ny < H and (nx, ny) not in walls
    def move(n=1):
        for _ in range(n):
            if not free(): raise RobotError('wall ahead')
            st['x'] += D[st['d']][0]; st['y'] += D[st['d']][1]; _emit('r', st['x'], st['y'], st['d'], st['got'])
    def left(): st['d'] = (st['d'] - 1) % 4; _emit('r', st['x'], st['y'], st['d'], st['got'])
    def right(): st['d'] = (st['d'] + 1) % 4; _emit('r', st['x'], st['y'], st['d'], st['got'])
    def pick():
        if (st['x'], st['y']) not in items: raise RobotError('nothing to pick here')
        items.discard((st['x'], st['y'])); st['got'] += 1; _emit('r', st['x'], st['y'], st['d'], st['got'], 'pick')
    mod.move, mod.left, mod.right, mod.pick = move, left, right, pick
    mod.path_clear = free; mod.on_item = lambda: (st['x'], st['y']) in items
    mod.state = lambda: dict(st, left=len(items))
    mod.__all__ = ['move', 'left', 'right', 'pick', 'path_clear', 'on_item']
    return mod

# ---------- running ----------
class Out(io.TextIOBase):
    def __init__(self): self.b = []; self.n = 0
    def write(self, s):
        self.n += len(s); self.b.append(s)
        if self.n > MAX_OUT: raise OutLimit()
        return len(s)
    def text(self): return ''.join(self.b)[:MAX_OUT]

def _safe(v):
    try: r = repr(v)
    except Exception: r = '?'
    return r if len(r) < 60 else r[:57] + '...'

def run(code, inputs=(), files=None, seed=1, limit=8.0, trace=False, world=None):
    """Returns dict(out, plain, err, need, cmds, files, steps). `plain` leaves out input() prompts."""
    here = os.getcwd()
    for f in os.listdir('.'):
        if os.path.isfile(f): os.remove(f)
    for n, s in (files or {}).items():
        with open(n, 'w', encoding='utf-8') as fh: fh.write(s)
    out, prompts, queue, steps = Out(), [], list(inputs), []
    tm = make_turtle(); rb = make_robot(world or {})
    random.seed(seed)
    real_import, real_open, start = builtins.__import__, builtins.open, time.time()
    opened = []
    def imp(name, g=None, l=None, fl=(), lv=0):
        if g and g.get('__name__') == '__main__' and name.split('.')[0] in BLOCKED:
            raise ImportError(f"module '{name}' is not available in CodeVerse City")
        return real_import(name, g, l, fl, lv)
    def inp(prompt=''):
        out.write(str(prompt)); prompts.append((len(out.b) - 1))
        if not queue: raise NeedInput()
        v = str(queue.pop(0)); out.write(v + '\n'); prompts.append(len(out.b) - 1); return v
    def opn(name, mode='r', *a, **k):
        if not isinstance(name, str) or '/' in name or '\\' in name or name.startswith('.'):
            raise PermissionError('only files in your own project folder can be opened')
        if 'b' not in mode: k.setdefault('encoding', 'utf-8')
        fh = real_open(name, mode, *a, **k); opened.append(fh); return fh
    b = dict(vars(builtins)); b.update(__import__=imp, input=inp, open=opn)
    for n in ('breakpoint', 'help'): b.pop(n, None)
    ns = {'__name__': '__main__', '__builtins__': b}
    cnt = [0]
    def tr(frame, ev, arg):
        if frame.f_code.co_filename != '<city>': return None
        cnt[0] += 1
        if cnt[0] % 1000 == 0:
            if time.time() - start > limit: raise TimeLimit()
            if heap() > HEAP_LIMIT: raise MemLimit()
        if trace and ev == 'line' and len(steps) < 400:
            steps.append([frame.f_lineno, {k: _safe(v) for k, v in frame.f_locals.items()
                          if not k.startswith('_') and not isinstance(v, (types.ModuleType, types.FunctionType, type)) and not callable(v)}, len(out.text())])
        return tr
    err, need = None, False
    so, se = sys.stdout, sys.stderr
    old = {k: sys.modules.get(k) for k in ('turtle', 'robot')}
    sys.modules['turtle'], sys.modules['robot'] = tm, rb
    try:
        obj = compile(code, '<city>', 'exec')
        sys.stdout = sys.stderr = out
        sys.settrace(tr)
        try: exec(obj, ns)
        finally: sys.settrace(None)
        if trace: steps.append([0, {k: _safe(v) for k, v in ns.items() if not k.startswith('_') and not isinstance(v, types.ModuleType) and not callable(v)}, len(out.text())])
    except NeedInput: need = True
    except TimeLimit: err = dict(type='TimeLimit', msg='', line=0)
    except (MemLimit, MemoryError): err = dict(type='MemoryError', msg='', line=0)
    except OutLimit: err = dict(type='OutputLimit', msg='', line=0)
    except SystemExit: pass
    except SyntaxError as e: err = dict(type=type(e).__name__, msg=str(e.msg), line=e.lineno or 0)
    except BaseException as e:
        ln = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == '<city>']
        err = dict(type=type(e).__name__, msg=str(e), line=ln[-1] if ln else 0)
    finally:
        sys.settrace(None); sys.stdout, sys.stderr = so, se
        for k, v in old.items():
            if v is None: sys.modules.pop(k, None)
            else: sys.modules[k] = v
        unclosed = sum(not f.closed for f in opened)
        for f in opened:
            try: f.close()
            except Exception: pass
    fs = {}
    for f in sorted(os.listdir('.')):
        if os.path.isfile(f):
            try: fs[f] = real_open(f, encoding='utf-8').read()[:20000]
            except Exception: fs[f] = '<binary>'
    plain = ''.join(s for i, s in enumerate(out.b) if i not in set(prompts))
    return dict(out=out.text(), plain=plain, err=err, need=need, cmds=list(CMDS), files=fs, steps=steps, unclosed=unclosed,
                robot=rb.state() if world else None)

# ---------- checking ----------
def features(code):
    t = ast.parse(code); c = collections.Counter()
    N = {ast.For: 'for', ast.While: 'while', ast.FunctionDef: 'def', ast.Return: 'return', ast.JoinedStr: 'fstr', ast.Break: 'break', ast.Continue: 'continue',
         ast.Slice: 'slice', ast.List: 'list', ast.Tuple: 'tuple', ast.And: 'and', ast.Or: 'or', ast.Not: 'not', ast.With: 'with',
         ast.Pow: 'op:**', ast.FloorDiv: 'op://', ast.Mod: 'op:%', ast.Add: 'op:+', ast.Mult: 'op:*', ast.Div: 'op:/', ast.Sub: 'op:-', ast.Compare: 'compare'}
    for n in ast.walk(t):
        for k, v in N.items():
            if isinstance(n, k): c[v] += 1
        if isinstance(n, (ast.In, ast.NotIn)): c['op:in'] += 1
        if isinstance(n, ast.If):
            c['if'] += 1
            if n.orelse: c['elif' if len(n.orelse) == 1 and isinstance(n.orelse[0], ast.If) else 'else'] += 1
        if isinstance(n, (ast.For, ast.While)):
            if n.orelse: c['loopelse'] += 1
            if any(isinstance(k, (ast.For, ast.While)) for k in ast.walk(n) if k is not n): c['nested'] += 1
        if isinstance(n, ast.Call):
            f = n.func; c['call:' + (f.id if isinstance(f, ast.Name) else getattr(f, 'attr', '?'))] += 1
        if isinstance(n, ast.Assign): c['var'] += 1
    return c

def missing(code, req):
    c = features(code); r = []
    for q in req or []:
        k, _, n = q.partition('*') if not q.startswith('op:*') else (q, '', '')
        if sum(c[a] for a in k.split('|')) < int(n or 1): r.append(q)
    return r

def norm(s): return '\n'.join(l.rstrip() for l in s.replace('\r', '').strip('\n').split('\n')).strip()

def drawing(cmds):
    """Order- and direction-independent summary of a drawing, so any correct route is accepted."""
    ln, pts, fills, dots, txt = collections.Counter(), [], [], [], []
    for c in cmds:
        if c[0] == 'line':
            ln[f'{c[6]}|{c[7]}'] += math.hypot(c[4] - c[2], c[5] - c[3]); pts += [(c[2], c[3]), (c[4], c[5])]
        elif c[0] == 'fill': fills.append([c[3], abs(round(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(c[2], c[2][1:] + c[2][:1])) / 2 / 20))])
        elif c[0] == 'dot': dots.append([c[5], round(c[2] / 5), round(c[3] / 5), round(c[4])])
        elif c[0] == 'text': txt.append(c[4])
    ln = {k: round(v / 5) for k, v in ln.items() if v > .5}
    box = [round((max(p[i] for p in pts) - min(p[i] for p in pts)) / 5) for i in (0, 1)] if pts else []
    if dots:
        x0, y0 = min(q[1] for q in dots), min(q[2] for q in dots); dots = [[q[0], q[1] - x0, q[2] - y0, q[3]] for q in dots]
    return dict(lines=ln, box=box, fills=sorted(fills), dots=sorted(dots), text=txt)

def near(a, b):
    if isinstance(a, dict): return isinstance(b, dict) and a.keys() == b.keys() and all(near(a[k], b[k]) for k in a)
    if isinstance(a, list): return isinstance(b, list) and len(a) == len(b) and all(near(p, q) for p, q in zip(a, b))
    if isinstance(a, (int, float)) and isinstance(b, (int, float)): return abs(a - b) <= max(1, abs(a) * .02)
    return a == b

def check(code, sol, tests=None, files=None, req=None, compare=True, seed=1):
    """Run learner code against the reference solution on every test. Nothing is hard-coded."""
    res = []
    try: miss = missing(code, req)
    except SyntaxError as e: return dict(ok=False, missing=[], tests=[dict(ok=False, inp=[], got='', want='', err=dict(type=type(e).__name__, msg=str(e.msg), line=e.lineno or 0))])
    for raw in tests or ['']:
        i = raw.split('|') if raw else []
        a = run(code, i, files, seed)
        r = dict(inp=i, got=a['plain'], want='', err=a['err'], cmds=a['cmds'], files=a['files'])
        if a['need']: r['err'] = dict(type='ExtraInput', msg='', line=0)
        if compare:
            b = run(sol, i, files, seed); r['want'] = b['plain']
            same_draw = near(drawing(b['cmds']), drawing(a['cmds']))
            same_files = all(norm(a['files'].get(k, '\0')) == norm(v) for k, v in b['files'].items())
            r['draw'], r['filesok'] = same_draw, same_files
            r['wantFiles'] = {k: v for k, v in b['files'].items() if v != (files or {}).get(k)}
            r['ok'] = not r['err'] and norm(a['plain']) == norm(b['plain']) and same_draw and same_files
        else: r['ok'] = not r['err'] and bool(norm(a['plain']) or a['cmds'] or a['files'] != (files or {}))
        res.append(r)
    return dict(ok=all(r['ok'] for r in res) and not miss, missing=miss, tests=res)

def handle(js):
    q = json.loads(js); k = q.pop('kind')
    if k == 'run': return json.dumps(run(**q))
    if k == 'check': return json.dumps(check(**q))
    if k == 'features': return json.dumps(features(q['code']))
