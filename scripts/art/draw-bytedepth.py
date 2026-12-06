"""Paint the original ByteDepth plates and sprites at native pixel resolution.

Requires Pillow. Run from any directory. The static site uses the exported WebP
files and never needs Python. Fixed seeds keep local details such as window lights reproducible.
"""
from math import cos, sin, pi, sqrt
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[2] / 'public' / 'bytedepth'
W, H = 512, 320

class Plate:
    def __init__(self, color=(0, 0, 0, 0), seed=0, size=(W, H)):
        self.im = Image.new('RGBA', size, color)
        self.draw = ImageDraw.Draw(self.im)
        self.rng = Random(seed)

    def rect(self, x, y, w, h, color):
        self.draw.rectangle((x, y, x+w-1, y+h-1), fill=color)

    def line(self, points, color, width=1):
        self.draw.line(points, fill=color, width=width)

    def poly(self, points, color):
        self.draw.polygon(points, fill=color)

    def ellipse(self, box, color, outline=None, width=1):
        self.draw.ellipse(box, fill=color, outline=outline, width=width)

    def speck(self, box, colors, count, maxw=3):
        x, y, w, h = box
        for _ in range(count):
            px = x + self.rng.randrange(w)
            py = y + self.rng.randrange(h)
            self.rect(px, py, self.rng.randint(1, maxw), 1, self.rng.choice(colors))

    def save(self, name):
        self.im.save(OUT / (name + '.webp'), lossless=True, method=6)


def beam(p, x, y, w, h, base, light, dark):
    p.rect(x, y, w, h, dark)
    p.rect(x+1, y+1, w-2, h-2, base)
    if w > h:
        p.rect(x+1, y+1, w-2, 1, light)
        for u in range(x+5, x+w-3, 13):
            p.rect(u, y+h-3, 2, 1, dark)
    else:
        p.rect(x+1, y+1, 1, h-2, light)
        for v in range(y+5, y+h-3, 13):
            p.rect(x+w-3, v, 1, 2, dark)


def pipe(p, points, colors, width=6):
    shadow, base, highlight = colors
    p.line([(x+2, y+2) for x, y in points], shadow, width+3)
    p.line(points, base, width)
    p.line([(x-1, y-1) for x, y in points], highlight, 2)


def cloud(p, points, colors):
    dark, light = colors
    p.poly(points, dark)
    for (x,y),(u,v) in zip(points, points[1:]):
        if y == v and u > x:
            p.rect(x+1, y, max(1,u-x-1), 1, light)


def vents(p, x, y, w, rows, rim, slit):
    p.rect(x-1,y-1,w+2,rows*3+1,rim)
    for r in range(rows):
        p.rect(x,y+r*3,w,1,slit)


def roof(p, x,y,w,h, front, side, top):
    p.poly([(x,y),(x+6,y-5),(x+w+6,y-5),(x+w,y)],top)
    p.rect(x,y,w,h,front)
    p.poly([(x+w,y),(x+w+6,y-5),(x+w+6,y+h-5),(x+w,y+h)],side)


def panel(p, x, y, w, h, accent='#c3ad87'):
    """A recessed instrument bezel with a CRT trace and inset fasteners."""
    p.rect(x, y, w, h, '#252934')
    p.line([(x, y+h-1), (x, y), (x+w-1, y)], '#77727d')
    p.rect(x+3, y+3, w-6, h-10, '#182c39')
    cy = y+(h-10)//2+3
    p.line([(x+5,cy),(x+10,cy),(x+13,cy-3),(x+17,cy+3),(x+21,cy),(x+w-6,cy)], accent)
    for dx in range(4,w-4,7): p.rect(x+dx,y+h-5,2,2,accent if dx==4 else '#746f73')
    for u in (x+1, x+w-2): p.rect(u,y+1,1,1,'#ac9b88')


def rack_cable(p, x, y, tones):
    for i, color in enumerate(tones):
        p.line([(x+i*3,y),(x+i*3,y+14),(x+9+i*3,y+23),(x+23+i*3,y+23),(x+31+i*3,y+16)],color)
    p.rect(x-1,y+3,3*len(tones)+1,2,'#687081')
    p.rect(x+19,y+22,2,4,'#808092')


# Three-pixel stencils for equipment numbers. Lettering lives on the equipment.
DIGITS = {
    '0': ('111','101','101','101','111'), '1': ('010','110','010','010','111'),
    '2': ('111','001','111','100','111'), '3': ('111','001','111','001','111'),
    '4': ('101','101','111','001','001'), '5': ('111','100','111','001','111'),
    '6': ('111','100','111','101','111'), '7': ('111','001','010','010','010'),
}


def stencil(p, x, y, number, color, scale=1):
    for i, digit in enumerate(number):
        for row, mask in enumerate(DIGITS[digit]):
            for col, cell in enumerate(mask):
                if cell == '1':
                    p.rect(x+(4*i+col)*scale, y+row*scale, scale, scale, color)


def hazard(p, x, y, length, paint, shadow):
    p.rect(x, y, length, 5, shadow)
    for i in range(1, length-4, 8):
        p.poly([(x+i,y+4),(x+i+3,y+4),(x+i+7,y),(x+i+4,y)], paint)



