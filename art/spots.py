# Spot illustrations: small tiles cut from the same district.
from town import *
def tile(w, d, m='pale', r=1.5): extrude(rrect(0, 0, w, d, r), 'white', 'z', -.6, 0, .05); extrude(rrect(0, 0, w+.5, d+.5, r+.25), 'soft', 'z', -.85, -.6); extrude(rrect(0, 0, w-.8, d-.8, r-.3), m, 'z', 0, .02)
def pms():
    tile(13, 10.5)
    for i, k in enumerate((1, 3, 4, 0, 2, 5)): r, c = divmod(i, 3); tower(-3.7+c*3.7, 2-r*3.9, .02, KIND[k], 2.4, 1.3)
    for x, y in ((-5.7, -4.3), (5.6, 4.2), (5.7, -.2), (-5.7, .2)): tree(x, y, 0, 1.1)
    [person(x, y, .02, m, 1.3) for x, y, m in ((-1.9, -3.9, 'navy'), (-1.3, -4.1, 'sun'), (2.1, .1, 'blue'))]; bench(1.8, -4.4, .02)
def fof(): tile(11.5, 9.5); pavilion(0, .3, .02); [tree(x, y, 0, 1.1) for x, y in ((-5, 3.8), (-5, -3.8), (5, 3.9))]; [person(x, y, .02, m, 1.3) for x, y, m in ((1.5, -3.8, 'navy'), (2.1, -3.7, 'sun'), (-2.8, -3.9, 'blue'))]; bench(4, -4, .02)
def aif(): tile(9.5, 9.5); site(-.6, .4, .02); tree(4.1, -.6, 0, 1); tree(3.9, 3.9, 0, 1.1); person(2.9, -3.6, .02, 'sun', 1.3); person(-3.9, -3.9, .02, 'navy', 1.3)
def custody():
    tile(12.5, 10.5); vault(-.3, 1.2, .02); [tree(x, y, 0, 1.1) for x, y in ((-5.5, -3.6), (5.4, 4), (5.5, -1.8))]
    rod((1.9, -4, 0), (1.9, -4, 1.2), .07, 'navy'); rod((4.9, -4, 0), (4.9, -4, 1.2), .07, 'navy'); box(3.4, -4, 1, 4.2, .16, 1.75, 'blue', .03); text('Held in', (3.4, -4.1, 2.28), .66, 'white', depth=.015); text('your name', (3.4, -4.1, 1.5), .66, 'white', depth=.015); person(-1.2, -3.2, .02, 'sun', 1.4); person(-.5, -3.4, .02, 'navy', 1.4)
def reports():
    tile(12, 10)
    for q in range(4):
        z = .05+q*.62; x, y = -1.6+q*.12, .3+q*.1; box(x, y, z, 6.2, 7.2, .5, 'white' if q % 2 == 0 else 'pale', .04); box(x, y-3.62, z+.1, 1.5, .08, .32, 'blue'); text(f'Q{q+1}', (x, y-3.7, z+.26), .34, 'white')
    z = .05+4*.62-.1; x, y = -1.24, .6
    box(x-1.1, y+2.6, z, 3, .5, .05, 'blue'); [box(x-.2+(-.3 if k % 3 == 2 else 0), y+1.7-k*.52, z, 4.8-(.6 if k % 3 == 2 else 0), .16, .04, 'soft') for k in range(5)]
    for r in range(3): box(x, y-1.6-r*.55, z, 5, .42, .04, 'pale' if r else 'mid'); [box(x-1.6+c*1.6, y-1.6-r*.55, z+.04, .9, .12, .03, 'white' if not r else 'sky') for c in range(3)]
    rod((3.1, -3.6, .35), (4.9, 1.2, .35), .2, 'blue', 14); rod((2.92, -4.08, .35), (3.1, -3.6, .35), .1, 'sun', 10); cyl(4.6, 3.2, 0, .75, 1.15, 'white'); cyl(4.6, 3.2, 1.0, .62, .16, 'deep')
