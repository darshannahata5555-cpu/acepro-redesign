# The AcePro district. Every building stands for something AcePro does.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

def ground():
    extrude(rrect(0, 0, 42, 30, 4), 'white', 'z', -.9, 0, .06); extrude(rrect(0, 0, 42.7, 30.7, 4.3), 'soft', 'z', -1.25, -.9)
    # roads: one along y to the bridge, one along x
    box(4, 0, 0, 3, 30, .03, 'road'); box(0, -3.500, 0, 41.8, 3, .031, 'road')
    for k in range(-7, 8):
        if abs(k*2+3.5) > 2: box(4, k*2, .03, .1, .9, .015, 'white')
    for k in range(-10, 11):
        if abs(k*2-4) > 2.2: box(k*2, -3.5, .03, .9, .1, .015, 'white')
    for k in range(5): box(3-.05+k*.52, -1.55, .035, .28, .8, .015, 'white'); box(1.95, -4.600+k*.52, .035, .8, .28, .015, 'white')
    # lawns
    for x, y, w, d in ((-9.2, 6.4, 22, 15.6), (13.2, 6.4, 13.6, 15.6), (-9.2, -10, 22, 8.4), (13.2, -10, 13.6, 8.4)): extrude(rrect(x, y, w, d, 1.2), 'white', 'z', 0, .1); extrude(rrect(x, y, w-.7, d-.7, 1), 'pale', 'z', .1, .115)

def bridge(side=None):
    if side is not None: return near()
    # cable-stayed bridge leading in from the city
    box(4, 40, -.35, 3.4, 50, .38, 'white'); box(4, 40, .03, 2.8, 50, .03, 'road')
    for s in (-1,): box(4+s*1.62, 40, .03, .1, 50, .35, 'soft')
    for y in (27, 49):
        for s in (-1,): rod((4+s*2.1, y, -1.2), (4+s*.25, y, 10.5), .22, 'white', 12)
        box(4, y, -1.3, 5.6, 1.6, .6, 'stone', .05); box(4, y, -.7, 4.2, .4, .35, 'white')
        for s in (-1,):
            for k in range(1, 7):
                for e in (-1, 1): rod((4+s*.2, y, 10.7-k*.32), (4+s*1.62, y+e*k*1.62, .36), .025, 'mid', 5)
    for k in range(-1, 6): box(4, 17+k*2, .06, .1, .9, .015, 'white')
    for k in range(0, 24): box(4, 17+k*2, .06, .1, .9, .012, 'white')

def near():
    box(5.62, 40, .03, .1, 50, .35, 'soft'); box(5.62, -40, .03, .1, 50, .3, 'soft')
    for y in (27, 49):
        rod((6.1, y, -1.2), (4.25, y, 10.5), .22, 'white', 12); box(4, y, 9.9, .8, .5, 1.5, 'blue', .05)
        for k in range(1, 7):
            for e in (-1, 1): rod((4.2, y, 10.7-k*.32), (5.62, y+e*k*1.62, .36), .025, 'mid', 5)
    tree(7.2, -13.1, .1); palm(6.3, -14.3, .05, 1.15)
def causeway():
    box(4, -40, -.35, 3.4, 50, .38, 'white'); box(4, -40, .03, 2.8, 50, .03, 'road'); box(4-1.62, -40, .03, .1, 50, .3, 'soft'); [box(4, -18-k*5, -1.3, 2.4, .8, .95, 'stone') for k in range(9)]; [box(4, -16.5-k*2, .06, .1, .9, .012, 'white') for k in range(24)]

