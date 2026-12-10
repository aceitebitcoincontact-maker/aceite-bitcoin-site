# Gera os adesivos "Aceitamos Bitcoin" da Aceite em SVG, com o texto convertido em curvas (pronto para gráfica).
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

AQUI = os.path.dirname(os.path.abspath(__file__))
FONTES = os.path.join(AQUI, '..', 'baixados')
SAIDA = os.path.join(AQUI, '..', 'saida')
os.makedirs(SAIDA, exist_ok=True)

VERDE_ESCURO, VERDE, CREME, LIMA, LARANJA = '#123F31', '#0F9156', '#FAF8ED', '#CCF4A2', '#F7931A'
SYM = open(os.path.join(AQUI, 'sym.txt')).read().strip()  # símbolo oficial (vetor do site publicado)

_f = {}
def fonte(peso):
    if peso not in _f:
        _f[peso] = TTFont(os.path.join(FONTES, f'Poppins-{peso}.ttf'))
    return _f[peso]

def largura(txt, tam, peso):
    f = fonte(peso); cmap = f.getBestCmap(); hm = f['hmtx']; upm = f['head'].unitsPerEm
    return sum(hm[cmap[ord(c)]][0] for c in txt) * tam / upm

def texto(txt, x, y, tam, peso, cor, ancora='start', espaco=0):
    """Texto em curvas; y é a linha de base."""
    f = fonte(peso); gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']
    esc = tam / f['head'].unitsPerEm
    w = largura(txt, tam, peso) + espaco * (len(txt) - 1)
    if ancora == 'middle': x -= w / 2
    elif ancora == 'end': x -= w
    partes = []
    for c in txt:
        g = cmap[ord(c)]
        pen = SVGPathPen(gs)
        gs[g].draw(TransformPen(pen, (esc, 0, 0, -esc, x, y)))
        d = pen.getCommands()
        if d: partes.append(d)
        x += hm[g][0] * esc + espaco
    return f'<path fill="{cor}" d="{" ".join(partes)}"/>'

def simbolo(cx, cy, tam, cor):
    s = tam / 234
    return (f'<g transform="translate({cx - tam/2:.2f} {cy - tam/2:.2f}) scale({s:.5f})">'
            f'<path fill="{cor}" d="{SYM}" transform="translate(-323.97,-323.97) scale(1.0015)"/></g>')

def moeda_bitcoin(cx, cy, r):
    """Marca do Bitcoin (domínio público): círculo laranja e o B com as duas hastes, inclinado 14°."""
    tam = r * 1.32
    f = fonte('Bold'); gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']; upm = f['head'].unitsPerEm
    esc = tam / upm; g = cmap[ord('B')]; wb = hm[g][0] * esc
    alt = 0.70 * tam  # altura das maiúsculas da Poppins
    x0, base = -wb / 2 + tam * 0.03, alt / 2
    pen = SVGPathPen(gs); gs[g].draw(TransformPen(pen, (esc, 0, 0, -esc, x0, base)))
    hw, hh = tam * 0.075, tam * 0.15
    hastes = ''.join(f'<rect x="{x0 + tam*dx:.2f}" y="{yy:.2f}" width="{hw:.2f}" height="{hh:.2f}" rx="{hw*0.15:.2f}"/>'
                     for dx in (0.17, 0.36) for yy in (-alt/2 - hh*0.78, alt/2 - hh*0.22))
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{LARANJA}"/>'
            f'<g transform="translate({cx} {cy}) rotate(14)" fill="#FFFFFF"><path d="{pen.getCommands()}"/>{hastes}</g>')

def svg(w, h, corpo, titulo):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w/10:.1f}mm" height="{h/10:.1f}mm">\n'
            f'<title>{titulo}</title>\n{corpo}\n</svg>\n')

def salvar(nome, conteudo):
    open(os.path.join(SAIDA, nome), 'w').write(conteudo); print('ok', nome)

# 1) Horizontal escuro — 160 x 56 mm (1 unidade = 0,1 mm)
def horizontal(fundo, cor_txt, cor_sub, cor_simb, nome, contorno=None):
    W, H = 1420, 560
    c = [f'<rect x="4" y="4" width="{W-8}" height="{H-8}" rx="{(H-8)/2}" fill="{fundo}"'
         + (f' stroke="{contorno}" stroke-width="8"' if contorno else '') + '/>']
    c.append(moeda_bitcoin(290, 280, 175))
    c.append(texto('Aceitamos', 524, 200, 110, 'Medium', cor_txt))
    c.append(texto('Bitcoin', 512, 398, 200, 'Bold', cor_txt))
    c.append(simbolo(548, 470, 52, cor_simb))
    c.append(texto('aceitebitcoin.tech', 588, 487, 46, 'Medium', cor_sub))
    salvar(nome, svg(W, H, '\n'.join(c), 'Aceitamos Bitcoin — Aceite Bitcoin'))