def launch():
    p = Plate('#27364c', 54)
    # Stacked coastal haze, drawn in stepped bands like distance on an old animation cel.
    p.poly([(0,86),(100,76),(180,88),(295,70),(432,82),(512,77),(512,228),(0,228)],'#384d5c')
    p.poly([(0,130),(91,111),(178,122),(276,102),(392,113),(512,106),(512,246),(0,246)],'#565a64')
    p.poly([(0,166),(88,150),(215,143),(323,147),(512,126),(512,240),(0,240)],'#777276')
    p.poly([(0,191),(105,174),(220,181),(350,155),(512,163),(512,235),(0,235)],'#968472')
    p.ellipse((358,43,412,97),'#d8a575')
    for y in range(74,98,3):
        half = int(sqrt(max(0, (27 * 27) - (y - 70) ** 2)))
        p.rect(385-half, y, half*2+1, 1, '#716b6a')
    for points in [[(0,77),(20,77),(20,73),(41,73),(41,68),(102,68),(111,74),(160,74),(179,83),(0,83)],[(227,66),(252,66),(254,61),(308,61),(309,65),(335,65),(363,71),(227,71)],[(306,119),(325,108),(394,108),(397,102),(457,102),(465,108),(512,108),(512,120)]]:
        cloud(p, points, ('#706b72','#aa8b79'))
    p.poly([(0,194),(42,163),(66,157),(88,169),(116,152),(160,183),(177,182),(226,213),(250,207),(297,223),(328,181),(359,184),(413,155),(438,178),(463,165),(512,205),(512,320),(0,320)],'#394857')
    p.poly([(0,232),(45,212),(112,217),(166,202),(205,226),(278,225),(331,212),(381,236),(433,216),(512,232),(512,320),(0,320)],'#253b49')
    # The bluff is built out of a light face, a talus shelf and eroded seams.
    for x,y in [(15,207),(51,177),(103,174),(143,189),(183,200),(313,210),(352,192),(388,175),(443,182),(485,199)]:
        p.poly([(x,y),(x+8,y-7),(x+15,y-6),(x+11,y+8),(x+27,y+15),(x+15,y+21),(x+3,y+11)], '#495963')
        p.line([(x+5,y+1),(x+11,y-3),(x+10,y+6),(x+18,y+11)], '#637178')
        p.line([(x-4,y+11),(x+8,y+15),(x+14,y+23)], '#2e4350')
    for x,y,w in [(27,118,108),(172,93,69),(201,128,94),(386,89,126),(0,152,82)]:
        p.speck((x,y,w,7), ['#6a686d','#8a7974','#a08b78'],37,7)
    for y in [209,222,236,247,258,271,284]:
        p.speck((0,y,W,6), ['#60747b','#424f5d','#798486'],46,11)

    # Offshore receiver pylons and the reflections beneath their navigation lights.
    for x,y in [(225,213),(261,220),(302,215)]:
        p.line([(x,y+7),(x,y-11),(x-3,y-14)],'#212d3b',2)
        p.rect(x-4,y-15,3,2,'#d8a477')
        p.line([(x-6,y+10),(x+8,y+10)],'#77807e')
        p.line([(x-1,y+12),(x+5,y+12)],'#a38b75')
    p.save('launch-bg')
    f=Plate(seed=81)
    f.poly([(0,250),(56,264),(76,254),(131,261),(153,287),(220,290),(229,320),(0,320)],'#171f2c')
    f.poly([(512,227),(480,231),(464,248),(416,246),(386,274),(363,282),(343,320),(512,320)],'#1a2734')
    for x,y,w,h in [(265,287,247,33),(305,267,207,22),(344,239,168,30),(354,217,108,23),(377,198,63,20),(495,205,29,34)]:
        roof(f,x,y,w,h,'#394a53','#172c37','#6c706a')
        f.line([(x,y+2),(x+w,y+2)],'#7a786c')
        for j in range(x+8,min(x+w-3,512),15):
            f.rect(j,y+8,8,3,'#d0a97b' if j%3 else '#769f9f')
        f.speck((x,y+12,w,max(1,h-12)),['#414f56','#2d3c48'],55)
    # Oblique observation tower, brass weather cage and brace on the headland.
    pipe(f,[(448,250),(448,158),(462,146),(481,146)], ('#26343e','#6c6d66','#c3a185'),9)
    roof(f,411,166,38,18,'#675d56','#334650','#b29b80')
    f.rect(417,170,26,8,'#2f4650')
    f.rect(420,172,5,3,'#ddb681'); f.rect(430,172,9,3,'#9b9c86')
    for y in range(180,248,9): f.line([(450,y),(479,y-11),(479,y+1),(450,y+5)],'#51636a')
    beam(f,478,145,6,112,'#666b69','#b89c80','#2a3640')
    f.line([(461,147),(461,124),(475,124)],'#b49b82',2); f.rect(472,121,7,4,'#edb782')
    beam(f,64,197,4,81,'#52616b','#a08774','#202b36')
    beam(f,40,202,175,6,'#916955','#d7a579','#2b2e38')
    f.line([(66,197),(99,181),(167,202)],'#c3987c',2)
    f.line([(167,206),(167,244)],'#b0957d'); f.rect(162,242,11,7,'#687277')
    for x,y in [(6,274),(79,287),(123,299),(274,294),(398,307),(505,300)]:
        beam(f,x,y,28,5,'#7e785d','#d6a672','#223039')
    f.speck((0,309,W,9),['#4c5960','#39434a','#69716d'],95,4)
    # Telemetry dish, feed horn and bearing on the gantry.
    x, y = 83, 172
    beam(f, x+10, y+14, 7, 47, '#4d6268', '#959894', '#252e39')
    f.poly([(x-16,y-10),(x-5,y+3),(x+7,y+10),(x+18,y+10),(x+28,y+3),(x+34,y-5),(x+16,y+17),(x+1,y+17)], '#82908c')
    f.line([(x-16,y-10),(x-4,y+1),(x+9,y+7),(x+24,y+4),(x+34,y-5)], '#bda88a',2)
    f.line([(x+5,y+15),(x+14,y-14),(x+22,y-11)], '#8f9690', 2)
    f.rect(x+20,y-13,6,4,'#d5ac77')
    panel(f, 406, 204, 32, 23)

    # Dock number and the carabiner station where Tern starts.
    roof(f, 129, 216, 63, 33, '#3a5660', '#273e47', '#87a19b')
    f.rect(136,221,49,1,'#5c7a7c')
    stencil(f,141,227,'01','#d9d8ad',2)
    f.rect(175,228,7,8,'#263b46'); f.rect(177,231,3,3,'#cba377')
    hazard(f,132,242,49,'#d8ab75','#364953')
    pipe(f,[(0,287),(57,287),(73,276),(104,276)],('#1a2834','#587278','#a4b4a1'),7)

    # A collapsible field aerial frames the far side of the launch line.
    x, y = 323, 171
    f.line([(x-8,y+55),(x+9,y+22),(x+21,y+22),(x+37,y+55)], '#25383e', 4)
    f.line([(x-6,y+55),(x+10,y+24),(x+19,y+24),(x+35,y+55)], '#708b86', 2)
    beam(f,x+12,y-1,5,52,'#506963','#95ada1','#25363f')
    for dx, yy in [(14,4),(21,11),(27,18)]:
        f.line([(x-8,y+yy),(x+dx,y+yy)], '#a7a991', 2)
        f.rect(x-9,y+yy-1,3,3,'#dce0b6')
    f.rect(x+11,y-5,7,4,'#ba7e65'); f.rect(x+12,y-5,4,1,'#ffd295')
    f.line([(x+17,y+54),(x+22,y+57),(x+40,y+57),(x+54,y+63)], '#be9d7a', 2)

    f.save('launch-fg')


