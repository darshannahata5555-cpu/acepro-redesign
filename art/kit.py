# Modelling kit for the AcePro illustrations (Blender 4.5). Units are roughly metres / 2.
import bpy, math, random
from mathutils import Vector
R = random.Random(7)
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)
PAL = dict(white='#fbfcff', pale='#e3eafb', soft='#c6d4f6', lawn='#d3dffa', sky='#9db5ee', mid='#5b7bd6', blue='#2446a8', deep='#16307c', navy='#0e1c4a', grey='#a4a8b3', stone='#d5d9e4', sun='#f5b53d', road='#dfe5f3', water='#bccdf3', leaf='#8fabea', leaf2='#6f90e0', skin='#c98d63', lit='#ffe2a3', leaf3='#9db5ee', pool='#9db5ee', cloth='#5b7bd6', sign='#fbfcff')
_m = {}
NIGHT = {}
def mat(n):
    if n in _m: return _m[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']
    if n in NIGHT.get('swap', {}): n2 = NIGHT['swap'][n]
    else: n2 = n
    if n2 == 'glass':
        t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); mx = t.nodes.new('ShaderNodeMixShader'); tr = t.nodes.new('ShaderNodeBsdfTransparent'); d = t.nodes.new('ShaderNodeBsdfDiffuse')
        tr.inputs[0].default_value = lin('#f6f8ff'); d.inputs[0].default_value = lin('#c6d5fb'); mx.inputs[0].default_value = .13
        t.links.new(tr.outputs[0], mx.inputs[1]); t.links.new(d.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs[0])
    else:
        b.inputs['Base Color'].default_value = lin(PAL.get(n2, n2)); b.inputs['Roughness'].default_value = .75; b.inputs['Specular IOR Level'].default_value = .2
        if n2 == 'lit': b.inputs['Base Color'].default_value = lin('#ffe2a3'); b.inputs['Emission Color'].default_value = lin('#ffd98a'); b.inputs['Emission Strength'].default_value = 1.1
    _m[n] = m; return m
COL = [None]
def group(name):
    c = bpy.data.collections.new(name); bpy.context.scene.collection.children.link(c); COL[0] = c; return c
def mesh(verts, faces, m, bevel=0, smooth=False, name='o'):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in verts], [], faces); me.update(); me.validate()
    o = bpy.data.objects.new(name, me); COL[0].objects.link(o); me.materials.append(mat(m))
    if smooth:
        for p in me.polygons: p.use_smooth = True
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2; b.limit_method = 'ANGLE'
    return o
def box(x, y, z, w, d, h, m, bevel=0):  # x, y = centre, z = bottom
    a, b = w / 2, d / 2
    v = [(x-a, y-b, z), (x+a, y-b, z), (x+a, y+b, z), (x-a, y+b, z)]; v += [(p[0], p[1], z+h) for p in v]
    return mesh(v, [(3,2,1,0), (4,5,6,7), (0,1,5,4), (1,2,6,5), (2,3,7,6), (3,0,4,7)], m, bevel)
def extrude(poly, m, axis='z', a=0, b=1, bevel=0, smooth=False):
    """Extrude a 2D polygon. axis z: poly is (x,y); axis y: poly is (x,z); axis x: poly is (y,z)."""
    f = {'z': lambda p, t: (p[0], p[1], t), 'y': lambda p, t: (p[0], t, p[1]), 'x': lambda p, t: (t, p[0], p[1])}[axis]
    n = len(poly); v = [f(p, a) for p in poly] + [f(p, b) for p in poly]
    fs = [tuple(range(n)), tuple(range(2*n-1, n-1, -1))] + [(i, i+n, (i+1) % n + n, (i+1) % n) for i in range(n)]
    o = mesh(v, fs, m, bevel); me = o.data
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = abs(p.normal.dot(Vector({'z': (0,0,1), 'y': (0,1,0), 'x': (1,0,0)}[axis]))) < .5
    return o
def circ(cx, cy, r, n=48, a0=0, a1=360): 
    k = n if a1 - a0 == 360 else n + 1
    return [(cx + r*math.cos(math.radians(a0 + (a1-a0)*i/n)), cy + r*math.sin(math.radians(a0 + (a1-a0)*i/n))) for i in range(k)]
def rrect(x, y, w, d, r, n=8):
    p = []
    for cx, cy, a in ((x+w/2-r, y+d/2-r, 0), (x-w/2+r, y+d/2-r, 90), (x-w/2+r, y-d/2+r, 180), (x+w/2-r, y-d/2+r, 270)): p += circ(cx, cy, r, n, a, a+90)
    return p