horizontal(VERDE_ESCURO, CREME, LIMA, LIMA, 'aceitamos-bitcoin-horizontal-escuro.svg')
horizontal(CREME, VERDE_ESCURO, VERDE, VERDE, 'aceitamos-bitcoin-horizontal-claro.svg', contorno=VERDE_ESCURO)

# 2) Redondo — 100 mm de diâmetro
def redondo():
    W = 1000; c = []
    c.append(f'<circle cx="500" cy="500" r="496" fill="{VERDE_ESCURO}"/>')
    c.append(f'<circle cx="500" cy="500" r="452" fill="none" stroke="{LIMA}" stroke-width="6"/>')
    c.append(moeda_bitcoin(500, 290, 135))
    c.append(texto('Aceitamos', 500, 548, 92, 'Medium', CREME, 'middle'))
    c.append(texto('Bitcoin', 500, 712, 168, 'Bold', CREME, 'middle'))
    lw = largura('aceitebitcoin.tech', 40, 'Medium') + 58
    x0 = 500 - lw/2
    c.append(simbolo(x0 + 18, 805, 44, LIMA))
    c.append(texto('aceitebitcoin.tech', x0 + 58, 820, 40, 'Medium', LIMA))
    salvar('aceitamos-bitcoin-redondo.svg', svg(W, W, '\n'.join(c), 'Aceitamos Bitcoin — Aceite Bitcoin'))
redondo()

# 3) Para porta de vidro (vertical, cantos bem arredondados) — 90 x 130 mm
def porta():
    W, H = 900, 1300; c = []
    c.append(f'<rect x="4" y="4" width="{W-8}" height="{H-8}" rx="120" fill="{VERDE_ESCURO}"/>')
    c.append(moeda_bitcoin(450, 330, 190))
    c.append(texto('Aceitamos', 450, 660, 100, 'Medium', CREME, 'middle'))
    c.append(texto('Bitcoin', 450, 852, 190, 'Bold', CREME, 'middle'))
    c.append(texto('Pague com a carteira', 450, 965, 50, 'Medium', CREME, 'middle'))
    c.append(texto('direto para a loja', 450, 1028, 50, 'Medium', CREME, 'middle'))
    c.append(f'<rect x="250" y="1105" width="400" height="4" rx="2" fill="{LIMA}" opacity=".6"/>')
    c.append(simbolo(318, 1188, 48, LIMA))
    c.append(texto('aceitebitcoin.tech', 355, 1204, 42, 'Medium', LIMA))
    salvar('aceitamos-bitcoin-porta.svg', svg(W, H, '\n'.join(c), 'Aceitamos Bitcoin — Aceite Bitcoin'))
porta()

# 4) Bandeira vertical de tecido — proporção 2:5 (medida final [CONFIRMAR]); aqui 1 unidade = 1 mm, 600 x 1500
def bandeira():
    W, H = 600, 1500; c = []
    c.append(f'<rect x="0" y="0" width="{W}" height="{H}" rx="40" fill="{VERDE_ESCURO}"/>')
    c.append(f'<rect x="0" y="0" width="{W}" height="70" fill="{VERDE_ESCURO}"/>')  # bainha do bastão
    c.append(f'<rect x="0" y="66" width="{W}" height="3" fill="{VERDE}" opacity=".5"/>')
    c.append(moeda_bitcoin(300, 330, 150))
    c.append(texto('Aceitamos', 300, 640, 82, 'Medium', CREME, 'middle'))
    c.append(texto('Bitcoin', 300, 780, 128, 'Bold', CREME, 'middle'))
    c.append(f'<rect x="200" y="880" width="200" height="4" rx="2" fill="{LIMA}" opacity=".7"/>')
    c.append(texto('Pague com a carteira', 300, 990, 40, 'Medium', CREME, 'middle'))
    c.append(texto('direto para a loja', 300, 1045, 40, 'Medium', CREME, 'middle'))
    # logótipo oficial empilhado, versão creme (ficheiro original do site, sem recriação)
    import base64
    png = base64.b64encode(open(os.path.join(AQUI, '..', '..', 'assets', 'logo-stacked-cream.png'), 'rb').read()).decode()
    lw = 220; lh = lw * 292 / 285
    c.append(f'<image x="{300 - lw/2:.1f}" y="{1135:.1f}" width="{lw}" height="{lh:.1f}" href="data:image/png;base64,{png}"/>')
    c.append(texto('aceitebitcoin.tech', 300, 1430, 34, 'Medium', CREME, 'middle'))
    salvar('aceitamos-bitcoin-bandeira.svg',
           f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}mm" height="{H}mm">\n'
           f'<title>Bandeira Aceitamos Bitcoin — Aceite Bitcoin</title>\n' + '\n'.join(c) + '\n</svg>\n')
bandeira()