def copper():
    p=Plate('#221b29', 51)
    p.poly([(0,97),(140,85),(261,105),(380,79),(512,97),(512,320),(0,320)],'#49323c')
    p.poly([(0,190),(119,122),(245,150),(344,120),(512,127),(512,320),(0,320)],'#633d44')
    for x,y,w in [(2,83,18),(27,108,20),(59,67,25),(92,124,17),(118,97,26),(154,117,22),(183,77,20),(211,128,24),(248,105,26),(288,137,15),(322,93,24),(356,111,20),(382,69,24),(420,103,30),(461,131,19),(484,90,28)]:
        roof(p,x,y,w,200-y,'#3c333d','#302a35','#8d5e51')
        for row in range(y+7,194,8):
            for xx in range(x+4,x+w-4,6):
                p.rect(xx,row,2,2,p.rng.choice(['#a66d59','#d49d66','#75545a','#4c3a43']))
    for row in range(162,219,7): p.speck((0,row,W,4),['#68434a','#543946','#936252'],35,5)
    p.poly([(0,255),(91,220),(184,230),(202,219),(313,241),(393,218),(512,226),(512,320),(0,320)],'#31293b')
    p.save('copper-bg')
    f=Plate(seed=55)
    for x,y,w,h in [(0,80,64,250),(42,132,64,190),(0,205,149,124),(394,67,65,253),(462,108,59,220),(359,183,153,139)]:
        roof(f,x,y,w,h,'#483641','#241e2b','#9b6a53')
        for j in range(y+8,min(y+h,320),16):
            f.rect(x+2,j,w-6,1,'#64474a')
            for k in range(x+2+(j%3)*4,x+w-4,17):
                f.rect(k,j,1,6,'#302833')
        f.speck((x,y+4,w,h-5),['#5c4046','#553d48','#7b4d48'],h*2)
        for j in range(y+18,min(y+h-10,320),31): vents(f,x+7,j,min(w-14,25),3,'#71524f','#211f2c')
    pipe(f,[(0,149),(112,149),(138,175),(138,295),(157,314)], ('#261c2a','#8c5344','#cb8d66'),8)
    pipe(f,[(512,152),(383,152),(362,130),(362,98),(340,76)], ('#282339','#895145','#d99268'),8)
    beam(f,0,260,512,16,'#5e4448','#b98063','#201f2a')
    for x in range(0,W,19): f.line([(x,265),(x+8,270),(x+16,264)],'#96705b')
    for x,y in [(81,212),(116,224),(397,200),(439,215),(477,174),(24,136)]:
        f.rect(x-2,y-2,10,7,'#6a4d45'); f.rect(x,y,6,3,'#f4c477')
    # Patch leads run into the fabric of the district, beside the railway block signal.
    panel(f, 22, 208, 31, 25, '#ddb68c')
    rack_cable(f, 55, 191, ['#713e48','#cb8660','#e2ae6b','#82727a'])
    beam(f, 308, 211, 3, 44, '#74565a','#a37a72','#242531')
    f.rect(303,209,12,19,'#332632'); f.rect(305,212,8,5,'#cf644f'); f.rect(305,220,8,4,'#745058')

    # Ceramic isolators hold the live rail above the cross braces.
    f.line([(0,251),(166,251),(202,262),(362,262),(395,251),(511,251)],'#d5ad83',2)
    for x in [33,51,87,115,426,455,480]:
        f.rect(x+1,247,2,11,'#41313c')
        for y in (249,252,255): f.rect(x,y,5,1,'#bf9c7f')
    roof(f, 391, 229, 44, 21, '#60434a', '#382b34', '#ac7c63')
    stencil(f,400,234,'02','#f0c08d',2)
    hazard(f,370,273,61,'#b6815a','#4c3642')

    # Stacked porcelain bushings and the cooling fins on a rail transformer.
    roof(f, 111, 155, 52, 43, '#35535a', '#282e39', '#809285')
    for dx in range(5,46,6):
        f.rect(111+dx,169,3,24,'#466668')
        f.rect(112+dx,170,1,21,'#879a88')
    for x in (120, 140, 155):
        f.line([(x,155),(x,139),(x+5,130),(x+13,130)], '#d59b74', 2)
        for yy in (142,146,150):
            f.rect(x-3,yy,7,2,'#2f3945'); f.rect(x-2,yy,5,1,'#b4a48d')
    f.rect(127,160,14,5,'#284550'); stencil(f,129,160,'02','#e3c38e')
    f.line([(168,130),(230,152),(280,150),(335,130)], '#68575a')

    f.save('copper-fg')