def hq(x, y, z=.1):
    # the logo as a building: a blue block under a grey chevron
    box(x, y, z, 11.4, 8.6, .22, 'white', .03); box(x, y-.2, z+.22, 11, 8, .2, 'stone')
    z += .42; box(x, y, z, 9, 6.4, 5.2, 'blue', .05)
    win(x, y, z+.5, 9, 6.4, 4.5, 9, 3, 'sky', '+x', .3, colsd=6); [box(x-3.9+k*.98, y-3.2, z+.5, .62, .1, 1.1, 'sky') for k in (0, 1, 7, 8)]; [box(x-3.9+k*.98, y-3.2, z+3.75, .66, .1, 1.15, 'sky') for k in range(9)]
    for f in (3.45,): box(x, y, z+f, 9.16, 6.56, .1, 'white')
    # entrance
    box(x, y-3.25, z, 3.4, .5, 1.7, 'white', .04); box(x, y-3.52, z, 2.7, .08, 1.45, 'navy')
    for k in (-1, 0, 1): box(x+k*.88, y-3.57, z+.08, .06, .06, 1.35, 'sky')
    for k in range(3): box(x, y-4.300-k*.32, z-.42, 3.8+k*.5, .7, .34-k*.1, 'white')
    # chevron roof, taken from the logo mark
    P = [(-6.2, 4.700), (0, 10.2), (6.2, 4.700), (6.2, 3.300), (4.75, 3.300), (0, 7.500), (-4.75, 3.300), (-6.2, 3.300)]
    extrude([(x+a, z+b) for a, b in P], 'grey', 'y', y-4.1, y+3.6, .03); extrude([(x+a*.985, z+b+.05) for a, b in ((-6.2, 4.7), (0, 10.2), (6.2, 4.7), (6.1, 4.62), (0, 10.0), (-6.1, 4.62))], 'white', 'y', y-4.14, y+3.64)
    extrude([(x-4.4, z+5.2), (x+4.4, z+5.2), (x+2.2, z+5.45), (x, z+7.3), (x-2.2, z+5.45)], 'blue', 'y', y-3, y+3)
    for k in range(9): v = y-3.6+k*.86; [rod((x, v, z+10.27), (x+s*6.2, v, z+4.77), .035, 'white', 5) for s in (-1, 1)]
    for s in (-1, 1):
        for k in (0, 1, 2): rod((x+s*2.2, y-2.2+k*2.1, z+8.29), (x+s*3.9, y-2.2+k*2.1, z+6.78), .42, 'navy', 4)
    text('Ace', (x+.16, y-3.3, z+2.62), 1.15, 'sign', align='RIGHT'); text('Pro', (x+.2, y-3.3, z+2.62), 1.15, 'sign', align='LEFT', font='/System/Library/Fonts/Supplemental/Arial.ttf')
    for a in (-5.45, 5.45):
        for b in (-3.6, 0, 3.1): box(x+a, y+b, z-.2, .5, .5, 3.55, 'white', .03)

def vault(x, y, z=.1):
    box(x, y, z, 8.6, 6.4, .2, 'white'); z += .2; box(x, y, z, 7.8, 5.6, 4.6, 'white', .05); box(x, y, z, 8, 5.8, .5, 'stone'); box(x, y, z+4.6, 8.3, 6.1, .38, 'blue', .04); parapet(x, y, z+4.98, 7.6, 5.4, 'white'); box(x, y+.4, z+4.98, 3.6, 2.6, .7, 'pale', .03); ac(x-2.7, y+1.2, z+4.98); ac(x-2.7, y-.6, z+4.98)
    for k in range(5): box(x+3.95, y-2+k, z+.9, .16, .28, 3.2, 'soft')
    for k in range(4): box(x+3.95, y-1.5+k, z+1.5, .1, .42, 2.0, 'navy')
    f = y-2.8; c = z+2.35
    for r, t, m in ((2.0, .22, 'soft'), (1.78, .34, 'blue'), (1.45, .44, 'white'), (.62, .56, 'blue')): extrude(circ(x-.4, c, r, 64), m, 'y', f-t, f, smooth=True)
    for k in range(12): a = math.pi*k/6; extrude(circ(x-.4+1.6*math.cos(a), c+1.6*math.sin(a), .085, 12), 'white', 'y', f-.4, f, smooth=True)
    for k in range(5): a = 2*math.pi*k/5+.3; rod((x-.4, f-.66, c), (x-.4+1.1*math.cos(a), f-.66, c+1.1*math.sin(a)), .06, 'navy'); ball(x-.4+1.1*math.cos(a), f-.66, c+1.1*math.sin(a), .11, 'sun', 1, 2)
    extrude(circ(x-.4, c, .2, 24), 'navy', 'y', f-.75, f, smooth=True); box(x+1.75, f-.1, c-.5, .3, .3, 1, 'grey', .03)