def cyl(x, y, z, r, h, m, n=40, r2=None):
    if r2 is None: return extrude(circ(x, y, r, n), m, 'z', z, z+h, smooth=True)
    v = [(x+r*math.cos(t), y+r*math.sin(t), z) for t in [2*math.pi*i/n for i in range(n)]] + [(x+r2*math.cos(t), y+r2*math.sin(t), z+h) for t in [2*math.pi*i/n for i in range(n)]]
    return mesh(v, [tuple(range(n-1, -1, -1)), tuple(range(n, 2*n))] + [(i, (i+1) % n, (i+1) % n + n, i+n) for i in range(n)], m, smooth=True)
def ball(x, y, z, r, m, sz=1, sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=(x, y, z)); o = bpy.context.object
    for c in list(o.users_collection): c.objects.unlink(o)
    COL[0].objects.link(o); o.scale.z = sz; o.data.materials.append(mat(m))
    for p in o.data.polygons: p.use_smooth = True
    return o
THIN = []
def rod(p, q, r, m, n=8):
    p, q = Vector(p), Vector(q); d = q - p; u = d.to_track_quat('Z', 'Y'); v = []
    for e in (p, q): v += [tuple(e + u @ Vector((r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n), 0))) for i in range(n)]
    o = mesh(v, [tuple(range(n-1, -1, -1)), tuple(range(n, 2*n))] + [(i, (i+1) % n, (i+1) % n + n, i+n) for i in range(n)], m, smooth=True)
    if r < .06: THIN.append(o)
    return o
def text(s, loc, size, m, face='-y', depth=.03, align='CENTER', font='/System/Library/Fonts/Supplemental/Arial Bold.ttf'):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.extrude = depth; c.align_x = align; c.align_y = 'CENTER'; c.font = bpy.data.fonts.load(font, check_existing=True)
    o = bpy.data.objects.new('t', c); COL[0].objects.link(o); o.location = loc; c.materials.append(mat(m))
    o.rotation_euler = {'-y': (math.pi/2, 0, 0), '+x': (math.pi/2, 0, math.pi/2), 'z': (0, 0, 0)}[face]; return o

# ---- surfaces ----
def win(x, y, z, w, d, h, cols, floors, m='sky', face='both', gap=.32, sill=True, colsd=None, inset=.05, zpad=.35):
    """Window grid on the two visible faces of a box."""
    fh = h / floors
    if face in ('both', '-y'):
        cw = w / cols
        for i in range(cols):
            for f in range(floors): box(x - w/2 + cw*(i+.5), y - d/2, z + fh*f + zpad/2, cw - gap, inset*2, fh - zpad, m)
    if face in ('both', '+x'):
        k = colsd or max(1, round(cols * d / w)); cw = d / k
        for i in range(k):
            for f in range(floors): box(x + w/2, y - d/2 + cw*(i+.5), z + fh*f + zpad/2, inset*2, cw - gap, fh - zpad, m)
def parapet(x, y, z, w, d, m='white', t=.16, h=.28):
    for a, b, c, e in ((0, -d/2+t/2, w, t), (0, d/2-t/2, w, t), (-w/2+t/2, 0, t, d-2*t), (w/2-t/2, 0, t, d-2*t)): box(x+a, y+b, z, c, e, h, m)
def ac(x, y, z, m='stone'): box(x, y, z, .7, .5, .4, m); cyl(x, y, z+.4, .17, .05, 'grey', 16)

# ---- props ----
def tree(x, y, z=0, s=1, m=None):
    m = m or R.choice(['leaf', 'leaf2', 'leaf3']); cyl(x, y, z, .07*s, .7*s, 'navy', 8); ball(x, y, z + 1.25*s, .62*s, m, 1.35)
def palm(x, y, z=0, s=1):
    h = 2.5*s; pts = [(x + .28*s*(t/5)**2, y, z + h*t/5) for t in range(6)]
    for a, b in zip(pts, pts[1:]): rod(a, b, .06*s, 'grey')
    tx, ty, tz = pts[-1]
    for k in range(8):
        a = k * math.pi/4 + .2; L = 1.05*s; dx, dy = math.cos(a), math.sin(a); nx, ny = -dy*.17*s, dx*.17*s; pr = []
        for t in range(5): u = t/4; w = (1-u)*.9+.08; pr.append(((tx+dx*L*u, ty+dy*L*u, tz + .28*s*math.sin(u*2.2) - .62*s*u*u), w))
        v = []; [v.extend([(p[0]+nx*w, p[1]+ny*w, p[2]), (p[0]-nx*w, p[1]-ny*w, p[2])]) for p, w in pr]
        mesh(v, [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(4)], 'leaf2' if k % 2 else 'leaf')