def gate():
    tile(13, 10.5, 'pale'); box(0, 0, .02, 12.9, 6.4, .03, 'road'); [box(-5.2+k*1.5, 0, .05, .8, .1, .015, 'white') for k in range(8)]
    for y in (-3.5, 0, 3.5): box(0, y, .03, 3.2, .7, .2, 'white', .03)
    for y in (-3.5, 3.5): box(-.6, y, .2, .4, .4, 5, 'white', .03)
    box(-.6, 0, 4.7, .5, 7.6, .4, 'blue', .03)
    box(-.35, 1.75, 5.2, .16, 3.1, 1.5, 'blue', .03); text('Shares', (-.25, 1.75, 6.25), .64, 'white', '+x', depth=.015); text('Debt', (-.25, 1.75, 5.6), .64, 'white', '+x', depth=.015)
    box(-.35, -1.75, 5.2, .16, 3.1, 1.5, 'navy', .03); text('Intraday', (-.25, -1.75, 6.25), .64, 'white', '+x', depth=.015); text('F&O', (-.25, -1.75, 5.6), .64, 'white', '+x', depth=.015)
    box(.9, 0, .23, 1.1, .62, 1.5, 'white', .04); box(.9, 0, .9, 1.14, .66, .5, 'sky'); box(.9, 0, 1.73, 1.4, .95, .12, 'blue')
    for y0, up in ((3.4, True), (-3.4, False)):
        s = 1 if y0 > 0 else -1; box(2, y0, .23, .4, .4, 1.1, 'navy', .03)
        for k in range(6):
            a, b = k*.5, (k+1)*.5; m = 'sun' if k % 2 == 0 else 'white'
            box(2.05, y0-s*(a+.25), 1.05, .14, .5, .2, m) if not up else box(2.05, y0, 1.2+a, .14, .2, .5, m)
    extrude(circ(-1.75, 3.6, 0, 3), 'white', 'x', 0, .01); car(-3.2, 1.6, .05, 'x', 'blue', 'white', 1.35, -1); car(4.4, 1.6, .05, 'x', 'white', 'soft', 1.35, -1)
    [tree(x, y, 0, 1) for x, y in ((-5.4, 4.500), (5.2, -4.5), (-5.2, -4.5))]
def transfer():
    tile(14, 10); box(0, -2.3, .02, 13.9, 3, .03, 'road'); [box(-6+k*1.7, -2.3, .05, .9, .1, .015, 'white') for k in range(8)]
    box(-3.4, 2.1, .02, 6, 4, .2, 'white'); box(-3.4, 2.3, .2, 5.4, 3.4, 3.9, 'blue', .04); box(-3.4, 2.3, 4.1, 5.8, 3.8, .3, 'white', .03); parapet(-3.4, 2.3, 4.4, 5.4, 3.4)
    box(-4.4, .58, .3, 2.6, .12, 2.2, 'navy'); [box(-4.4, .55, .5+k*.36, 2.6, .12, .06, 'mid') for k in range(3, 6)]; [box(-1.9, .58, 1+k*1.5, 1.3, .1, .8, 'sky') for k in range(2)]; [box(-.68, 1.5+k*1.5, 2.3, .1, 1, .9, 'sky') for k in range(2)]
    text('AcePro', (-4.4, .56, 3.35), .72, 'white')
    # lorry carrying an existing portfolio
    x, y = 2.4, -2.9; box(x+.7, y, .5, 5, 1.7, .22, 'navy', .03); box(x-2.55, y, .4, 1.3, 1.7, 1.7, 'white', .12); box(x-3.0, y, 1.15, .5, 1.74, .65, 'navy', .05); box(x-3.17, y, .5, .12, 1.4, .25, 'soft')
    for a in (-2.4, .2, 2.4):
        for b in (-.85, .85): wheel(x+a, y+b, .42, .4, 'y', .22)
    for k, m in enumerate(('blue', 'white', 'blue')): box(x-.75+k*1.5, y, .72, 1.3, 1.4, 1.25, m, .04); win(x-.75+k*1.5, y, .72, 1.3, 1.4, 1.25, 3, 1, 'sky' if m == 'blue' else 'mid', gap=.14, zpad=.6, inset=.025)
    box(x, y, 1.97, 1.3, 1.4, 1.25, 'mid', .04); win(x, y, 1.97, 1.3, 1.4, 1.25, 3, 1, 'pale', gap=.14, zpad=.6, inset=.025)
    [tree(a, b, 0, 1.1) for a, b in ((2.4, 3.6), (4.500, 2.2), (6, 3.9), (.9, 1.3))]; person(-5.9, -.3, .02, 'sun', 1.4); person(-2.3, -.3, .02, 'navy', 1.4)