def exchange(x, y, z=.1):
    box(x, y, z, 7.4, 6.2, .2, 'white'); z += .2; box(x, y, z, 6.6, 5.4, 1.9, 'pale', .04); win(x, y, z, 6.6, 5.4, 1.8, 7, 1, 'mid', gap=.22)
    box(x, y, z+1.9, 7, 5.8, 1.05, 'navy', .04); box(x, y, z+2.95, 6.6, 5.4, .22, 'white')
    box(x-.5, y+.4, z+3.17, 4.6, 3.8, 3.4, 'white', .04); win(x-.5, y+.4, z+3.3, 4.6, 3.8, 3.2, 6, 3, 'sky', gap=.26, zpad=.4); box(x-.5, y+.4, z+6.57, 4.9, 4.1, .2, 'blue'); parapet(x-.5, y+.4, z+6.77, 4.5, 3.7)
    rod((x-1.6, y+1, z+6.7), (x-1.6, y+1, z+9.3), .05, 'navy'); ball(x-1.6, y+1, z+9.35, .12, 'sun', 1, 2); cyl(x+.4, y+.6, z+6.77, .75, .35, 'pale'); ac(x+1, y-.7, z+6.77)

KIND = [('blue', 3, 1, 0), ('blue', 4, 1, 0), ('blue', 3, 0, 1), ('blue', 4, 1, 0), ('blue', 4, 1, 0), ('blue', 4, 1, 0), ('white', 3, 0, 1), ('white', 3, 0, 1), ('white', 3, 0, 1), ('grey', .5, 0, 0), ('grey', 1, 2, 0), ('grey', 3, 0, 1)]
def tower(x, y, z, kind, w=2.0, fh=1.12):
    m, solid, glass, open_ = kind; box(x, y, z, w+.5, w+.5, .12, 'white'); z += .12
    n = math.ceil(solid); h = fh * (.5 if solid < 1 else 1); wm = {'blue': 'sky', 'white': 'mid', 'grey': 'pale'}[m]
    for k in range(n):
        box(x, y, z, w, w, h-.1, m); win(x, y, z, w, w, h-.1, 4, 1, wm, gap=.16, zpad=.42 if h > .6 else .24, inset=.03); box(x, y, z+h-.1, w+.12, w+.12, .1, 'white' if m != 'white' else 'soft'); z += h
    for k in range(glass): box(x, y, z, w, w, h-.08, 'glass'); [rod((x+a*w/2, y+b*w/2, z), (x+a*w/2, y+b*w/2, z+h-.08), .035, 'mid') for a in (-1, 1) for b in (-1, 1)]; box(x, y, z+h-.08, w+.08, w+.08, .08, 'white'); z += h
    if open_:
        for a in (-1, 1):
            for b in (-1, 1): rod((x+a*w/2, y+b*w/2, z), (x+a*w/2, y+b*w/2, z+fh*.95), .045, 'navy')
        for t in (.95,):
            for p, q in (((-1,-1),(1,-1)), ((1,-1),(1,1)), ((1,1),(-1,1)), ((-1,1),(-1,-1))): rod((x+p[0]*w/2, y+p[1]*w/2, z+fh*t), (x+q[0]*w/2, y+q[1]*w/2, z+fh*t), .045, 'navy')
def towers(x, y, z=.1):
    # tall at the back, short in front; order follows data.mjs
    slots = [1, 3, 4, 5, 0, 2, 6, 7, 8, 11, 10, 9]
    for i, k in enumerate(slots): r, c = divmod(i, 4); tower(x-4.4+c*2.95, y+4-r*3.6, z, KIND[k])