def crystal():
    p=Plate('#1e233c', 8)
    p.poly([(0,0),(512,0),(512,78),(468,55),(418,76),(398,104),(379,59),(333,51),(280,22),(238,45),(202,75),(173,59),(109,87),(63,58),(22,97),(0,94)],'#352b48')
    p.poly([(0,26),(62,14),(117,41),(175,22),(205,40),(286,19),(316,39),(349,28),(409,67),(476,33),(512,47),(512,0),(0,0)],'#46354e')
    p.poly([(0,266),(67,211),(119,226),(188,155),(218,207),(264,232),(298,184),(339,193),(378,238),(441,161),(512,225),(512,320),(0,320)],'#322d4c')
    p.poly([(0,269),(83,241),(138,257),(216,237),(270,258),(337,252),(398,230),(512,230),(512,320),(0,320)],'#26354e')
    for _ in range(58):
        x,y=p.rng.randrange(W),p.rng.randrange(25,270)
        p.rect(x,y,p.rng.choice([1,1,2]),1,p.rng.choice(['#3a3658','#493f61','#4c4b73','#725c83']))
    for x,y,h in [(26,239,57),(111,240,35),(193,224,47),(369,235,62),(465,219,81)]:
        p.poly([(x-6,y),(x+2,y-h+7),(x+20,y-h),(x+32,y-9),(x+20,y+5)],'#544c7c')
        p.line([(x+2,y-h+7),(x+13,y-h+12),(x+20,y-h),(x+26,y-10)],'#8d78a3')
    for x,y,h in [(237,221,87),(254,232,71),(267,230,48),(294,231,98),(314,244,73)]:
        a = x+12
        p.poly([(x-9,y),(x,y-h+17),(a,y-h),(a+8,y-h+4),(x+23,y-11),(x+12,y+8)], '#423d65')
        p.poly([(x-9,y),(x,y-h+17),(a,y-h),(x+7,y-12)], '#655985')
        p.line([(a,y-h),(x+5,y-h+23),(x+2,y-13)], '#9782a8')
        p.line([(x+2,y-h+24),(x+8,y-h+37),(a+7,y-h+29)], '#77668d')
    for x,y,d in [(5,53,1),(57,38,1),(98,69,-1),(152,40,1),(191,72,-1),(328,49,1),(379,65,-1),(431,50,1),(499,39,-1)]:
        p.poly([(x-8,y),(x+7,y+1),(x+11*d,y+17),(x+7*d,y+38),(x-3,y+18)],'#302842')
        p.line([(x-5,y),(x+2,y+13),(x+7*d,y+34)],'#695073')
    p.line([(46,175),(116,157),(202,173),(253,181),(311,170),(384,155),(494,172)], '#524866')
    p.save('crystal-bg')
    f=Plate(seed=98)
    for points in [[(0,25),(74,29),(149,12),(220,44),(181,49),(151,99),(95,110),(62,140),(46,212),(76,269),(100,320),(0,320)],[(512,0),(427,28),(396,64),(443,95),(465,165),(437,217),(463,259),(414,320),(512,320)]]:
        f.poly(points,'#231f36'); f.line(points,'#584b69',2)
    for x,y in [(0,52),(10,96),(36,131),(450,72),(467,117),(473,157),(10,207),(461,212),(444,262)]:
        f.speck((x,y,min(W-x,46),18),['#4c3d5a','#362c49','#645171'],70,6)
    for x,y,h,d in [(36,271,92,1),(73,292,65,-1),(106,307,67,1),(138,313,39,-1),(372,312,36,1),(407,304,74,1),(442,288,110,-1),(478,281,85,-1)]:
        a=x+18*d; top=y-h
        f.poly([(x-14,y),(a-9,top+18),(a,top),(a+18,top+7),(x+19,y-11),(x+11,y+7)],'#584a7c')
        f.poly([(x-14,y),(a-9,top+18),(a,top),(x+3,y-18),(x+11,y+7)],'#9485b8')
        f.poly([(a,top),(a+18,top+7),(a+4,top+27),(a-9,top+18)],'#d0afd0')
        f.line([(a,top+2),(a-2,top+19),(x+1,y-11)],'#e8c7d8')
        f.line([(a+9,top+19),(x+12,y-7)],'#74628f'); f.rect(x-5,y-4,27,3,'#393250')
    beam(f,115,285,286,5,'#69556b','#a88594','#1f1832')
    for x in range(123,395,11): f.rect(x,282,4,5,'#867287')
    for x,y in [(25,170),(73,140),(399,126),(437,180),(472,105)]:
        f.line([(x,y),(x+14,y+5),(x+27,y+2),(x+42,y+11)],'#685574',2)
        f.line([(x+13,y+5),(x+7,y+16),(x+13,y+24)],'#584764')
        f.rect(x+20,y+1,2,2,'#b384a1')
    # Logging terminal and a sealed quartz resonator next to the mine track.
    panel(f, 63, 212, 36, 24, '#bcb1de')
    rack_cable(f, 78, 234, ['#aaa0c4','#8b7898','#cda8b2'])
    beam(f, 392, 224, 33, 10, '#6a5c7d','#968ba8','#28243c')
    f.poly([(397,222),(403,211),(410,215),(416,223)],'#b6a5c5')
    f.line([(397,222),(403,211),(406,217)],'#f5d8e8')

    # Tram loading shelf and the oscillator housing with quartz in a spring clip.
    beam(f,100,264,82,9,'#61556f','#ba8e9d','#322d49')
    for x in (106,161): f.line([(x,273),(x+7,276),(x+13,285)],'#72607d',3)
    roof(f,107,238,51,20,'#514764','#342d49','#a287a6')
    stencil(f,115,243,'03','#d9b8db')
    for x,y,d in [(34,246,1),(80,283,-1),(451,250,-1),(476,276,1)]:
        f.line([(x,y),(x+6*d,y-8),(x+6*d,y-22)],'#c4a7cd')
        f.line([(x+6*d,y-8),(x+13*d,y-13)],'#a280a8')
    f.line([(414,228),(415,241),(403,248),(377,248)],'#c697ab',2)
    hazard(f,106,262,46,'#ce9a9f','#51445d')

    # Quartz test cradle with a spring clamp and its lead to the logging bench.
    x, y = 318, 204
    beam(f,x,y+25,79,7,'#645c7b','#bba7bd','#252741')
    f.poly([(x+6,y+24),(x+16,y+4),(x+54,y+4),(x+72,y+24)],'#34394f')
    f.poly([(x+16,y+4),(x+23,y),(x+52,y),(x+59,y+4),(x+52,y+8),(x+18,y+8)],'#c8a8c6')
    f.poly([(x+31,y+22),(x+36,y+3),(x+44,y-6),(x+51,y+4),(x+48,y+22)],'#a8adc8')
    f.line([(x+39,y+21),(x+44,y-6),(x+51,y+4)],'#e2d8d9')
    f.line([(x+14,y+14),(x+33,y+14),(x+34,y+11)],'#c388a1',2)
    f.line([(x+49,y+13),(x+64,y+13),(x+65,y+9)],'#e6b091',2)
    f.rect(x+22,y+20,4,2,'#d9a29f'); f.rect(x+55,y+20,4,2,'#f1c795')

    f.save('crystal-fg')


