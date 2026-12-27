"""Translate the decompiled Lingo of the game to JavaScript.

    python pipeline/lingo2js.py

Reads work/lingo/<CAST>/ (made by extract.py) and writes src/lingo/<cast>.js. Every handler becomes a
generator: `updateStage` and the loops that wait for the mouse or a sound yield one rendered frame.
The result is checked in; src/lingo/ is the game logic and follows the original handler by handler.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import director as D

OUT = D.ROOT / 'src' / 'lingo'
# Authoring-time debug helpers of the shared cast (member search and memory reports); the game never calls them.
SKIP_SCRIPTS = {('SHARED', 'MovieScript 6'), ('SHARED', 'MovieScript 8')}
SKIP_HANDLERS = {'findhighcast'}

TOKEN = re.compile(r'\s*(?:(?P<num>\d+(?:\.\d+)?)|(?P<str>"[^"]*")|(?P<sym>#\w+)|(?P<id>[A-Za-z_]\w*)'
                   r'|(?P<op><>|<=|>=|&&|[-+*/=<>&()\[\],:.]))')
WAITS = {'stilldown', 'soundbusy', 'rollover'}
CONSTANTS = {'empty': '""', 'quote': "'\"'", 'return': '"\\n"', 'space': '" "', 'void': 'undefined', 'true': '1',
             'false': '0'}
CHUNKS = {'char', 'line', 'word', 'item'}


def tokens(line):
    out, pos = [], 0
    line = line.rstrip()
    while pos < len(line):
        m = TOKEN.match(line, pos)
        if not m:
            raise SyntaxError(f'bad token in {line!r} at {pos}')
        kind = m.lastgroup
        out.append((kind, m.group(kind)))
        pos = m.end()
    return out


class Line:
    def __init__(self, text):
        self.text = text
        self.t = tokens(text)
        self.i = 0

    def peek(self, ahead=0):
        i = self.i + ahead
        return self.t[i] if i < len(self.t) else (None, None)

    def word(self, ahead=0):
        kind, value = self.peek(ahead)
        return value.lower() if kind == 'id' else value

    def take(self, expected=None):
        kind, value = self.peek()
        if kind is None or (expected and self.word() != expected):
            raise SyntaxError(f'expected {expected or "a token"} in {self.text!r}')
        self.i += 1
        return value

    def accept(self, word):
        if self.word() == word:
            self.i += 1
            return True
        return False

    def done(self):
        return self.i >= len(self.t)


class Handler:
    def __init__(self, name, params, global_names, properties):
        self.name = name
        self.params = params
        self.globals = set(global_names)
        self.properties = properties
        self.locals = []
        self.temp = 0

    # ----- names -----
    def var(self, name):
        n = name.lower()
        if n in CONSTANTS:
            return CONSTANTS[n]
        if n == 'me' and self.properties:
            return 'me'
        if n in self.globals:
            return f'G.{n}'
        if n in self.properties:
            return f'me.{n}'
        if n not in self.params and n not in self.locals:
            self.locals.append(n)
        return f'v_{n}'

    # ----- expressions -----
    def expr(self, ln):
        return self.binary(ln, 0)

    LEVELS = [['or'], ['and'], ['=', '<>', '<', '>', '<=', '>=', 'contains'], ['&', '&&'], ['+', '-'], ['*', '/', 'mod']]
    FUNCS = {'=': 'R.eq', '<>': '!R.eq', '<': 'R.lt', '>': 'R.gt', '<=': 'R.le', '>=': 'R.ge', 'contains': 'R.contains',
             '&': 'R.cat', '&&': 'R.cat2', '+': 'R.add', '/': 'R.div'}

    def binary(self, ln, level):
        if level == len(self.LEVELS):
            return self.unary(ln)
        left = self.binary(ln, level + 1)
        while ln.word() in self.LEVELS[level]:
            op = ln.take().lower()
            right = self.binary(ln, level + 1)
            if op == 'or':
                left = f'(R.truth({left}) || R.truth({right}) ? 1 : 0)'
            elif op == 'and':
                left = f'(R.truth({left}) && R.truth({right}) ? 1 : 0)'
            elif op in self.FUNCS:
                f = self.FUNCS[op]
                left = f'(R.eq({left}, {right}) ? 0 : 1)' if op == '<>' else f'{f}({left}, {right})'
            elif op == 'mod':
                left = f'({left} % {right})'
            else:
                left = f'({left} {op} {right})'
        return left

    def unary(self, ln):
        if ln.accept('not'):
            return f'(R.truth({self.unary(ln)}) ? 0 : 1)'
        if ln.accept('-'):
            return f'(-{self.unary(ln)})'
        value = self.primary(ln)
        while ln.word() == '.':
            ln.take()
            prop = ln.take().lower()
            value = f'R.get({value}, "{prop}")'
        return value

    def args(self, ln, close):
        out = []
        while not ln.accept(close):
            out.append(self.expr(ln))
            ln.accept(',')
        return out

    def primary(self, ln):
        kind, value = ln.peek()
        word = ln.word()
        if kind == 'num':
            ln.take()
            return value
        if kind == 'str':
            ln.take()
            return json.dumps(value[1:-1])
        if kind == 'sym':
            ln.take()
            return json.dumps(value[1:].lower())
        if word == '(':
            ln.take()
            e = self.expr(ln)
            ln.take(')')
            return f'({e})'
        if word == '[':
            ln.take()
            if ln.accept(':'):
                ln.take(']')
                return 'R.proplist([])'
            items, pairs = [], []
            while not ln.accept(']'):
                e = self.expr(ln)
                if ln.accept(':'):
                    pairs.append(f'[{e}, {self.expr(ln)}]')
                else:
                    items.append(e)
                ln.accept(',')
            return f'R.proplist([{", ".join(pairs)}])' if pairs else f'[{", ".join(items)}]'
        if word == 'the':
            return self.the(ln)
        if word == 'sprite':
            ln.take()
            a = self.binary(ln, 4)
            if ln.word() not in ('within', 'intersects'):
                return a
            op = ln.take().lower()
            return f'R.{op}({a}, {self.binary(ln, 4)})'
        if word in CHUNKS and ln.peek(1)[0] in ('num', 'id') and ln.peek(1)[1] != '(':
            kind_, first, last, source = self.chunk(ln)
            return f'R.chunk("{kind_}", {first}, {last}, {source})'
        if kind == 'id':
            ln.take()
            if ln.accept('('):
                return self.call(word, self.args(ln, ')'))
            return self.var(word)
        raise SyntaxError(f'unexpected {value!r} in {ln.text!r}')

    def chunk(self, ln):
        kind = ln.take().lower()
        first = self.binary(ln, 4)
        last = self.binary(ln, 4) if ln.accept('to') else first
        ln.take('of')
        return kind, first, last, self.binary(ln, 4)

    def the(self, ln):
        ln.take('the')
        name = ln.take().lower()
        if name == 'number' and ln.accept('of'):
            what = ln.take().lower()
            if what == 'member':
                return f'R.memberNumber({self.unary(ln)})'
            if what == 'lines':
                ln.take('in')
                return f'R.lineCount({self.unary(ln)})'
            raise SyntaxError(f'the number of {what} in {ln.text!r}')
        if ln.accept('of'):
            if ln.accept('sprite'):
                return f'R.spriteProp({self.binary(ln, 4)}, "{name}")'
            if ln.word() == 'member' and ln.peek(1)[1] != '(':
                ln.take()
                return f'R.get(R.member({self.binary(ln, 4)}), "{name}")'
            return f'R.get({self.unary(ln)}, "{name}")'
        return f'R.the("{name}")'

    def call(self, name, args):
        joined = ', '.join(args)
        return f'(yield* R.call("{name}", [{joined}]))'

    # ----- statements -----
    def assign(self, ln, value_of):
        """Parse an assignment target and return the statement that stores `value_of()` in it."""
        word = ln.word()
        if word == 'the':
            ln.take()
            name = ln.take().lower()
            if ln.accept('of'):
                owner = ln.take().lower()
                index = self.binary(ln, 4)
                value = value_of()
                if owner == 'sprite':
                    return f'R.setSprite({index}, "{name}", {value});'
                if owner == 'member':
                    return f'R.set(R.member({index}), "{name}", {value});'
                raise SyntaxError(f'set the {name} of {owner} in {ln.text!r}')
            return f'R.setThe("{name}", {value_of()});'
        if word in CHUNKS:
            kind = ln.take().lower()
            first = self.binary(ln, 4)
            last = self.binary(ln, 4) if ln.accept('to') else first
            ln.take('of')
            target = self.var(ln.take())
            return f'{target} = R.putChunk("{kind}", {first}, {last}, {target}, {value_of()});'
        if word == 'field':
            ln.take()
            name = self.binary(ln, 4)
            return f'R.setField({name}, {value_of()});'
        target = self.unary(ln)
        m = re.fullmatch(r'R\.get\((.*), "(\w+)"\)', target, re.S)
        if m:
            return f'R.set({m.group(1)}, "{m.group(2)}", {value_of()});'
        if not re.fullmatch(r'(G|me)\.\w+|v_\w+', target):
            raise SyntaxError(f'cannot assign to {target} in {ln.text!r}')
        return f'{target} = {value_of()};'

    def statement(self, ln):
        word = ln.word()
        nxt = ln.peek(1)[1]
        if word == 'global':
            ln.take()
            while not ln.done():
                self.globals.add(ln.take().lower())
                ln.accept(',')
            return ''
        if word == 'set':
            ln.take()
            # `set <target> to <value>`: find the target first, then read the value after `to`.
            def value():
                ln.take('to')
                return self.expr(ln)
            return self.assign(ln, value)
        if word == 'put' and nxt != '(':
            ln.take()
            value = self.expr(ln)
            if ln.done():
                return f'console.log({value});'
            mode = ln.take().lower()
            if mode == 'into':
                return self.assign(ln, lambda: value)
            if mode == 'after':
                target = self.var(ln.take())
                return f'{target} = R.cat({target}, {value});'
            raise SyntaxError(f'put {mode} in {ln.text!r}')
        if word == 'delete':
            ln.take()
            kind = ln.take().lower()
            first = self.binary(ln, 4)
            last = self.binary(ln, 4) if ln.accept('to') else first
            ln.take('of')
            target = self.var(ln.take())
            return f'{target} = R.deleteChunk("{kind}", {first}, {last}, {target});'
        if word == 'exit':
            ln.take()
            if ln.accept('repeat'):
                return 'break;'
            return 'return;'
        if word == 'next' and nxt and nxt.lower() == 'repeat':
            return 'continue;'
        if word == 'return':
            ln.take()
            return 'return;' if ln.done() else f'return {self.expr(ln)};'
        if word == 'play' and nxt != '(':
            ln.take()
            if ln.accept('done'):
                return 'R.playDone();'
            ln.take('frame')
            return f'R.playFrame({self.expr(ln)});'
        if word == 'sound' and nxt != '(':
            ln.take()
            verb = ln.take().lower()
            args = [self.expr(ln)]
            while ln.accept(','):
                args.append(self.expr(ln))
            return f'R.sound.{verb}({", ".join(args)});'
        if word == 'the':
            def value():
                ln.take('=')
                return self.expr(ln)
            return self.assign(ln, value)
        # assignment or command call
        save = ln.i
        if ln.peek()[0] == 'id':
            start = self.unary_target(ln)
            if start and ln.word() == '=':
                ln.i = save

                def value():
                    ln.take('=')
                    return self.expr(ln)
                return self.assign(ln, value)
            ln.i = save
        name = ln.take().lower()
        if ln.accept('('):
            call = self.call(name, self.args(ln, ')'))
        else:
            args = []
            while not ln.done():
                args.append(self.expr(ln))
                ln.accept(',')
            call = self.call(name, args)
        return call[1:-1] + ';'

    def unary_target(self, ln):
        """Skip over a possible assignment target. True when the next token can follow one."""
        if ln.word() in CHUNKS:
            return False
        ln.take()
        depth = 0
        while not ln.done():
            w = ln.word()
            if w == '(':
                depth += 1
            elif w == ')':
                depth -= 1
            elif depth == 0:
                if w == '.':
                    ln.take()
                else:
                    break
            ln.take()
        return True


def block(h, lines, pos, indent):
    """Translate statements until a line that closes the block. Returns (js, position of that line)."""
    out = []
    pad = '  ' * indent
    while pos < len(lines):
        ln = Line(lines[pos])
        first = ln.word()
        if first in ('end', 'else'):
            return out, pos
        if first == 'if':
            ln.take()
            cond = h.expr(ln)
            ln.take('then')
            out.append(f'{pad}if (R.truth({cond})) {{')
            body, pos = block(h, lines, pos + 1, indent + 1)
            out += body
            closers = 1
            while True:
                ln = Line(lines[pos])
                if ln.accept('else'):
                    if ln.accept('if'):
                        cond = h.expr(ln)
                        ln.take('then')
                        out.append(f'{pad}}} else if (R.truth({cond})) {{')
                    else:
                        out.append(f'{pad}}} else {{')
                    body, pos = block(h, lines, pos + 1, indent + 1)
                    out += body
                    continue
                ln.take('end')
                ln.take('if')
                break
            out.append(pad + '}' * closers)
            pos += 1
            continue
        if first == 'repeat':
            ln.take()
            if ln.accept('while'):
                start = ln.i
                cond = h.expr(ln)
                words = {v.lower() for k, v in ln.t[start:] if k == 'id'}
                head = f'while (R.truth({cond})) {{'
                waits = bool(words & WAITS)
            else:
                ln.take('with')
                name = ln.take()
                var = h.var(name)
                waits = False
                if ln.accept('in'):
                    head = f'for (const item{h.temp} of R.list({h.expr(ln)})) {{ {var} = item{h.temp};'
                    h.temp += 1
                else:
                    ln.take('=')
                    low = h.expr(ln)
                    down = ln.accept('down')
                    ln.take('to')
                    high = h.expr(ln)
                    cmp_, step = ('>=', '--') if down else ('<=', '++')
                    head = f'for ({var} = {low}; {var} {cmp_} {high}; {var}{step}) {{'
            body, pos = block(h, lines, pos + 1, indent + 1)
            if waits and not any('"updatestage"' in row for row in body):
                body.insert(0, f'{pad}  yield;')
            out.append(pad + head)
            out += body
            out.append(pad + '}')
            end = Line(lines[pos])
            end.take('end')
            end.take('repeat')
            pos += 1
            continue
        js = h.statement(ln)
        if not ln.done() and not js.startswith('continue') and first != 'global':
            raise SyntaxError(f'trailing tokens in {ln.text!r}')
        if js:
            out.append(pad + js)
        pos += 1
    return out, pos


def script(source):
    """{handler name: JS generator} and the property names of one script."""
    lines = [l.strip() for l in source.replace('\r', '\n').split('\n')]
    lines = [l for l in lines if l and not l.startswith('--')]
    handlers, global_names, properties = {}, [], []
    pos = 0
    while pos < len(lines):
        ln = Line(lines[pos])
        word = ln.take().lower()
        if word in ('global', 'property'):
            names = global_names if word == 'global' else properties
            while not ln.done():
                names.append(ln.take().lower())
                ln.accept(',')
            pos += 1
            continue
        if word != 'on':
            raise SyntaxError(f'unexpected {lines[pos]!r}')
        name = ln.take().lower()
        params = []
        while not ln.done():
            params.append(ln.take().lower())
            ln.accept(',')
        is_method = bool(properties)
        if is_method and params and params[0] == 'me':
            params = params[1:]
        h = Handler(name, params, global_names, set(properties))
        body, pos = block(h, lines, pos + 1, 2)
        end = Line(lines[pos])
        end.take('end')
        pos += 1
        if name in SKIP_HANDLERS:
            continue
        # A name that is read but never assigned is a global without a `global` line.
        source_js = '\n'.join(body)
        for n in list(h.locals):
            if not re.search(rf'\bv_{n}(\+\+|--| = )|\bv_{n} of ', source_js):
                body = [re.sub(rf'\bv_{n}\b', f'G.{n}', row) for row in body]
                h.locals.remove(n)
        head = ['R', 'G'] + (['me'] if is_method else []) + [f'v_{p}' for p in params]
        out = [f'  *{quote(name)}({", ".join(head)}) {{']
        if h.locals:
            out.append('    let ' + ', '.join(f'v_{n}' for n in h.locals) + ';')
        out += body
        out.append('  },')
        handlers[name] = '\n'.join(out)
    if properties:
        # A parent script may call its own handler without arguments, such as anim1().
        for name in handlers:
            handlers = {key: js.replace(f'R.call("{name}", [])', f'R.call("{name}", [me])') for key, js in handlers.items()}
    return handlers, properties


def quote(name):
    return name if name not in ('new',) else '"new"'


def object_js(handlers, indent=''):
    text = '{\n' + '\n'.join(handlers.values()) + '\n}'
    return '\n'.join(indent + row for row in text.split('\n')).lstrip()


def cast(name):
    source = D.WORK / 'lingo' / name
    movie = D.Movie(name)
    members = movie.members()
    # ProjectorRays numbers the scripts from 1; the cast numbers them from its lowest member.
    shift = D.u16(movie.chunk('DRCF'), 12) - 1
    movie_handlers, scripts, parents = {}, {}, {}
    for path in sorted(source.rglob('*.ls'), key=lambda p: int(re.search(r'Script (\d+)', p.name).group(1))):
        kind, number, label = re.match(r'(\w+Script) (\d+)(?: - (.*))?\.ls$', path.name).groups()
        if (name, f'{kind} {number}') in SKIP_SCRIPTS:
            continue
        try:
            handlers, _ = script(path.read_text(encoding='utf-8', errors='replace'))
        except SyntaxError as error:
            raise SyntaxError(f'{path}: {error}') from None
        if kind == 'MovieScript':
            movie_handlers.update(handlers)
        elif kind == 'ParentScript':
            parents[label.lower()] = handlers
        else:
            num = int(number) + shift
            if num not in members or members[num]['type'] not in ('script', 'button', 'bitmap', 'shape', 'field'):
                raise ValueError(f'{path}: no cast member {num}')
            scripts[num] = handlers
    out = [f'// Translated from the Lingo of {name} by pipeline/lingo2js.py.', 'export default {',
           f'movie: {object_js(movie_handlers)},', 'scripts: {']
    out += [f'{num}: {object_js(h)},' for num, h in sorted(scripts.items())]
    out += ['},', 'parents: {']
    out += [f'{json.dumps(label)}: {object_js(h)},' for label, h in parents.items()]
    out += ['},', '}', '']
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{name.lower()}.js').write_text('\n'.join(out), encoding='utf-8')


def main():
    names = sorted(folder.name for folder in (D.WORK / 'lingo').iterdir())
    for name in names:
        cast(name)
    ids = [name.lower() for name in names]
    (OUT / 'index.js').write_text(''.join(f"import {i} from './{i}.js'\n" for i in ids)
                                  + f'\nexport default {{ {", ".join(ids)} }}\n', encoding='utf-8')


if __name__ == '__main__':
    main()