def contact():
    tile(11, 9); cyl(-2.4, .6, 0, 1.5, .3, 'white'); cyl(-2.4, .6, .3, 1.15, 3.7, 'blue'); cyl(-2.4, .6, 3.6, 1.28, .22, 'white'); cyl(-2.4, .6, 4, 1.28, .2, 'deep'); ball(-2.4, .6, 4.1, 1.15, 'blue', .45, 4)
    box(-2.4, -.52, 3, 1.3, .12, .22, 'navy'); box(-2.4, -.54, 1.75, 1.1, .1, .8, 'white'); [box(-2.4, -.6, 1.95+k*.2, .8, .04, .06, 'mid') for k in range(3)]
    # envelope
    extrude([(-.2, .25), (4.4, .25), (4.4, 3.3), (-.2, 3.3)], 'white', 'y', -2.3, -2, .03); extrude([(-.2, 3.3), (2.1, 1.5), (4.4, 3.3)], 'soft', 'y', -2.36, -2.29); extrude(circ(2.1, 1.62, .34, 24), 'sun', 'y', -2.46, -2.3, smooth=True)
    [tree(x, y, 0, 1.1) for x, y in ((-4.6, 3.3), (4.4, 2.9), (1.8, 3))]; person(-.8, -2.9, .02, 'navy', 1.5); lamp(4.6, -.2, 0, -.5)
def docs():
    tile(11.5, 9.5)
    for i, x in enumerate((-3, .1)):
        box(x, 1.4, .02, 2.8, 3, 5.4, 'blue' if not i else 'white', .05)
        for k in range(4): box(x, -.12, .25+k*1.3, 2.4, .14, 1.12, 'mid' if not i else 'soft', .02); box(x, -.24, .85+k*1.3, .8, .1, .12, 'white' if not i else 'navy'); box(x, -.21, 1.05+k*1.3, 1, .05, .2, 'white')
    box(.1, -1.1, 1.55, 2.4, 1.9, 1.1, 'soft', .02); [box(.1, -1.9+k*.42, 1.7, 2.1, .07, 1.35-.05*(k % 2), 'white' if k % 2 else 'sun' if k == 2 else 'mid') for k in range(5)]
    for k in range(5): box(3.6, -1+.06*(k % 2), .02+k*.34, 2.5, 3.2, .3, ('white', 'blue', 'white', 'pale', 'white')[k], .03)
    box(3.4, -.3, 1.72, 1.4, .3, .03, 'blue'); [box(3.6, -.9-k*.35, 1.72, 1.9, .1, .03, 'soft') for k in range(4)]; tree(4.6, 3.3, 0, 1.2); person(-3.5, -2.6, .02, 'sun', 1.5); person(-2.7, -2.9, .02, 'navy', 1.5); tree(-5, -3.7, 0, .9)