def relay():
    p=Plate('#182d36', 71)
    p.poly([(0,99),(131,83),(236,102),(408,81),(512,90),(512,320),(0,320)],'#284851')
    p.poly([(0,147),(151,132),(219,143),(337,128),(512,149),(512,320),(0,320)],'#35565c')
    p.rect(0,155,512,165,'#23434c')
    for y in range(159,320,6):
        for _ in range(19):
            x=p.rng.randrange(W); width=p.rng.randrange(3,22)
            p.rect(x,y+p.rng.randrange(3),width,1,p.rng.choice(['#385b60','#496e6d','#4a7775','#284e58','#527d78']))
    for x,y,w,h in [(8,98,42,85),(128,119,61,53),(220,109,49,67),(365,86,44,99),(455,101,34,87)]:
        roof(p,x,y,w,h,'#304550','#203b46','#668284')
        p.rect(x+3,y+4,w-6,3,'#6c7979')
        for x0 in range(x+5,x+w-2,10): p.rect(x0,y+11,4,5,'#849186')
        p.rect(x-8,y+h-4,w+19,8,'#628081')
    p.line([(0,154),(151,155),(254,145),(384,150),(512,142)],'#728d83',2)
    p.save('relay-bg')
    f=Plate(seed=48)
    f.poly([(0,218),(80,206),(160,226),(188,265),(128,320),(0,320)],'#263945')
    f.poly([(512,181),(435,186),(395,207),(368,252),(415,320),(512,320)],'#283d46')
    for x,y,w,h in [(0,227,124,93),(43,198,48,49),(107,242,56,78),(451,166,61,107),(408,201,56,119),(475,233,37,87)]:
        roof(f,x,y,w,h,'#3a5156','#243b43','#829085')
        for yy in range(y+9,min(y+h,320),15):
            f.rect(x,yy,w,1,'#293e46')
            for j in range(x+(yy%13),x+w-2,19): f.rect(j,yy,1,11,'#2c414a')
        f.speck((x,y,w,h),['#455e5e','#3c5b5b','#536962'],h*2,5)
    for x,y in [(26,228),(85,224),(440,213),(508,182)]:
        f.rect(x,y-15,2,15,'#a2a390'); f.rect(x-2,y-15,6,4,'#ddb473'); f.rect(x-1,y-11,4,1,'#856858')
    pipe(f,[(0,273),(96,273),(131,298),(131,319)],('#1e303b','#526d6c','#8b9b83'),9)
    pipe(f,[(512,232),(474,232),(462,244),(462,320)],('#203441','#56736f','#899681'),9)
    for y in range(258,320,4):
        for x in [161,183,221,272,303,340,373]:
            x+=f.rng.randrange(-12,10); f.rect(x,y,f.rng.randrange(4,13),1,f.rng.choice(['#628a83','#537d78','#355d64']))
    panel(f, 420, 220, 32, 23, '#a9d4b3')
    for i, color in enumerate(['#518f90','#78adab','#a7c7af','#c1cdab']):
        f.line([(512,208+i*3),(476,208+i*3),(465,196+i*3),(435,196+i*3),(420,209+i*3)],color,2)
    for x in [442,476,494]: f.rect(x,208,2,10,'#546761')

    # Fiber termination cabinet on a dry ledge with visible patch leads.
    roof(f,32,213,53,44,'#476568','#283f48','#a7a990')
    f.rect(40,222,39,17,'#233d47'); stencil(f,41,216,'04','#ded4a0')
    for i, color in enumerate(('#cdb17c','#e59777','#90b6b3','#b3c29c')):
        x = 46+i*8
        f.rect(x,227,5,4,color)
        f.line([(x+2,231),(x+2,244),(x+5,248),(74+i*2,248),(82+i*2,253)],color)
    beam(f,31,258,99,5,'#789387','#b0ae93','#344c54')
    for x in (23,119,408,481):
        f.line([(x,260),(x,278),(x+9,278),(x+9,264)],'#b4a288',2)
    for x,y in [(145,259),(273,270),(315,287),(185,305)]:
        f.line([(x,y),(x+8,y),(x+11,y+1),(x+31,y+1)],'#84a698')

    # Cable crossing with a clear silhouette, bollards, and two-color safety lights.
    beam(f,77,180,108,6,'#55777b','#9ab0a1','#273e4a')
    for x in (109,169):
        beam(f,x,182,5,40,'#627d7e','#adb7a5','#2c414a')
        f.line([(x,203),(x+10,203),(x+15,197)],'#8b9d8b',2)
    f.line([(79,177),(95,173),(109,173),(120,177),(152,177),(169,173),(185,173)],'#acb49b',2)
    for x, color in [(94,'#ffc798'),(170,'#a1dfc8')]:
        f.rect(x,174,6,5,'#34434b'); f.rect(x+1,174,4,2,color)
    f.line([(119,189),(172,189),(191,201),(211,201)], '#c4a779')
    f.line([(119,191),(171,191),(192,203),(212,203)], '#618a8b')

    f.save('relay-fg')