def pavilion(x, y, z=.1):
    # fund of funds: several funds under one roof
    box(x, y, z, 7.6, 6, .3, 'white', .03); z += .3
    for dx, dy, w, d, h, m in ((-2.2, 1.4, 1.3, 1.2, 2.2, 'blue'), (-.4, 1.4, 1.2, 1.2, 1.5, 'white'), (1.5, 1.4, 1.5, 1.2, 1.9, 'mid'), (-2.2, -.9, 1.3, 1.5, 1.2, 'soft'), (1.6, -.9, 1.3, 1.4, 1.1, 'blue')): box(x+dx, y+dy, z, w, d, h, m, .03); win(x+dx, y+dy, z, w, d, h, 3, max(1, round(h/.6)), 'pale' if m in ('blue', 'mid') else 'mid', gap=.16, zpad=.24, inset=.025)
    cyl(x-.3, y-.9, z, .7, 1.6, 'white'); cyl(x-.3, y-.9, z+1.6, .76, .1, 'blue')
    w, d, h = 7, 5.4, 3.3; box(x, y, z, w, d, h, 'glass')
    for a in range(5):
        for b in (-1, 1): rod((x-w/2+a*w/4, y+b*d/2, z), (x-w/2+a*w/4, y+b*d/2, z+h), .055, 'white')
    for b in range(1, 4):
        for a in (-1, 1): rod((x+a*w/2, y-d/2+b*d/4, z), (x+a*w/2, y-d/2+b*d/4, z+h), .055, 'white')
    for e in (0, h):
        for b in (-1, 1): rod((x-w/2, y+b*d/2, z+e), (x+w/2, y+b*d/2, z+e), .08, 'white'); rod((x+b*w/2, y-d/2, z+e), (x+b*w/2, y+d/2, z+e), .08, 'white')
    for a in range(1, 4): rod((x-w/2+a*w/4, y-d/2, z+h), (x-w/2+a*w/4, y+d/2, z+h), .05, 'white')

def site(x, y, z=.1):
    # coming soon
    box(x, y, z, 5.6, 5.8, .15, 'stone'); z += .15; box(x-.3, y+.5, z, 3.4, 3.4, 1.1, 'blue', .03)
    for f in range(3):
        zz = z+1.1+f*1.15
        for a in (-1, 0, 1):
            for b in (-1, 0, 1): box(x-.3+a*1.5, y+.5+b*1.5, zz, .16, .16, 1.15, 'white')
        if f < 2: box(x-.3, y+.5, zz+1.07, 3.5, 3.5, .1, 'pale')
    for f in range(4): rod((x-2.2, y-1.5, z+f*1.1+.5), (x+1.7, y-1.5, z+f*1.1+.5), .03, 'navy')
    for a in range(5): rod((x-2.2+a*.975, y-1.5, z), (x-2.2+a*.975, y-1.5, z+4.2), .03, 'navy')
    cx, cy = x+1.9, y+2.1; H = 8.2
    for a in (-1, 1):
        for b in (-1, 1): rod((cx+a*.22, cy+b*.22, z), (cx+a*.22, cy+b*.22, z+H), .045, 'sun')
    for k in range(11): u = z+k*H/11; s = 1 if k % 2 else -1; rod((cx-.22*s, cy-.22, u), (cx+.22*s, cy-.22, u+H/11), .025, 'sun'); rod((cx+.22, cy-.22*s, u), (cx+.22, cy+.22*s, u+H/11), .025, 'sun')
    box(cx, cy, z+H, .7, .7, .6, 'white', .04); box(cx+.2, cy-.36, z+H+.12, .4, .06, .35, 'navy')
    for b in (-.18, .18): rod((cx+1.9, cy+b, z+H+.7), (cx-5.2, cy+b, z+H+.7), .04, 'sun')
    rod((cx, cy, z+H+1.5), (cx-5.2, cy, z+H+.75), .03, 'sun'); rod((cx, cy, z+H+1.5), (cx+1.9, cy, z+H+.75), .03, 'sun'); rod((cx, cy, z+H+.6), (cx, cy, z+H+1.5), .06, 'sun')
    for k in range(12): t = cx+1.6-k*.56; rod((t, cy-.18, z+H+.7), (t-.28, cy+.18, z+H+.7), .02, 'sun')
    box(cx+1.7, cy, z+H+.1, .7, .6, .6, 'grey', .03); rod((cx-3.6, cy, z+H+.7), (cx-3.6, cy, z+6.1), .02, 'navy'); box(cx-3.6, cy, z+5.5, 1.1, .5, .5, 'blue', .03)
    for k in range(6): box(x-2.5+k*1.0, y-2.8, z, .8, .06, .7, 'sun' if k % 2 else 'white')

