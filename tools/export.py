# Exportiert die Kopf-Hals-Strukturen als GLB. Aufruf: blender -b kh.blend -P export.py -- <Arbeitsordner>
import bpy, bmesh, json, sys, re, time, math
from mathutils import Vector, Matrix
S = sys.argv[-1]; t0 = time.time()
LISTE = json.load(open(S + '/liste.json', encoding='utf8'))
ZMIN, XMAX = 1.352, 0.158
KAPPE = {'knochen': 15000, 'gelenke': 1800, 'muskeln': 2800, 'arterien': 3000, 'venen': 2800, 'lymphe': 1500, 'nerven': 4000, 'druesen': 3500, 'organe': 4000, 'gehirn': 6000}
EIGEN = {'telencephalon': 34000, 'a-cerebri-media': 8000, 'cerebellum': 9000, 'os-ethmoidale': 10000, 'dentes-superiores': 7000, 'dentes-inferiores': 7000, 'plexus-brachialis': 4500, 'm-occipitofrontalis': 6000}
for o in bpy.data.objects:
    for m in o.modifiers:
        if m.type == 'SUBSURF': m.levels = m.render_levels = min(2, max(1, m.render_levels))
    if o.type == 'CURVE':
        o.data.resolution_u = 5; o.data.render_resolution_u = 0; o.data.bevel_resolution = 1
dg = bpy.context.evaluated_depsgraph_get()
alle = {o.name: o for o in bpy.data.objects}
fehlt, teile = [], {}

def seite(n):
    if n.startswith('Left '): return 'l'
    if n.startswith('Right '): return 'r'
    return 'l' if n.endswith('.l') else 'r' if n.endswith('.r') else 'm'

def dazu(schl, mesh, mat):
    bm = teile.setdefault(schl, bmesh.new())
    me = mesh.copy(); me.transform(mat)
    if mat.determinant() < 0: me.flip_normals()
    bm.from_mesh(me); bpy.data.meshes.remove(me)

for s in LISTE:
    for n in s['o']:
        treffer = [x for x in (n, n + '.l', n + '.r') if x in alle]
        if not treffer: fehlt.append(s['id'] + ': ' + n)
        # Gibt es ein Objekt nur auf einer Seite, wird es gespiegelt.
        paar = [x for x in treffer if x.endswith(('.l', '.r'))]
        if len(paar) == 1:
            e = alle[paar[0]].evaluated_get(dg); dazu((s['id'], 'r' if paar[0].endswith('.l') else 'l', s['sys']), e.to_mesh(), Matrix.Diagonal((-1, 1, 1, 1)) @ e.matrix_world); e.to_mesh_clear(); fehlt.append(s['id'] + ': gespiegelt ' + paar[0])
        for x in treffer:
            e = alle[x].evaluated_get(dg); me = e.to_mesh()
            sd = seite(x)
            if len(me.polygons):
                # Einige Objekte sind im Ausgangsmodell seitenverkehrt benannt. Es gilt die tatsächliche Lage (x > 0: links).
                xs = [(e.matrix_world @ v.co).x for v in me.vertices]
                if sd == 'l' and max(xs) < 0 or sd == 'r' and min(xs) > 0: sd = 'r' if sd == 'l' else 'l'; fehlt.append(s['id'] + ': Seite getauscht ' + x)
                dazu((s['id'], sd, s['sys']), me, e.matrix_world)
            else: fehlt.append(s['id'] + ': ohne Flächen ' + x)
            e.to_mesh_clear()
    k = s['kurve']
    if not k: continue
    for sd, vz in (('l', 1), ('r', -1)):
        if vz < 0 and (k.get('nurLinks') or k.get('mitte')): continue
        if k.get('mitte'): sd = 'm'
        fl = k.get('flach', 1)  # Abflachung von vorn nach hinten
        if 'kugel' in k:
            bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=1)
            me = bpy.data.meshes.new('k'); bm.to_mesh(me); bm.free()
            c = Vector(k['kugel']) / 1000; r = k['r']
            dazu((s['id'], sd, s['sys']), me, Matrix.Translation((c.x * vz, c.y, c.z)) @ Matrix.Diagonal((r[0] / 1000, r[1] / 1000, r[2] / 1000, 1)))
            continue
        bahnen = k['rechts'] if (vz < 0 and 'rechts' in k) else [[(p[0] * vz, p[1], p[2]) for p in b] for b in k['teile']]
        cu = bpy.data.curves.new('k', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = k['r'] / 1000; cu.bevel_resolution = 2; cu.resolution_u = 8; cu.use_fill_caps = True
        for b in bahnen:
            sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(b) - 1)
            for i, p in enumerate(b):
                bp = sp.bezier_points[i]; bp.co = Vector((p[0], p[1] / fl, p[2])) / 1000; bp.handle_left_type = bp.handle_right_type = 'AUTO'
                bp.radius = 1 if i < len(b) - 1 or k.get('mitte') else 0.6
        o = bpy.data.objects.new('k', cu); bpy.context.scene.collection.objects.link(o)
        bpy.context.view_layer.update(); d2 = bpy.context.evaluated_depsgraph_get()
        e = o.evaluated_get(d2); dazu((s['id'], sd, s['sys']), e.to_mesh(), Matrix.Diagonal((1, fl, 1, 1))); e.to_mesh_clear(); bpy.data.objects.remove(o)

print('N gesammelt', len(teile), round(time.time() - t0, 1), flush=True)
aus = bpy.data.collections.new('AUS'); bpy.context.scene.collection.children.link(aus)
summe, bericht, neu = 0, [], []
for (i, sd, sy), bm in teile.items():
    if min(v.co.z for v in bm.verts) < ZMIN and i not in ('manubrium-sterni',):
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, ZMIN), plane_no=(0, 0, -1), clear_outer=True)
    for vz in (1, -1):
        if any(v.co.x * vz > XMAX for v in bm.verts):
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(XMAX * vz, 0, 0), plane_no=(vz, 0, 0), clear_outer=True)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00001)
    if not bm.faces: fehlt.append(i + ' ' + sd + ': nach Zuschnitt leer'); bm.free(); continue
    me = bpy.data.meshes.new(i + '__' + sd); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(i + '__' + sd, me); aus.objects.link(o)
    me.calc_loop_triangles(); n = len(me.loop_triangles)
    kap = EIGEN.get(i, KAPPE[sy]) / (1 if sd == 'm' or i in EIGEN else 1.25)
    if n > kap:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = kap / n
    bericht.append((i, sd, n)); neu.append(o)
bpy.context.view_layer.update(); d2 = bpy.context.evaluated_depsgraph_get()
for o in neu:
    me = bpy.data.meshes.new_from_object(o.evaluated_get(d2)); o.modifiers.clear(); o.data = me; me.materials.clear()
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(52))
    for u in list(me.uv_layers): me.uv_layers.remove(u)
    for a in list(me.color_attributes): me.color_attributes.remove(a)
    me.calc_loop_triangles(); summe += len(me.loop_triangles)
print('N reduziert', len(neu), 'Dreiecke', summe, round(time.time() - t0, 1), flush=True)
bpy.ops.object.select_all(action='DESELECT')
for o in neu: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=S + '/kh-roh.glb', export_format='GLB', use_selection=True, export_materials='NONE', export_texcoords=False, export_animations=False, export_yup=True, export_apply=False, export_attributes=False, export_skins=False, export_morph=False)
json.dump({'fehlt': fehlt, 'netze': bericht}, open(S + '/bericht.json', 'w', encoding='utf8'), ensure_ascii=False)
print('DONE', round(time.time() - t0, 1), 'fehlt', len(fehlt))
