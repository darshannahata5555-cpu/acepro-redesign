# One scene per strategy. Each shows what the strategy holds, taken from src/data.mjs.
from spots import *
def people(*a): [person(x, y, .02, m, s) for x, y, m, s in a]
def ring(x, y, z, r, t, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(location=(x, y, z), rotation=rot, major_radius=r, minor_radius=t, major_segments=72, minor_segments=10); o = bpy.context.object
    for c in list(o.users_collection): c.objects.unlink(o)
    kit_col().objects.link(o); o.data.materials.append(mat(m)); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; THIN.append(o); return o
def kit_col():
    import kit; return kit.COL[0]

def large_cap():  # blue chips: one landmark tower
    tile(8, 8); box(0, .3, .02, 5.8, 5.2, .2, 'white'); box(0, .5, .2, 5, 4.4, 1.15, 'white', .04); win(0, .5, .25, 5, 4.4, 1.05, 7, 1, 'mid', gap=.18, zpad=.3); box(0, .5, 1.35, 5.3, 4.7, .16, 'blue')
    z = 1.5
    for w, h, m in ((3.3, 3.5, 'blue'), (2.5, 2.1, 'blue'), (1.6, 1.1, 'blue')):
        box(0, .5, z, w, w, h, m, .03); n = round(w/.36); g = w/n
        for k in range(n): t = -w/2+g*(k+.5); box(t, .5-w/2, z+.18, g*.52, .1, h-.36, 'sky'); box(w/2, .5+t, z+.18, .1, g*.52, h-.36, 'sky')
        box(0, .5, z+h, w+.14, w+.14, .12, 'white'); z += h+.12
    cyl(0, .5, z, .3, .5, 'white', 24); rod((0, .5, z), (0, .5, z+1.7), .06, 'navy'); ball(0, .5, z+1.7, .13, 'sun', 1, 2)
    box(0, -2.2, .2, 2, .5, .75, 'white', .03); box(0, -2.46, .2, 1.6, .06, .62, 'navy'); flag(-3.2, -3.1, .02, 2.4); tree(3.3, -2.9, 0, .8); tree(3.3, 3.2, 0, 1); tree(-3.4, 3.3, 0, 1); people((-.9, -3.2, 'navy', 1.2), (-.4, -3.3, 'sun', 1.2))

def galaxy():  # around 20 stocks of every size, any sector: an observatory and its planets
    tile(8, 8); cyl(0, .2, .02, 3, .22, 'white', 64); cyl(0, .2, .22, 2.35, 1.9, 'white', 64); cyl(0, .2, .75, 2.38, .75, 'blue', 64); cyl(0, .2, 2.1, 2.5, .2, 'soft', 64)
    for k in range(9): a = math.radians(-100+k*22); box(2.3*math.cos(a), .2+2.3*math.sin(a), .85, .34, .34, .55, 'sky')
    v, f, n = [], [], 48  # dome
    for j in range(13):
        e = math.pi/2*j/12; v += [(2.3*math.cos(e)*math.cos(2*math.pi*i/n), .2+2.3*math.cos(e)*math.sin(2*math.pi*i/n), 2.3+2.2*math.sin(e)) for i in range(n)]
    for j in range(12): f += [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for i in range(n)]
    mesh(v, f, 'blue', smooth=True)
    d = Vector((.62, -.62, .85)).normalized(); c = Vector((0, .2, 2.5)); s = Vector((1, 1, 0)).normalized()
    for k in range(9):  # open slit
        a = math.radians(18+k*9); p = c+Vector((.7071*math.cos(a)*2.31, -.7071*math.cos(a)*2.31, 2.24*math.sin(a)-.2)); q = c+Vector((.7071*math.cos(a+.17)*2.31, -.7071*math.cos(a+.17)*2.31, 2.24*math.sin(a+.17)-.2)); mesh([p-s*.42, p+s*.42, q+s*.42, q-s*.42], [(0, 1, 2, 3)], 'navy')
    rod(c+d*1.4, c+d*3.3, .34, 'white', 24); rod(c+d*3.25, c+d*3.5, .42, 'soft', 24); rod(c+d*3.5, c+d*3.52, .34, 'navy', 24)
    rt = (math.radians(20), math.radians(-14), 0); ring(0, .2, 4.3, 3.7, .035, 'mid', rt)
    from mathutils import Euler
    E = Euler(rt).to_matrix()
    for a, r, m in ((200, .5, 'sun'), (262, .24, 'white'), (20, .4, 'mid'), (75, .3, 'white'), (125, .22, 'sun'), (160, .32, 'deep')): p = E @ Vector((3.7*math.cos(math.radians(a)), 3.7*math.sin(math.radians(a)), 0)); ball(p.x, .2+p.y, 4.3+p.z, r, m)
    box(0, -2.3, .2, .9, .4, 1.3, 'white', .03); box(0, -2.52, .22, .6, .06, 1.05, 'navy'); tree(-3.3, -2.9, 0, .8); tree(3.3, 3.2, 0, 1); people((1.3, -3.1, 'navy', 1.2), (1.8, -3, 'sun', 1.2))

def mid_small():  # mid and small companies side by side
    tile(8, 8)
    box(-2, 1.9, .02, 2.2, 2.2, 4.3, 'blue', .03); win(-2, 1.9, .3, 2.2, 2.2, 3.9, 4, 5, 'sky', gap=.18, zpad=.3); box(-2, 1.9, 4.32, 2.4, 2.4, .14, 'white'); ac(-2.3, 2.1, 4.46); cyl(-1.4, 1.5, 4.46, .3, .6, 'white', 20)
    cyl(1.4, 2, .02, 1.25, 3.1, 'white', 48); [cyl(1.4, 2, .45+k*.68, 1.28, .34, 'mid', 48) for k in range(4)]; cyl(1.4, 2, 3.12, 1.35, .14, 'blue', 48)
    box(-2.3, -1.2, .02, 1.9, 1.7, 1.5, 'white', .02); extrude([(-3.4, 1.5), (-2.3, 2.5), (-1.2, 1.5)], 'blue', 'y', -2.2, -.2, .02); box(-2.3, -2.07, .02, .5, .06, .95, 'navy'); [box(-2.3+a, -2.07, .55, .4, .06, .5, 'sky') for a in (-.6, .6)]; [box(-1.36, -1.2+b, .55, .06, .45, .5, 'sky') for b in (-.4, .4)]
    box(.3, -1.1, .02, 1.9, 1.5, 1.25, 'soft', .02); box(.3, -1.87, .3, 1.5, .06, .65, 'navy'); [box(.3-.8+k*.32, -2.05, 1.05, .32, .5, .1, 'sun' if k % 2 else 'white') for k in range(6)]; box(.3, -1.1, 1.25, 2, 1.6, .1, 'white')
    box(2.6, -1.3, .02, 1.1, 1.1, .85, 'blue', .02); box(2.6, -1.3, .87, 1.4, 1.4, .1, 'white'); box(2.6, -1.88, .35, .8, .06, .35, 'sky'); box(3.17, -1.3, .35, .06, .8, .35, 'sky')
    tree(3.4, 3.3, 0, .9); tree(3.3, .5, 0, .8); lamp(-.8, -2.9, 0, .4); people((-1, -3.2, 'navy', 1.1), (1.2, -3.1, 'sun', 1.1), (1.7, -3.2, 'mid', 1.1)); bench(2.7, -3.1, .02)

def emerging():  # young businesses on the SME Exchange: a workshop getting going
    tile(8, 8); box(-.3, .8, .02, 6.2, 4.4, .16, 'white'); box(-.3, .9, .18, 5.7, 3.8, 1.9, 'white', .03)
    for k in range(3): x = -3.15+k*1.9; extrude([(x, 2.08), (x+1.9, 2.08), (x+1.9, 3.4)], 'blue', 'y', -1, 2.8, .02); box(x+1.9, .9, 2.2, .06, 3.4, 1.0, 'sky')
    box(-1.7, -1.03, .18, 1.9, .1, 1.5, 'navy'); [box(-1.7, -1.09, .7+k*.25, 1.86, .06, .1, 'mid') for k in range(4)]; box(.2, -1.03, .18, .7, .08, 1.35, 'blue'); [box(1.35+k*.72, -1.03, .85, .5, .08, .7, 'sky') for k in range(2)]; [box(2.56, -.3+k*1.05, .8, .08, .7, .75, 'sky') for k in range(3)]
    cyl(-2.6, 2.1, 2.1, .33, 2.9, 'white', 28); cyl(-2.6, 2.1, 4.3, .35, .35, 'sun', 28)
    rod((2.7, -2.4, 0), (2.7, -2.4, 2.1), .06, 'navy'); rod((3.7, -2.4, 0), (3.7, -2.4, 2.1), .06, 'navy'); box(3.2, -2.4, 1.3, 1.7, .14, .95, 'blue', .03); text('SME', (3.2, -2.49, 1.78), .62, 'white', depth=.015)
    for x, y, z, m in ((-3.2, -1.8, .02, 'sun'), (-2.5, -1.9, .02, 'white'), (-2.9, -1.85, .62, 'mid')): box(x, y, z, .6, .6, .6, m, .02); box(x, y-.31, z+.24, .6, .02, .1, 'soft')
    car(.4, -2.7, .02, 'x', 'blue', 'white', 1.15, -1); tree(3.4, 3.2, 0, 1); people((-1.9, -3.1, 'navy', 1.2), (-1.4, -3.2, 'mid', 1.2))

def builder():  # 6 to 10 solid companies: eight blocks, set by hand
    tile(8, 8); s = 1.75; g = s+.05
    def block(x, y, z, m, c):
        box(x, y, z, s, s, s, m, .07); P = [(-.5, -.22), (0, .24), (.5, -.22), (.5, .06), (0, .54), (-.5, .06)]; extrude([(x+a, z+s*.44+b) for a, b in P], c, 'y', y-s/2-.05, y-s/2+.02); extrude([(y+a, z+s*.44+b) for a, b in P], c, 'x', x+s/2-.02, x+s/2+.05)
    x0, y0 = -1.7, .4
    for i, j, k, m, c in ((0, 0, 0, 'blue', 'white'), (1, 0, 0, 'white', 'blue'), (0, 1, 0, 'mid', 'white'), (1, 1, 0, 'blue', 'white'), (0, 1, 1, 'white', 'blue'), (1, 1, 1, 'mid', 'white'), (0, 1, 2, 'blue', 'white')): block(x0+i*g, y0+j*g, .02+k*(s+.02), m, c)
    block(2.7, -1.2, .02, 'sun', 'white'); people((2.4, -2.75, 'navy', 1.7), (3.2, -2.75, 'mid', 1.7), (-2.6, -2.3, 'blue', 1.7))
    extrude([(-1.75, -2.9), (-.55, -2.6), (-.55, -3.2)], 'grey', 'z', .1, .16); rod((-.55, -2.9, .2), (.25, -2.9, .32), .08, 'navy', 12); tree(3.3, 3.2, 0, 1.05); tree(-3.4, -3.2, 0, .75)

def shop():  # the consumption theme: a store, a bag and a basket
    tile(8, 8); box(-.4, 1.2, .02, 6.2, 4, .16, 'white'); box(-.4, 1.3, .18, 5.7, 3.4, 2.9, 'white', .04); box(-.4, 1.3, 3.08, 6, 3.7, .2, 'blue', .03); parapet(-.4, 1.3, 3.28, 5.6, 3.3, 'white', .14, .2); ac(.9, 1.9, 3.28); ac(-2, 1.9, 3.28)
    box(-.4, -.42, .3, 5.2, .1, 1.45, 'navy'); [box(-2.5+k*1.05, -.48, .36, .9, .06, 1.32, 'sky') for k in range(5)]; [box(2.46, .5+k*1.1, .7, .1, .8, 1.5, 'sky') for k in range(3)]
    for k in range(9): x = -.4-2.8+.31+k*.622; o = [(-.35, 2.45), (-1.45, 1.85), (-1.45, 1.7), (-.35, 2.28)]; extrude(o, 'blue' if k % 2 == 0 else 'white', 'x', x-.31, x+.31)
    box(-.4, -.4, 3.3, 3, .22, 1.05, 'navy', .04); text('Store', (-.4, -.53, 3.83), .82, 'white', depth=.015)
    box(2.7, -2.1, .02, 1.7, 1, 2, 'blue', .03); extrude([(2.7+a, 1+b) for a, b in ((-.42, -.2), (0, .2), (.42, -.2), (.42, .05), (0, .46), (-.42, .05))], 'white', 'y', -2.65, -2.58)
    for y in (-2.45, -1.75): [rod((2.7+.45*math.cos(math.pi*k/8), y, 2.02+.75*math.sin(math.pi*k/8)), (2.7+.45*math.cos(math.pi*(k+1)/8), y, 2.02+.75*math.sin(math.pi*(k+1)/8)), .05, 'navy') for k in range(8)]
    x, y = -1.7, -2.5  # basket
    extrude([(x-.75, .1), (x+.75, .1), (x+.95, .95), (x-.95, .95)], 'mid', 'y', y-.5, y+.5, .03); box(x, y, .93, 2.05, 1.15, .1, 'white', .02); box(x-.45, y, 1, .5, .6, .55, 'sun', .03); cyl(x+.2, y, 1, .22, .75, 'white', 20); box(x+.62, y, 1, .36, .6, .4, 'blue', .03); [rod((x, y+.55*math.cos(math.pi*k/8), 1+.95*math.sin(math.pi*k/8)), (x, y+.55*math.cos(math.pi*(k+1)/8), 1+.95*math.sin(math.pi*(k+1)/8)), .045, 'navy') for k in range(8)]
    people((.6, -2.1, 'navy', 1.3),); tree(3.4, 3.3, 0, .9)

def ship():  # one steady vessel carrying many funds
    tile(8, 8, 'pool'); z = .05; hull = lambda k: [(-3.2, .3-1.15*k), (1.9, .3-1.15*k), (2.9, .3-.65*k), (3.45, .3), (2.9, .3+.65*k), (1.9, .3+1.15*k), (-3.2, .3+1.15*k)]
    extrude(hull(.96), 'sun', 'z', z, z+.22); extrude(hull(1), 'blue', 'z', z+.2, z+1.25, .03); extrude(hull(1.03), 'white', 'z', z+1.25, z+1.4)
    d = z+1.4; box(-2.55, .3, d, 1, 1.8, 2.3, 'white', .03); win(-2.55, .3, d+.2, 1, 1.8, 2, 2, 3, 'sky', gap=.18, zpad=.34); box(-2.45, .3, d+2.3, 1.3, 2.3, .5, 'white', .03); box(-1.79, .3, d+2.4, .06, 2, .28, 'navy'); box(-2.45, -.86, d+2.4, 1, .06, .28, 'navy'); cyl(-2.75, .5, d+2.8, .3, .85, 'blue', 24); cyl(-2.75, .5, d+3.25, .31, .2, 'sun', 24); rod((-2.1, .3, d+2.8), (-2.1, .3, d+3.9), .04, 'navy')
    cols = (['blue', 'white', 'mid'], ['mid', 'blue', 'white'], ['white', 'sun'], ['blue'])
    for i, st in enumerate(cols):
        for j in (0, 1):
            for k, m in enumerate(st): m = (m if j == 0 else {'blue': 'soft', 'white': 'blue', 'mid': 'white', 'sun': 'mid'}[m]); x = -1.25+i*1.02; y = -.2+j*1; box(x, y, d+k*.72, .96, .92, .7, m, .015); [box(x-.36+q*.18, y-.47, d+k*.72+.08, .05, .04, .54, 'pale' if m != 'white' and m != 'soft' else 'sky') for q in range(5)]
    rod((2.8, .3, d), (2.8, .3, d+1), .05, 'navy')
    for a, b, l in ((-3, -1.7, 1.6), (.6, -1.6, 2), (-1, -2.7, 1.1), (2, -2.6, .9), (-2.4, 2.6, 1.3), (1, 2.9, 1.6), (3.2, -1.3, .7)): box(a, b, .021, l, .09, .02, 'white')
    for x, y in ((-2.7, -2.9), (3.1, 2.6)): cyl(x, y, 0, .24, .3, 'sun', 20); cyl(x, y, .3, .15, .5, 'white', 20, .06); ball(x, y, .86, .08, 'navy', 1, 2)

def turbine(x, y, h, r, a0):
    cyl(x, y, 0, .5*r/2, .14, 'stone', 28); cyl(x, y, .1, .15*r/1.8, h, 'white', 24, .085*r/1.8); box(x, y+.12, h, .36*r/2, .95*r/2, .36*r/2, 'white', .05); hz = h+.18*r/2; hy = y-.42*r/2
    extrude(circ(x, hz, .17*r/2, 24), 'blue', 'y', hy-.12, hy+.12, smooth=True)
    for k in range(3):
        a = math.radians(a0+k*120); u = (math.cos(a), math.sin(a)); n = (-u[1], u[0]); w = .15*r/1.8
        P = [(x+u[0]*t*r+n[0]*o*w, hz+u[1]*t*r+n[1]*o*w) for t, o in ((.06, -.45), (.22, -.55), (1, -.08), (1, .08), (.22, 1.15), (.06, .5))]; extrude(P, 'white', 'y', hy-.05, hy+.03); T = [(x+u[0]*t*r+n[0]*o*w, hz+u[1]*t*r+n[1]*o*w) for t, o in ((.82, .3), (.82, -.16), (.93, -.12), (.93, .18))]; extrude(T, 'sun', 'y', hy-.07, hy+.04)
def turbines():  # weights that move between large, mid and small caps
    tile(8, 8, 'lawn'); [cyl(x, y, .02, r, .22, 'leaf3', 56, r*.72) for x, y, r in ((-1.5, 1.8, 2.1), (1.9, .4, 1.7), (-1.6, -1.9, 1.4))]
    turbine(-1.3, 1.9, 6.2, 2.7, 100); turbine(2, .5, 4.4, 1.95, 62); turbine(-1.6, -1.9, 3, 1.35, 84)
    box(1.7, -2.5, .02, 1.5, .95, .8, 'blue', .03); box(1.7, -2.5, .82, 1.65, 1.1, .1, 'white'); box(1.4, -3, .1, .45, .06, .6, 'navy'); [box(1.95+k*.22, -3, .4, .12, .06, .28, 'sky') for k in range(2)]; [tree(x, y, 0, s) for x, y, s in ((3.3, 3.2, 1), (3.4, -1, .8), (-3.4, .2, .8))]; people((.3, -3.1, 'navy', 1.2), (-.2, -3, 'sun', 1.2))

def sapling(x, y, z, s, m='leaf2'):
    rod((x, y, z), (x, y, z+.5*s), .035*s+.01, 'navy', 6)
    for k, (zz, r) in enumerate(((.35, .34), (.62, .27), (.88, .18))): cyl(x, y, z+zz*s, r*s, .42*s, m, 20, .03*s)
def nursery():  # small and micro cap funds: young plants under glass
    tile(8, 8, 'lawn'); y0, y1, x0, x1, h, t = .1, 3.2, -3.3, 2.7, 1.7, 3; ym = (y0+y1)/2; box((x0+x1)/2, ym, .02, x1-x0+.2, y1-y0+.2, .3, 'white', .02)
    for r in range(2): box((x0+x1)/2, .95+r*1.4, .32, 5.4, .8, .25, 'mid'); [sapling(-2.8+k*.92, .95+r*1.4, .55, 1.05+.12*((k+r) % 3), ('leaf2', 'leaf', 'blue')[(k+r) % 3]) for k in range(7)]
    prof = [(y0, .32), (y1, .32), (y1, h), (ym, t), (y0, h)]
    mesh([(x0, y0, .32), (x1, y0, .32), (x1, y0, h), (x0, y0, h), (x0, ym, t), (x1, ym, t), (x1, y1, .32), (x1, y1, h), (x0, y1, h)], [(0, 1, 2, 3), (3, 2, 5, 4), (1, 6, 7, 5, 2)], 'glass')
    for k in range(7):
        x = x0+k*(x1-x0)/6
        for a, b in zip(prof[1:], prof[2:]+prof[:1]): rod((x, *a), (x, *b), .045, 'white')
    for y, z in ((y0, h), (y1, h), (ym, t), (y0, .34)): rod((x0, y, z), (x1, y, z), .055, 'white')
    rod((x1, ym, .32), (x1, ym, t), .045, 'white')
    for i, (x, s, n) in enumerate(((-2.4, 1.0, 3), (.1, 1.45, 2), (2.5, 2.1, 1))): box(x, -2, .02, 1.9, 1.5, .34, 'white', .03); box(x, -2, .3, 1.7, 1.3, .08, 'deep'); [sapling(x+(k-(n-1)/2)*.58, -2, .36, s, ('leaf2', 'blue', 'leaf')[(i+k) % 3]) for k in range(n)]
    people((-1.15, -3.3, 'sun', 1.3), (1.3, -3.3, 'navy', 1.3))

def stopwatch():  # up to 6 months: half a turn of the dial
    tile(8, 8); y, c, r = .6, 3.35, 2.55; box(0, y+.1, .02, 3.8, 2, .35, 'white', .06); box(0, y+.1, .37, 2.6, 1.4, .5, 'blue', .05); d = lambda rr, a, b, m: extrude(circ(0, c, rr, 72), m, 'y', y-a, y+b, smooth=True)
    d(r, .5, .5, 'blue'); d(r-.24, .56, 0, 'white')
    extrude([(0, c)]+circ(0, c, r-.62, 36, -90, 90), 'sun', 'y', y-.6, y-.5)
    for k in range(12): a = math.pi*k/6; L = .34 if k % 3 == 0 else .2; p, q = r-.34, r-.34-L; rod((p*math.cos(a), y-.6, c+p*math.sin(a)), (q*math.cos(a), y-.6, c+q*math.sin(a)), .06 if k % 3 == 0 else .061, 'navy')
    rod((0, y-.72, c-.3), (0, y-.72, c+1.75), .075, 'navy'); rod((0, y-.72, c), (0, y-.72, c-1.45), .075, 'blue'); extrude(circ(0, c, .24, 28), 'navy', 'y', y-.82, y-.5, smooth=True)
    cyl(0, y, c+r-.05, .3, .4, 'white', 24); cyl(0, y, c+r+.33, .5, .42, 'blue', 28); a = math.radians(48); rod(((r-.05)*math.cos(a), y, c+(r-.05)*math.sin(a)), ((r+.45)*math.cos(a), y, c+(r+.45)*math.sin(a)), .2, 'sun', 16)
    people((-2.7, -2, 'navy', 1.6), (-2, -2.3, 'sun', 1.6), (2.6, -1.7, 'mid', 1.6)); tree(3.3, 3.2, 0, 1); tree(-3.3, 2.9, 0, .9); bench(1.9, -3, .02)

def calendar():  # 1 to 3 years: a calendar with three years marked
    tile(8, 8); y = .7; box(0, y, .02, 5.6, 2.2, .3, 'blue', .05); extrude([(y-.85, .32), (y+.85, .32), (y+.1, 5.2), (y-.1, 5.2)], 'deep', 'x', -2.55, 2.55, .03)
    sl = lambda z: y-.85+(z-.32)*.75/4.88  # front face leans back
    def plate(x, z0, z1, w, m, t): v = [(x-w/2, sl(z0)-t, z0), (x+w/2, sl(z0)-t, z0), (x+w/2, sl(z1)-t, z1), (x-w/2, sl(z1)-t, z1)]; v += [(a, b+.05, c) for a, b, c in v]; mesh(v, [(0, 1, 2, 3), (1, 5, 6, 2), (3, 2, 6, 7), (4, 0, 3, 7), (0, 4, 5, 1)], m)
    plate(0, .5, 5.0, 4.8, 'soft', .06); plate(0, .62, 5.0, 4.7, 'white', .13); plate(0, 4.05, 5.0, 4.7, 'blue', .16)
    for i in range(3):
        x = -1.5+i*1.5; plate(x, 2.45, 3.75, 1.3, ('sun', 'mid', 'mid')[i], .19); o = text(str(i+1), (x, sl(3.1)-.25, 3.1), .95, 'white', depth=.015); o.rotation_euler.x = math.pi/2-math.atan(.75/4.88)
    for r in range(3): [plate(-1.93+k*.643, .85+r*.52, 1.2+r*.52, .5, 'soft' if (k+r) % 4 else 'sky', .17) for k in range(7)]
    for k in range(9): ring(-2.1+k*.525, y-.02, 5.2, .27, .05, 'navy', (0, math.pi/2, 0))
    for k, (x, yy, n) in enumerate(((2.9, -2.4, 4), (2, -2.9, 2))): [cyl(x, yy, .02+j*.2, .48, .17, 'sun' if j % 2 == 0 else 'white', 32) for j in range(n)]
    rod((-3, -2.9, .2), (-.7, -2.3, .2), .13, 'blue', 14); rod((-3.25, -2.97, .2), (-3, -2.9, .2), .07, 'sun', 10); tree(3.4, 3.2, 0, 1); people((.6, -2.5, 'navy', 1.5),)

def treasury():  # gilts and long bonds: a government building
    tile(8, 8); [box(0, .6, .02+k*.2, 7-k*.45, 5.6-k*.45, .2, 'white', .02) for k in range(3)]; z = .62; box(0, 1, z, 5, 3.6, 2.7, 'pale', .02); [box(2.52, 0+k*1, z+.7, .08, .55, 1.4, 'mid') for k in range(3)]; box(0, -.82, z, .9, .1, 1.75, 'blue'); [box(a, -.82, z+.7, .5, .08, 1.1, 'mid') for a in (-1.75, 1.75)]
    for k in range(6): x = -2.35+k*.94; cyl(x, -1.45, z, .27, .14, 'white', 24); cyl(x, -1.45, z+.12, .2, 2.4, 'white', 24, .17); box(x, -1.45, z+2.5, .5, .5, .2, 'white')
    z += 2.7; box(0, .7, z, 5.7, 5, .45, 'white', .02); box(0, .7, z+.12, 5.76, 5.06, .12, 'blue'); extrude([(-2.85, z+.45), (2.85, z+.45), (0, z+1.75)], 'white', 'y', -1.8, 1.2, .02); extrude([(-2.1, z+.58), (2.1, z+.58), (0, z+1.5)], 'soft', 'y', -1.84, -1.7); extrude(circ(0, z+.95, .27, 28), 'sun', 'y', -1.92, -1.7, smooth=True)
    y = 1.6; cyl(0, y, z+.45, 1.5, 1.35, 'white', 48); [cyl(1.52*math.cos(math.radians(a)), y+1.52*math.sin(math.radians(a)), z+.6, .09, 1.1, 'mid', 12) for a in range(-130, 60, 20)]; cyl(0, y, z+1.8, 1.65, .16, 'blue', 48)
    v, f, n = [], [], 48
    for j in range(11): e = math.pi/2*j/10; v += [(1.5*math.cos(e)*math.cos(2*math.pi*i/n), y+1.5*math.cos(e)*math.sin(2*math.pi*i/n), z+1.96+1.45*math.sin(e)) for i in range(n)]
    for j in range(10): f += [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for i in range(n)]
    mesh(v, f, 'blue', smooth=True); cyl(0, y, z+3.35, .2, .4, 'white', 20); flag(0, y, z+3.7, 1.6); people((-1, -3.3, 'navy', 1.2), (-.5, -3.4, 'sun', 1.2)); tree(3.4, -3.2, 0, .8); tree(-3.4, -3.2, 0, .8); tree(3.4, 3.4, 0, .9)

STRATS = {'large-cap': large_cap, 'galaxy': galaxy, 'midcap-small-cap': mid_small, 'emerging-businesses': emerging, 'wealth-builder': builder, 'c3b': shop, 'fof-core-equity': ship, 'fof-dynamic-equity': turbines, 'fof-high-growth-equity': nursery, 'fof-short-term-debt': stopwatch, 'fof-medium-term-debt': calendar, 'fof-long-term-debt': treasury}
