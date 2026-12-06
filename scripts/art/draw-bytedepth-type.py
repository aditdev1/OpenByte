"""Build ByteDepth's hand-drawn 5×7 display type. Requires fontTools."""
from collections import defaultdict
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

# One hexadecimal bitmask per row. The numerals use a full-cell advance.
DESIGNS = {
    'A': '0E 1B 11 1F 11 11 11', 'B': '1E 13 13 1E 13 13 1E',
    'C': '0F 18 10 10 10 18 0F', 'D': '1E 13 11 11 11 13 1E',
    'E': '1F 18 18 1E 18 18 1F', 'F': '1F 18 18 1E 18 18 18',
    'G': '0F 18 10 17 11 1B 0F', 'H': '11 11 11 1F 11 11 11',
    'I': '0E 04 04 04 04 04 0E', 'J': '07 03 03 03 13 1B 0E',
    'K': '13 16 1C 18 1C 16 13', 'L': '18 18 18 18 18 18 1F',
    'M': '11 1B 1F 15 11 11 11', 'N': '11 19 19 15 13 13 11',
    'O': '0E 1B 11 11 11 1B 0E', 'P': '1E 13 13 1E 18 18 18',
    'Q': '0E 1B 11 11 15 1A 0D', 'R': '1E 13 13 1E 1C 16 13',
    'S': '0F 18 18 0E 03 03 1E', 'T': '1F 04 04 04 04 04 04',
    'U': '11 11 11 11 11 1B 0E', 'V': '11 11 11 11 1B 0A 04',
    'W': '11 11 11 15 1F 1B 11', 'X': '11 1B 0A 04 0A 1B 11',
    'Y': '11 11 1B 0A 04 04 04', 'Z': '1F 03 06 04 0C 18 1F',
    '0': '0E 1B 11 15 11 1B 0E', '1': '04 0C 04 04 04 04 0E',
    '2': '0E 1B 03 06 0C 18 1F', '3': '1E 03 03 0E 03 03 1E',
    '4': '06 0E 1A 12 1F 02 02', '5': '1F 18 18 1E 03 03 1E',
    '6': '0E 18 18 1E 1B 1B 0E', '7': '1F 03 06 06 0C 0C 0C',
    '8': '0E 1B 1B 0E 1B 1B 0E', '9': '0E 1B 1B 0F 03 03 0E',
    '+': '00 04 04 1F 04 04 00', '-': '00 00 00 0E 00 00 00',
    '/': '01 01 02 04 08 10 10', ':': '00 04 04 00 04 04 00',
    '.': '00 00 00 00 00 04 04',
}


def glyph(design):
    edges = defaultdict(set)
    directions = {(1, 0): 0, (0, 1): 1, (-1, 0): 2, (0, -1): 3}
    turns = {3: 0, 0: 1, 1: 2, 2: 3}

    for row, bits in enumerate(design.split()):
        y = 6 - row
        for x, ink in enumerate(f'{int(bits, 16):05b}'):
            if ink == '0':
                continue
            corners = [(x,y), (x,y+1), (x+1,y+1), (x+1,y), (x,y)]
            for a, b in zip(corners, corners[1:]):
                if a in edges[b]:
                    edges[b].remove(a)
                else:
                    edges[a].add(b)

    def direction(a, b):
        return directions[b[0]-a[0], b[1]-a[1]]

    pen = TTGlyphPen(None)
    for origin in sorted(edges):
        while edges[origin]:
            a, b = origin, min(edges[origin])
            contour = [origin]
            while True:
                edges[a].remove(b)
                if b == origin:
                    break
                contour.append(b)
                incoming = direction(a, b)
                a, b = b, min(edges[b], key=lambda point: turns[(direction(b, point)-incoming) % 4])
            pen.moveTo((contour[0][0]*100+40, contour[0][1]*100))
            for x,y in contour[1:]:
                pen.lineTo((x*100+40, y*100))
            pen.closePath()
    return pen.glyph()


def build():
    charmap = {ord(char): f'uni{ord(char):04X}' for char in DESIGNS}
    glyphs = {'.notdef': glyph(''), 'space': glyph('')}
    glyphs.update({charmap[ord(char)]: glyph(rows) for char, rows in DESIGNS.items()})
    builder = FontBuilder(1000, isTTF=True)
    builder.setupGlyphOrder(list(glyphs))
    builder.setupCharacterMap({32: 'space', **charmap})
    builder.setupGlyf(glyphs)
    builder.setupHorizontalMetrics({name: (400 if name == 'space' else 600, item.xMin if hasattr(item, 'xMin') else 0)
                                    for name, item in glyphs.items()})
    builder.setupHorizontalHeader(ascent=800, descent=-200)
    builder.setupNameTable({'familyName': 'ByteDepth Display', 'styleName': 'Regular',
                            'fullName': 'ByteDepth Display', 'psName': 'ByteDepthDisplay'})
    builder.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800, usWinDescent=200)
    builder.setupPost()
    builder.font.flavor = 'woff'
    builder.font.recalcTimestamp = False
    builder.font['head'].created = builder.font['head'].modified = 3870000000
    builder.save(Path(__file__).resolve().parents[2] / 'public/bytedepth/display.woff')


if __name__ == '__main__':
    build()