def orbit():
    p=Plate('#141c36', 170)
    p.poly([(0,102),(126,56),(266,66),(394,38),(512,80),(512,156),(380,137),(229,140),(119,128),(0,175)],'#1e2745')
    p.poly([(0,163),(118,110),(229,137),(380,106),(512,131),(512,213),(325,187),(213,203),(86,186),(0,245)],'#262f4c')
    p.speck((0,0,W,H),['#5d6685','#8795ac','#3c496d','#ced5ce','#ac99a4'],308,2)
    cx,cy,r=378,124,104
    for y in range(cy-r,cy+r+1):
        for x in range(cx-r,cx+r+1):
            dx,dy=(x-cx)/r,(y-cy)/r
            if dx*dx+dy*dy>1: continue
            z=sqrt(1-dx*dx-dy*dy)
            light=z*.58-dx*.57-dy*.37
            stripe=sin(dy*35+sin(dx*7)*1.7+dx*4)*.09
            ix=max(0,min(6,int((light+stripe+.34)*6)))
            p.rect(x,y,1,1,['#202846','#303957','#47506a','#6a6d80','#8b818b','#ae938d','#c0a797'][ix])
    for offset in [0,3,8,12,15]:
        coords=[]
        for x in range(205,512):
            a=(x-367)/166
            if abs(a)>1: continue
            y=round(172+19*sqrt(1-a*a)-a*46+offset)
            coords.append((x,y))
        p.line(coords, ['#5c5c79','#a39aa0','#6b6880','#c0a697','#665b77'][[0,3,8,12,15].index(offset)])
    p.save('orbit-bg')
    f=Plate(seed=111)
    for x,y,side in [(0,229,1),(376,218,1)]:
        beam(f,x,y+40,146,7,'#6d6e84','#aeb4c0','#252c44')
        for xx in range(x,x+136,35):
            f.poly([(xx,y+45),(xx+9,y+12),(xx+27,y+3),(xx+37,y+35),(xx+28,y+52)],'#444d6d')
            f.poly([(xx+9,y+12),(xx+27,y+3),(xx+36,y+34),(xx+20,y+41)],'#6f7e9a')
            f.line([(xx+13,y+10),(xx+24,y+38)],'#b3bad0')
            for i in [9,16,23]: f.line([(xx+5+i,y+25-i//3),(xx+11+i,y+38-i//3)],'#364363')
    f.poly([(0,303),(82,280),(122,293),(231,287),(288,311),(353,285),(447,283),(512,271),(512,320),(0,320)],'#20273f')
    f.line([(0,302),(82,280),(122,293),(231,287),(288,311),(353,285),(447,283),(512,271)],'#555970',2)
    f.speck((0,310,W,10),['#4b526c','#373b54','#675b68'],150,4)
    panel(f, 383, 240, 31, 22, '#a7bbd9')
    f.line([(7,238),(21,220),(21,193),(37,176)], '#8394ad',2)
    f.line([(6,182),(22,206),(39,199),(42,180)], '#bab3bb', 2)
    f.rect(34,173,5,6,'#d2b49a')

    # Tracking dish, gimbal and a numbered inspection hatch.
    f.ellipse((422,172,476,225),'#2c385a','#8795ab',2)
    f.poly([(421,182),(443,206),(463,203),(478,188),(470,207),(457,218),(439,217),(430,208)],'#a5a6ae')
    f.line([(422,183),(441,207),(462,204),(477,189)],'#e3cdb1',2)
    f.line([(443,206),(451,183),(467,180)],'#acbbca',2)
    f.rect(464,178,7,4,'#dfb992')
    beam(f,449,219,7,32,'#8e98a7','#bcc3c4','#35435b')
    roof(f,73,263,54,20,'#4a596f','#31394f','#9699a9')
    stencil(f,83,268,'05','#e0d9be',2)
    hazard(f,83,284,51,'#ad9189','#42455d')

    # A maintenance tool rack and a second smaller, folded solar collector.
    f.line([(320,226),(339,211),(355,211),(377,232)], '#5d6f8b',3)
    f.poly([(324,211),(353,195),(376,203),(349,222)],'#536583')
    for x in range(334,359,6): f.line([(x,207-(x-334)//2),(x+14,217-(x-334)//2)],'#839bb6')
    f.line([(324,211),(353,195),(376,203),(349,222),(324,211)],'#bac3c5')
    f.line([(350,219),(350,232),(370,236)],'#b19280',2)
    roof(f, 335, 234, 31, 15, '#625866', '#343855', '#aa9ca3')
    f.rect(338,239,22,6,'#334259'); f.rect(342,241,5,2,'#cbd9bf')

    f.save('orbit-fg')


def archive():
    p=Plate('#251e32', 32)
    for inset in range(0,175,29):
        p.poly([(inset,0),(512-inset,0),(490-inset,55+inset//3),(372-inset//2,116+inset//9),(140+inset//2,116+inset//9),(22+inset,55+inset//3)],['#342843','#3d2d49','#4f3852','#5e4057','#70465b','#745062','#835b6f'][inset//29])
    for x,y,w,h in [(16,60,39,183),(65,78,44,161),(120,101,35,126),(166,115,26,95),(200,127,27,70),(288,128,31,71),(330,110,25,107),(363,96,45,144),(413,83,36,170),(464,59,40,206)]:
        roof(p,x,y,w,h,'#312637','#241f30','#664c57')
        for yy in range(y+5,y+h-1,7):
            p.rect(x+4,yy,w-8,1,'#795660')
            p.rect(x+w-10,yy+2,2,1,p.rng.choice(['#9f6979','#ddb08d','#a68884']))
    p.poly([(0,300),(230,187),(282,187),(512,300),(512,320),(0,320)],'#2a253a')
    for y in range(208,320,15): p.rect(0,y,W,1,'#584358')
    p.save('archive-bg')
    f=Plate(seed=89)
    for x,y,w,h in [(0,94,72,226),(83,130,39,190),(390,113,50,207),(448,63,64,257)]:
        roof(f,x,y,w,h,'#453143','#252130','#876373')
        for yy in range(y+13,318,14):
            f.rect(x+5,yy,w-10,10,'#322639'); f.rect(x+5,yy,w-10,1,'#93697a')
            for xx in range(x+7,x+w-8,6):
                f.rect(xx,yy+3,3,4,f.rng.choice(['#715166','#8f676d','#554356','#ad7f78']))
            f.rect(x+w-11,yy+3,3,2,'#e2b993')
    beam(f,0,261,168,10,'#755868','#ad7b86','#2a2232')
    beam(f,343,273,169,10,'#725469','#b28791','#292134')
    for x in [12,48,84,122,379,419,458,498]: beam(f,x,280,6,40,'#674c62','#ab7a85','#272032')
    for y in range(290,320,6): f.speck((0,y,W,2),['#685168','#574054','#997084'],42,5)
    # A tape transport with two reels, tension guides and a read head.
    roof(f, 126, 204, 73, 42, '#3c2a42', '#272432', '#866978')
    for x in (147, 181):
        f.ellipse((x-13,210,x+11,234),'#615069','#a38085')
        f.ellipse((x-5,217,x+4,225),'#332a43','#bb9490')
        f.rect(x-1,220,2,2,'#dbc2a0')
    f.line([(136,226),(145,240),(162,240),(172,230),(185,230),(192,220)],'#c6987d')
    f.rect(157,237,9,5,'#82747e')

    # Read-head controls and cartridge library index numbers.
    for x,y,num in [(23,113,'06'),(396,139,'06')]:
        f.rect(x,y,31,10,'#322637')
        stencil(f,x+4,y+2,num,'#e0bca1')
        f.rect(x+21,y+3,6,3,'#ce937e')
    for x in (147,181):
        for dx,dy in [(-7,-4),(6,-4),(0,7)]:
            f.rect(x+dx-1,220+dy,3,2,'#b48a92')
    panel(f,135,252,48,25,'#e0a996')
    f.line([(160,242),(160,250),(170,250)],'#c8877c')
    hazard(f,346,277,61,'#b98683','#52394b')

    # A punch-tape reader. The track feeds through a guide and over the optical head.
    x, y = 320, 174
    roof(f,x,y,57,47,'#4d3b53','#302a40','#b78e97')
    f.rect(x+5,y+6,47,23,'#252537')
    f.ellipse((x+7,y+7,x+28,y+27),'#7d6276','#c29b9f')
    f.ellipse((x+15,y+13,x+21,y+20),'#383043','#ebbb9c')
    f.line([(x+15,y+25),(x+15,y+33),(x+33,y+33),(x+33,y+28),(x+48,y+28),(x+48,y+42)],'#d5b089',4)
    for dx in (17,21,25,29): f.rect(x+dx,y+32,1,2,'#705863')
    f.rect(x+31,y+25,5,6,'#b8a0a2'); f.rect(x+34,y+26,2,2,'#fee4b7')
    stencil(f,x+9,y+39,'06','#dac4a7')

    f.save('archive-fg')


def core():
    p=Plate('#251d2b', 61)
    p.poly([(0,97),(158,54),(253,64),(340,56),(512,98),(512,294),(0,294)],'#362638')
    for x in range(0,W,23):
        y=76+int(abs(256-x)*.21)
        p.rect(x,y,18,198,'#48313e')
        p.rect(x+2,y,2,198,'#674653')
        for yy in range(y+13,282,19): p.rect(x+5,yy,7,2,'#886152')
    for cy,width,color in [(150,106,'#53353d'),(155,92,'#6e4549'),(163,84,'#a46654'),(167,75,'#bc8464'),(166,72,'#523140')]:
        p.ellipse((256-width,cy-width,256+width,cy+width),color)
    for i in range(32):
        a=i*pi/16
        x,y=round(256+88*cos(a)),round(162+88*sin(a))
        p.rect(x-2,y-2,4,4,'#d4a57b' if i%4 else '#f4cb8a')
        p.line([(round(256+98*cos(a)),round(162+98*sin(a))),(round(256+103*cos(a)),round(162+103*sin(a)))],'#271f2c',2)
    p.ellipse((206,116,306,216),'#824c48')
    p.ellipse((218,128,294,204),'#b77858')
    p.ellipse((232,143,280,191),'#e3a571')
    p.ellipse((244,153,268,179),'#ffda9c')
    for i in range(7):
        p.line([(189,111+i*13),(242,151+i*4),(282,184-i*5),(320,121+i*14)],['#b67760','#edbe83','#985653'][i%3])
    p.poly([(0,262),(109,249),(170,257),(219,232),(288,234),(355,257),(424,250),(512,262),(512,320),(0,320)],'#3c2c38')
    for y in range(268,320,9): p.rect(0,y,W,1,'#6b4c49')
    p.save('core-bg')
    f=Plate(seed=18)
    for x,y,w,h in [(0,70,53,250),(62,203,55,117),(407,212,55,108),(462,76,50,244)]:
        roof(f,x,y,w,h,'#4f3942','#311e2c','#aa775d')
        for yy in range(y+12,y+h-4,23): vents(f,x+7,yy,w-17,4,'#73524e','#342638')
        f.speck((x,y,w,h),['#75544d','#654751','#57414a'],h*3,4)
    pipe(f,[(0,115),(105,115),(136,150),(136,234),(164,260),(164,319)],('#271f2b','#9b6152','#ca9470'),12)
    pipe(f,[(512,110),(418,110),(383,143),(383,235),(355,260),(355,319)],('#271e2b','#9b6152','#d19b72'),12)
    for x in [65,107,401,451]:
        y=274+x%11
        f.rect(x,y,14,9,'#b6855f'); f.rect(x+2,y+2,10,3,'#ecc48a')
    for x in range(177,347,12): f.rect(x,302,7,3,'#a66b54')
    # Copper heat pipes and fin stacks conduct waste heat out from the chamber.
    for x,y in [(70,211),(420,215)]:
        for i in range(7):
            f.rect(x+i*4,y+i%2,3,23,'#956e66')
            f.rect(x+i*4,y+i%2,1,21,'#cea582')
        beam(f,x-1,y+23,31,4,'#9e7467','#d8a981','#362434')
    panel(f, 73, 179, 33, 22, '#eed197')

    # Raised gate label and coolant couplings on each pipe bend.
    roof(f,410,248,45,21,'#735052','#422d38','#ba8e72')
    stencil(f,420,253,'07','#ffd69a',2)
    for x,y in [(98,115),(418,110),(135,191),(383,201)]:
        f.rect(x-6,y-6,13,13,'#704e50')
        f.rect(x-7,y-5,15,2,'#e2a87f'); f.rect(x-5,y+4,11,2,'#352b39')
        f.rect(x-4,y-1,2,2,'#f3b986'); f.rect(x+4,y-1,2,2,'#f3b986')
    for x in [179,318]: hazard(f,x,292,17,'#ddab70','#6c4b50')

    # Coolant manifold: two gauges, a forked return, and an isolation wheel.
    pipe(f,[(104,249),(151,249),(166,233),(188,233),(199,222),(199,214)],('#2c2635','#9c7066','#dfab86'),6)
    for x,y in [(172,233),(191,229)]:
        f.ellipse((x-6,y-18,x+6,y-6),'#382c3a','#cba384',2)
        f.ellipse((x-3,y-15,x+3,y-9),'#dec698')
        f.line([(x,y-11),(x+2,y-14)],'#885564')
    f.ellipse((143,242,157,256),None,'#d9997b',2)
    f.line([(146,249),(154,249)],'#edb693'); f.line([(150,245),(150,253)],'#f9c697')
    hazard(f,170,251,34,'#d3a278','#553b46')

    f.save('core-fg')


def objects():
    # Sprites use different silhouettes and silhouettes read at low resolution.
    p=Plate(size=(104,48)); p.line([(16,0),(16,19),(33,37),(67,37),(86,17),(86,0)],'#9e9b84',2)
    roof(p,28,19,49,20,'#80745f','#4a5152','#c2ab80'); p.rect(31,22,43,2,'#e1bd8b')
    for x in range(33,75,7): p.rect(x,26,2,10,'#af8e6d')
    p.rect(45,29,13,8,'#2d4145'); p.rect(47,31,9,2,'#e8c489'); p.save('launch-object')
    p=Plate(size=(118,38)); p.poly([(1,18),(8,8),(19,5),(100,5),(112,12),(116,27),(6,27)],'#542d36')
    p.rect(12,10,94,13,'#95715f'); p.rect(13,11,88,1,'#d9a67d'); p.rect(7,24,107,3,'#c79361')
    for x in range(15,101,12): p.rect(x,13,8,6,'#493c43'); p.rect(x+1,14,6,2,'#fae1aa')
    for x in [15,27,89,100]: p.ellipse((x,24,x+7,32),'#241e2c','#675057')
    p.rect(105,17,8,2,'#ffe8a7'); p.save('copper-object')
    p=Plate(size=(54,48)); p.line([(28,0),(28,15),(21,21)],'#8c799b',2); p.poly([(17,19),(37,19),(42,34),(11,34)],'#57496d'); p.rect(19,24,14,11,'#bb9ab1'); p.rect(21,27,10,8,'#fae1b7'); p.rect(11,35,31,3,'#3e364b'); p.save('crystal-object')
    p=Plate(size=(95,41)); p.poly([(1,29),(14,24),(83,24),(93,28),(79,36),(18,36)],'#a97458')
    p.rect(22,13,43,13,'#544d4c'); p.rect(20,11,48,4,'#89978a'); p.rect(29,16,12,6,'#ecd5a0'); p.rect(44,16,12,6,'#b9b68e')
    p.line([(65,12),(65,2),(76,2)],'#bba78d'); p.rect(74,3,5,2,'#ffce77'); p.line([(1,38),(94,38)],'#599598'); p.save('relay-object')
    p=Plate(size=(124,64)); p.line([(5,36),(118,23)],'#aeb9c2',2)
    for x,y in [(9,29),(84,20)]:
        p.poly([(x,y),(x+27,y-4),(x+33,y+11),(x+6,y+16)],'#436185')
        p.line([(x,y),(x+27,y-4),(x+33,y+11),(x+6,y+16),(x,y)],'#9aaabb')
        for k in [8,16,24]: p.line([(x+k,y-1),(x+k+6,y+13)],'#7088a1')
    p.poly([(46,21),(69,17),(80,31),(68,41),(49,41),(41,31)],'#bca58c'); p.rect(51,23,19,8,'#ddd0ab'); p.rect(52,32,12,4,'#6e768c'); p.line([(66,17),(83,7),(82,1)],'#b8bfbd',2); p.rect(80,1,4,2,'#e7c789'); p.save('orbit-object')
    p=Plate(size=(69,66)); p.line([(8,0),(8,43),(50,43),(50,0)],'#8f6f81',2)
    p.rect(2,31,56,21,'#443444'); p.rect(3,31,55,3,'#a58087'); p.rect(6,36,47,10,'#77525f')
    for x in [10,18,26,34,42]: p.rect(x,40,4,3,'#d3ae91')
    p.poly([(8,52),(51,52),(58,63),(17,63)],(200,140,160,82)); p.save('archive-object')
    p=Plate(size=(71,71)); p.ellipse((5,5,65,65),None,'#edbc92',1); p.ellipse((13,13,57,57),None,'#a06f68',2)
    for i in range(12):
        a=i*pi/6
        x,y=round(35+30*cos(a)),round(35+30*sin(a)); p.rect(x-1,y-1,3,3,'#ffe1a7' if i%3==0 else '#cca17d')
    p.poly([(35,20),(46,35),(35,50),(24,35)],'#f1bf88'); p.poly([(35,24),(43,35),(35,45),(27,35)],'#ffe9bc'); p.save('core-object')


def robot():
    # Tern is a salvage robot with a sandstone shell, red shoulder marks and a broad smoked-glass face.
    for mood in ['idle','blink','dive','proud','miss']:
        p=Plate(size=(66,76)); outline='#162132'; edge='#5b5a5d'; shade='#aa7a65'; warm='#e1b769'; lit='#ffe1a1'
        p.line([(29,16),(26,15),(23,8),(18,8)],outline,3); p.rect(15,6,5,4,'#e38668'); p.rect(15,6,3,1,'#ffbd84')
        p.poly([(18,22),(20,16),(24,14),(45,14),(52,19),(54,40),(49,45),(24,46),(17,40)],outline)
        p.poly([(21,21),(24,17),(44,17),(50,20),(51,39),(47,43),(25,44),(20,39)],shade)
        p.poly([(21,20),(26,17),(45,17),(48,20),(49,36),(45,40),(25,41),(21,37)],warm)
        p.line([(23,23),(26,20),(43,20)],lit,2)
        p.poly([(24,25),(27,22),(44,22),(47,25),(47,36),(43,39),(26,39),(23,35)],outline)
        p.poly([(27,24),(42,24),(45,26),(45,35),(42,37),(27,37),(25,34),(25,27)],'#32505e')
        p.line([(27,25),(35,25)],'#668e94'); p.rect(28,26,3,1,'#557986'); p.rect(42,35,2,1,'#768d84')
        for eye, x in enumerate([29,38]):
            if mood=='idle': p.rect(x,29,3,5,'#e8f3c8')
            if mood=='blink': p.rect(x,33,4,1,'#e8f3c8')
            if mood=='dive':
                p.rect(x,28,4,6,'#fef0bb')
                p.rect(x+1,29,1,2,'#ffffde')
            if mood=='proud':
                p.line([(x,32),(x+2,29),(x+4,32)] if eye == 0 else [(x,31),(x+3,31)],'#e8f3c8')
                p.rect(x-1,34,2,1,'#f5ad89')
            if mood=='miss':
                p.line([(x,30+eye*2),(x+2,33),(x+4,33-eye*2)],'#f9c3a1')
        if mood=='proud': p.line([(33,34),(34,35),(36,35),(37,34)],'#ebf2cb')
        if mood=='miss': p.rect(35,35,2,1,'#d69488')
        if mood=='dive': p.rect(35,35,2,2,'#fef0bb')
        for x in [15,49]:
            p.rect(x,28,6,12,outline); p.rect(x+1,29,4,9,edge); p.rect(x+1,30,3,3,'#e08d73')
        p.rect(28,44,13,5,outline); p.rect(30,45,9,2,'#747c73')
        p.poly([(23,48),(30,46),(45,47),(49,51),(47,61),(20,61),(19,53)],outline)
        p.rect(25,49,19,8,shade); p.rect(28,49,15,3,warm); p.rect(30,52,7,3,'#6e9691'); p.rect(41,54,2,1,'#f8d69b')
        if mood=='proud': p.line([(24,49),(18,45),(13,47)],outline,5); p.line([(23,48),(17,45),(13,47)],warm,2)
        elif mood=='dive': p.line([(24,52),(17,49),(12,52),(13,59)],outline,4); p.line([(23,52),(17,50),(13,54)],warm,2)
        else: p.line([(24,51),(17,50),(12,55),(14,59)],outline,4); p.line([(23,51),(17,51),(14,55)],shade,2)
        if mood=='proud':
            p.line([(47,51),(53,47),(57,39)],outline,5)
            p.line([(47,50),(53,47),(57,40)],warm,2)
            p.rect(56,36,4,4,lit); p.rect(55,38,1,2,shade)
        elif mood=='miss':
            p.line([(47,52),(53,49),(53,43),(49,41)],outline,4)
            p.line([(47,52),(52,49),(52,44),(49,42)],shade,2)
        else:
            p.line([(47,51),(51,53),(53,58)],outline,4)
            p.line([(47,51),(50,54)],warm,2)
        for x in [23,42]:
            p.poly([(x,59),(x+7,59),(x+8,66),(x+5,68),(x-2,68),(x-2,65)],outline)
            p.rect(x-1,64,7,2,edge); p.rect(x,62,5,2,shade)
        if mood=='dive':
            for x,y in [(26,68),(41,69)]: p.poly([(x,y),(x+5,y),(x+3,y+6),(x+2,y+4)],'#e3a264')
        p.save('tern-'+mood)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for sector in [launch, copper, crystal, relay, orbit, archive, core]:
        sector()
    objects()
    robot()