def lamp(x, y, z=0, dx=.5, dy=0): rod((x, y, z), (x, y, z+2.1), .035, 'navy'); rod((x, y, z+2.1), (x+dx, y+dy, z+2.16), .03, 'navy'); box(x+dx, y+dy, z+2.1, .3 if dx else .12, .12 if dx else .3, .06, 'white')
def person(x, y, z=0, m='blue', s=1): cyl(x, y, z, .11*s, .5*s, 'cloth' if m == 'mid' else m, 12, .07*s); ball(x, y, z+.6*s, .1*s, 'skin', 1, 2)
def wheel(x, y, z, r, along='y', w=.12): extrude([(p[0], p[1]) for p in circ(x if along == 'y' else y, z, r, 20)], 'navy', 'y' if along == 'y' else 'x', (y if along == 'y' else x) - w/2, (y if along == 'y' else x) + w/2, smooth=True)
def car(x, y, z=0, axis='x', body='white', top='soft', s=1, rev=1):
    L, W = 1.7*s, .8*s; f = (lambda a, b: (x+a, y+b)) if axis == 'x' else (lambda a, b: (x+b, y+a)); bx = lambda a, b, zz, l, w, h, m, bv=.05: box(*f(a, b), z+zz, *((l, w) if axis == 'x' else (w, l)), h, m, bv)
    bx(0, 0, .16*s, L, W, .3*s, body, .09*s); bx(-.08*s*rev, 0, .46*s, .95*s, W*.88, .27*s, 'navy', .06*s); bx(-.08*s*rev, 0, .7*s, .86*s, W*.84, .07*s, top, .03*s)
    for a in (-.5*s, .5*s):
        for b in (-W/2, W/2): px, py = f(a, b); wheel(px, py, z+.17*s, .17*s, 'y' if axis == 'x' else 'x')
def bus(x, y, z=0, axis='x', body='blue'):
    f = (lambda a, b: (x+a, y+b)) if axis == 'x' else (lambda a, b: (x+b, y+a)); bx = lambda a, b, zz, l, w, h, m, bv=0: box(*f(a, b), z+zz, *((l, w) if axis == 'x' else (w, l)), h, m, bv)
    bx(0, 0, .18, 2.7, .95, 1.75, body, .08); bx(0, 0, .62, 2.55, .99, .38, 'pale'); bx(0, 0, 1.3, 2.55, .99, .38, 'pale'); bx(0, 0, 1.08, 2.74, .97, .1, 'white'); bx(0, 0, 1.93, 2.5, .8, .06, 'white')
    for k in range(5): bx(-1.05+k*.52, 0, .6, .06, 1.01, 1.1, body)
    for a in (-.85, .85):
        for b in (-.475, .475): px, py = f(a, b); wheel(px, py, z+.2, .2, 'y' if axis == 'x' else 'x')
def rickshaw(x, y, z=0, axis='x', rev=1):
    f = (lambda a, b: (x+a*rev, y+b)) if axis == 'x' else (lambda a, b: (x+b, y+a*rev)); bx = lambda a, b, zz, l, w, h, m, bv=.04: box(*f(a, b), z+zz, *((l, w) if axis == 'x' else (w, l)), h, m, bv)
    bx(-.1, 0, .16, .95, .66, .34, 'navy', .06); bx(.42, 0, .2, .26, .4, .3, 'navy', .06); bx(-.12, 0, .86, 1.0, .7, .1, 'sun', .05); bx(-.56, 0, .5, .07, .66, .36, 'sun')
    for a, b in ((.36, -.3), (.36, .3)): p = f(a, b); rod((*p, z+.45), (*p, z+.88), .025, 'navy')
    for a, b in ((.45, 0), (-.35, -.33), (-.35, .33)): p = f(a, b); wheel(p[0], p[1], z+.15, .15, 'y' if axis == 'x' else 'x', .08)
def boat(x, y, z=0, s=1):
    extrude([(x-1*s, y-.35*s), (x+.7*s, y-.35*s), (x+1.35*s, y), (x+.7*s, y+.35*s), (x-1*s, y+.35*s)], 'white', 'z', z, z+.32*s, .04); box(x-.3*s, y, z+.32*s, .8*s, .42*s, .3*s, 'blue', .04); box(x-.3*s, y, z+.62*s, .95*s, .52*s, .06*s, 'white')