def quay():
    # jetty, boats' mooring and a forecourt pool
    box(-8, -16.6, -.75, 9, 3, .28, 'white', .03); [cyl(-12+k*2, -17.9, -1.4, .14, 1.1, 'navy', 12) for k in range(5)]; [box(-8, -15.2-k*.28, -.47+(.13*(2-k)), 3, .3, .14, 'stone') for k in range(3)]
    extrude(rrect(-14.2, 5.4, 3.4, 5.4, .5), 'white', 'z', .1, .42); extrude(rrect(-14.2, 5.4, 2.9, 4.9, .35), 'pool', 'z', .42, .44)
    for k in range(3): cyl(-14.2, 3.9+k*1.5, .4, .05, .8, 'white', 8); ball(-14.2, 3.9+k*1.5, 1.25, .13, 'white', 1, 2)
def bench(x, y, z=.1): box(x, y, z+.22, 1, .3, .06, 'sun'); box(x-.4, y, z, .06, .26, .22, 'navy'); box(x+.4, y, z, .06, .26, .22, 'navy')
def flag(x, y, z=.1, h=4.2): rod((x, y, z), (x, y, z+h), .04, 'navy'); mesh([(x, y, z+h), (x+.75, y, z+h-.12), (x+1.5, y, z+h+.02), (x+1.5, y, z+h-.86), (x+.75, y, z+h-1), (x, y, z+h-.88)], [(0, 1, 4, 5), (1, 2, 3, 4)], 'blue')
def planter(x, y, w=1.6, z=.1): box(x, y, z, w, .5, .3, 'white', .03); [ball(x-w/2+.25+k*.37, y, z+.38, .22, 'leaf2' if k % 2 else 'leaf', 1, 2) for k in range(int((w-.2)/.37))]

def life():
    quay(); [bench(x, -1.35) for x in (-14, -10.500)]; bench(9.5, -1.35); bench(13, -5.65); [flag(x, .5) for x in (-3.4, -1.9)]; [planter(x, -.1) for x in (-12.3, -9.9, -5.3)]; planter(-9, -5.9); planter(-14, -5.9, 2.4)
    for x, y in ((-19, 12.6), (-15.5, 13), (-19.2, 8.5), (-1, 13), (.8, 10.5), (-18.8, 1), (-16, .2), (-1.5, .2), (.6, 3.4)): tree(x, y, .1, 1.15)
    for x, y in ((-19, -7), (-19, -13), (-7.4, -13.2), (.9, -6.5), (.9, -13.2), (19.2, -6.6)): tree(x, y, .1)
    for x, y in ((19.5, -1.4), (19.7, 13.2), (-20.2, -1.4), (-20.2, 4.5), (2, 14.2), (1.9, -14.2)): palm(x, y, .05, 1.15)
    for x in (-16, -8, 0, 9, 17): lamp(x, -1.75, 0, 0, -.5)
    for y in (3, 9.5, -9): lamp(2.25, y, 0, .5)
    for x, y, m in ((-7.6, -.3, 'blue'), (-7.1, -.4, 'grey'), (-4, -1.4, 'mid'), (-12.4, -5.4, 'navy'), (-11.9, -5.5, 'sun'), (6.3, -5.6, 'blue'), (10.5, -5.6, 'mid'), (2.1, 6.5, 'navy'), (-2.5, -5.500, 'blue')): person(x, y, .1, m, 1.25)

PLACES = dict(front=near, hq=lambda: hq(-7.6, 6.2), towers=lambda: towers(13.1, 6.3), vault=lambda: vault(-13.6, -9.6), exchange=lambda: exchange(-4.2, -9.7), pavilion=lambda: pavilion(10.6, -9.9), site=lambda: site(17, -9.8))
def parked(): bus(-11.5, -4.25, .03); car(13.5, -4.2, .03, 'x', 'white', 'soft', rev=-1); rickshaw(9.2, -2.75, .03)