def help_():
    tile(11.5, 9.5); box(0, .8, .02, 6.4, 3, .2, 'white'); box(0, -.3, .2, 6, 1, 1.5, 'blue', .04); box(0, -.3, 1.7, 6.3, 1.3, .16, 'white', .03); box(0, 2.1, .2, 6, .25, 3.6, 'pale')
    for a in (-2.9, 2.9): box(a, -.6, .2, .16, .16, 3.7, 'white')
    for k in range(8): box(-2.8+k*.8, .7, 3.85, .8, 3.4, .22, 'blue' if k % 2 == 0 else 'white', .02)
    box(0, 1.95, 4.05, 2.6, .3, 1.5, 'navy', .05); text('Help', (0, 1.78, 4.82), .85, 'white'); [person(x, .6, .2, m, 1.9) for x, m in ((-1.5, 'navy'), (1.3, 'white'))]; person(-1.2, -2, .02, 'sun', 1.7); person(1.500, -2.2, .02, 'mid', 1.7); box(1.8, -.4, 1.86, .7, .5, .08, 'white'); [tree(x, y, 0, 1.1) for x, y in ((-4.7, 3.3), (4.7, 3.4), (4.7, -3.4))]; bench(-3.4, -3.3, .02)
def faq():
    tile(10.5, 9); text('?', (0, .3, 3.2), 7.4, 'blue', depth=.7); cyl(0, .3, .02, 2.3, .5, 'white'); cyl(0, .3, .52, 1.9, .25, 'soft'); [person(x, y, .02, m, 1.6) for x, y, m in ((-2.7, -1.9, 'navy'), (-2, -2.2, 'sun'), (2.5, -1.5, 'mid'))]; [tree(x, y, 0, 1.1) for x, y in ((-4.2, 3), (4.1, 3.1))]; bench(1.6, -3.3, .02)
def about(): tile(16, 14.5); hq(-.3, 1.6, .02); [tree(x, y, 0, 1.2) for x, y in ((-7, 6), (-7.1, -4.8), (7, 6), (7, -1.6), (4.6, -5.8))]; [flag(x, -5) for x in (-5, -3.4)]; [person(x, y, .02, m, 1.4) for x, y, m in ((1.4, -4.9, 'navy'), (2, -5.1, 'sun'), (-1.6, -5.9, 'blue'))]; planter(-5, -3.8); planter(3.9, -4.1)
def house():
    tile(9, 8.5); box(-.4, .5, .02, 5, 4.2, .2, 'white'); box(-.4, .6, .2, 4.2, 3.4, 2.5, 'white', .03)
    extrude([(-.4-2.6, 2.6), (-.4, 4.9), (-.4+2.6, 2.6), (-.4+2.6, 2.3), (-.4, 4.55), (-.4-2.6, 2.3)], 'blue', 'y', -1.5, 2.7, .03); extrude([(-2.5, 2.7), (1.7, 2.7), (-.4, 4.52)], 'pale', 'y', -1.05, 2.3)
    box(-.4, -1.12, .2, .95, .1, 1.65, 'blue'); [box(-.4+a, -1.1, 1, .85, .08, .9, 'sky') for a in (-1.35, 1.35)]; [box(1.7, .6+b, 1, .08, .95, .9, 'sky') for b in (-.8, .8)]; extrude(circ(-.4, 3.45, .34, 24), 'sky', 'y', -1.12, -1); box(.9, 1.6, 3.6, .5, .5, 1.3, 'white', .02)
    [box(-.4, -1.9-k*.7, .02, .9, .5, .05, 'white') for k in range(3)]; tree(3.4, 2.9, 0, 1.2); tree(3.3, -.6, 0, .9); person(1.3, -2.6, .02, 'sun', 1.6); person(2, -2.8, .02, 'navy', 1.6); planter(-3, -2.1, 1.3, .02)
SPOTS = dict(house=(house, 13, 1.6), pms=(pms, 19, 1.8), fof=(fof, 16.5, 1), aif=(aif, 18.5, 3.7), custody=(custody, 18, 1.4), reports=(reports, 17.5, .8), gate=(gate, 18.5, 2), transfer=(transfer, 19, 1.2), contact=(contact, 16, 1.4), docs=(docs, 17, 1.8), help=(help_, 17, 1.6), faq=(faq, 16, 2.6), about=(about, 24, 3.6))