# ---- rendering ----
def setup(w, h, scale, target=(0, 0, 0), samples=48, lines=True, shift=(0, 0), thick=1.3):
    s = bpy.context.scene; s.render.engine = 'CYCLES'
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type == 'METAL'
    s.cycles.device = 'GPU'; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'; s.cycles.max_bounces = 5; s.cycles.transparent_max_bounces = 16
    s.render.resolution_x, s.render.resolution_y = w, h; s.render.resolution_percentage = 100; s.render.film_transparent = True
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = scale; c.shift_x, c.shift_y = shift; c.clip_end = 500; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o
    o.rotation_euler = (math.radians(54.7356), 0, math.radians(45)); o.location = Vector(target) + Vector((1, -1, 1)) * 60
    L = bpy.data.lights.new('sun', 'SUN'); L.energy = 2.5; L.angle = math.radians(5); L.color = (1, .97, .92); lo = bpy.data.objects.new('sun', L); s.collection.objects.link(lo); lo.rotation_euler = Vector((.62, .95, -1.35)).to_track_quat('-Z', 'Y').to_euler()
    wd = bpy.data.worlds.new('w'); s.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = lin('#dfe8ff'); wd.node_tree.nodes['Background'].inputs[1].default_value = .62
    if lines:
        s.render.use_freestyle = True; s.render.line_thickness_mode = 'ABSOLUTE'; s.render.line_thickness = 1; fs = bpy.context.view_layer.freestyle_settings; fs.crease_angle = math.radians(150)
        ls = fs.linesets[0] if fs.linesets else fs.linesets.new('l'); ls.select_silhouette = True; ls.select_border = True; ls.select_crease = True; st = ls.linestyle or bpy.data.linestyles.new('l'); ls.linestyle = st; st.thickness = thick; st.color = lin('#1b2f73')[:3]; st.alpha = .8
        nc = bpy.data.collections.new('nolines'); [nc.objects.link(o) for o in THIN]; ls.select_by_collection = True; ls.collection = nc; ls.collection_negation = 'EXCLUSIVE'
    return s
def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear(); COL[0] = bpy.context.scene.collection; bpy.ops.preferences.addon_enable(module='cycles') if 'cycles' not in bpy.context.preferences.addons else None
def crop(src, out, sizes=(1,), q=86, pad=2, whole=False, trim=True):
    # trim to the drawn area, save WebP at the given scales, return position as fractions of the frame
    import numpy as np
    im = bpy.data.images.load(src); w, h = im.size; a = np.empty(w*h*4, dtype=np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)
    if not whole:  # caught shadows arrive black and heavy: tint them to the palette
        dark = (a[..., :3].max(2) < .12) & (a[..., 3] > 0); a[dark, 3] *= .34; a[dark, :3] = (.13, .22, .55)
    al = a[..., 3]; mid = ((al > .04) & (al < .6)).astype(np.float32)  # smooth the sampling grain in glass
    def box5(m):
        for ax in (0, 1): m = sum(np.roll(m, k, ax) for k in range(-3, 4))
        return m
    n5 = box5(mid); inside = (mid > 0) & (n5 > 38); al[inside] = (box5(al*mid) / np.maximum(n5, 1))[inside]
    ys, xs = np.where(a[..., 3] > .012); x0, x1, y0, y1 = max(0, xs.min()-pad), min(w, xs.max()+pad+1), max(0, ys.min()-pad), min(h, ys.max()+pad+1)
    if not trim: x0, x1, y0, y1 = 0, w, 0, h
    c = a[y0:y1, x0:x1].copy(); H, W = c.shape[:2]
    for k in sizes:
        n = bpy.data.images.new('c', W, H, alpha=True); n.alpha_mode = 'STRAIGHT'; n.pixels.foreach_set(c.ravel()); n.update()
        if k != 1: n.scale(max(1, round(W*k)), max(1, round(H*k)))
        n.file_format = 'WEBP'; n.filepath_raw = out + ('' if k == 1 else f'-{int(k*100)}') + '.webp'; n.save(quality=q); bpy.data.images.remove(n)
    return dict(x=round(x0/w, 5), y=round((h-y1)/h, 5), w=round(W/w, 5), h=round(H/h, 5), pw=W, ph=H)
def shoot(path, fmt='PNG', q=88):
    s = bpy.context.scene; i = s.render.image_settings; i.file_format = fmt; i.color_mode = 'RGBA'; i.quality = q; s.render.filepath = path; bpy.ops.render.render(write_still=True)
