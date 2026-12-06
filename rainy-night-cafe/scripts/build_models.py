import os
import math
import bpy
import bmesh
from mathutils import Vector

OUT_DIR = os.path.abspath("assets/models")
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, roughness=0.55, metallic=0.0, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def add_box(name, size, location, mat, parent=None, bevel=0.0):
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=bm.edges, offset=bevel, segments=2, affect='EDGES')
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_cyl(name, radius, depth, segments, location, mat, parent=None, rotation=(0, 0, 0)):
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segments,
        radius1=radius, radius2=radius, depth=depth
    )
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = rotation
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_cone(name, r1, r2, depth, segments, location, mat, parent=None, rotation=(0, 0, 0)):
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segments,
        radius1=r1, radius2=r2, depth=depth
    )
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = rotation
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def add_sphere(name, radius, location, mat, parent=None, scale=(1, 1, 1), segments=14, rings=10):
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings, radius=radius)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.data.materials.append(mat)
    if parent:
        obj.parent = parent
    return obj


def make_empty(name, location=(0, 0, 0), parent=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    if parent:
        obj.parent = parent
    return obj


def auto_uv_and_export(filename):
    bpy.ops.object.select_all(action='DESELECT')
    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    for o in meshes:
        bpy.context.view_layer.objects.active = o
        o.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT')
        bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=66.0, island_margin=0.02)
        bpy.ops.object.mode_set(mode='OBJECT')
        o.select_set(False)
    filepath = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_lights=False,
        export_cameras=False,
        export_apply=False
    )
    print(f"Exported {filepath}")


def build_player():
    clear_scene()
    root = make_empty("PlayerRoot")

    skin = make_mat("SkinMat", (0.94, 0.76, 0.62), roughness=0.6)
    shirt = make_mat("ShirtMat", (0.96, 0.95, 0.91), roughness=0.65)
    apron = make_mat("ApronMat", (0.76, 0.16, 0.16), roughness=0.7)
    pants = make_mat("PantsMat", (0.14, 0.18, 0.26), roughness=0.75)
    shoe = make_mat("ShoeMat", (0.09, 0.08, 0.08), roughness=0.45)
    hair = make_mat("HairMat", (0.09, 0.08, 0.10), roughness=0.7)
    eye = make_mat("EyeMat", (0.06, 0.06, 0.08), roughness=0.25)
    bowtie = make_mat("BowtieMat", (0.85, 0.22, 0.18), roughness=0.5)
    chrome = make_mat("ChromeMat", (0.84, 0.86, 0.89), roughness=0.22, metallic=0.88)

    # Torso & apron (Blender Z is up, exported to Three Y-up!)
    # Wait: in Blender Z is up, glTF exporter converts +Z up -> +Y up, +Y forward -> -Z forward or similar.
    # Specifically, Blender (x, y, z) -> Three.js (x, z, -y).
    # So facing -Y in Blender faces +Z in Three.js! Let's build facing -Y in Blender so front is +Z in Three.js.
    torso = make_empty("Torso", (0, 0, 0.92), root)
    add_box("ShirtBody", (0.44, 0.28, 0.48), (0, 0, 0.0), shirt, torso, bevel=0.04)
    add_box("Waist", (0.42, 0.26, 0.14), (0, 0, -0.24), pants, torso, bevel=0.02)
    add_box("ApronFront", (0.38, 0.04, 0.44), (0, -0.145, -0.14), apron, torso, bevel=0.015)
    add_box("ApronStrapL", (0.05, 0.03, 0.22), (0.11, -0.14, 0.14), apron, torso, bevel=0.008)
    add_box("ApronStrapR", (0.05, 0.03, 0.22), (-0.11, -0.14, 0.14), apron, torso, bevel=0.008)
    add_box("Bowtie", (0.14, 0.04, 0.06), (0, -0.155, 0.22), bowtie, torso, bevel=0.01)

    # Head pivot at neck
    head = make_empty("Head", (0, 0, 1.22), root)
    add_sphere("HeadSphere", 0.21, (0, 0, 0.18), skin, head, scale=(1.0, 0.95, 1.05))
    add_sphere("HairCap", 0.22, (0, 0.03, 0.23), hair, head, scale=(1.03, 1.02, 0.85))
    add_box("HairBangs", (0.34, 0.10, 0.09), (0, -0.16, 0.30), hair, head, bevel=0.025)
    add_sphere("EyeL", 0.024, (0.075, -0.19, 0.19), eye, head)
    add_sphere("EyeR", 0.024, (-0.075, -0.19, 0.19), eye, head)

    # Arms pivoted at shoulders
    arm_l = make_empty("ArmL", (0.28, 0, 1.12), root)
    add_box("SleeveL", (0.13, 0.14, 0.16), (0.02, 0, -0.06), shirt, arm_l, bevel=0.025)
    add_box("ForearmL", (0.10, 0.10, 0.28), (0.02, 0, -0.25), skin, arm_l, bevel=0.025)

    arm_r = make_empty("ArmR", (-0.28, 0, 1.12), root)
    add_box("SleeveR", (0.13, 0.14, 0.16), (-0.02, 0, -0.06), shirt, arm_r, bevel=0.025)
    add_box("ForearmR", (0.10, 0.10, 0.28), (-0.02, 0, -0.25), skin, arm_r, bevel=0.025)

    # Legs pivoted at hips (z=0.62)
    leg_l = make_empty("LegL", (0.11, 0, 0.62), root)
    add_box("TrouserL", (0.15, 0.16, 0.50), (0, 0, -0.26), pants, leg_l, bevel=0.025)
    add_box("ShoeL", (0.15, 0.24, 0.10), (0, -0.04, -0.56), shoe, leg_l, bevel=0.025)

    leg_r = make_empty("LegR", (-0.11, 0, 0.62), root)
    add_box("TrouserR", (0.15, 0.16, 0.50), (0, 0, -0.26), pants, leg_r, bevel=0.025)
    add_box("ShoeR", (0.15, 0.24, 0.10), (0, -0.04, -0.56), shoe, leg_r, bevel=0.025)

    # Serving Tray pivot in front of waiter (-Y in Blender = +Z in Three.js)
    tray = make_empty("TrayPivot", (0, -0.36, 0.90), root)
    add_cyl("ServingTray", 0.22, 0.025, 20, (0, 0, 0), chrome, tray)

    auto_uv_and_export("player.glb")


def build_customer():
    clear_scene()
    root = make_empty("CustomerRoot")

    skin = make_mat("SkinMat", (0.93, 0.77, 0.64), roughness=0.6)
    shirt = make_mat("ShirtMat", (0.26, 0.54, 0.74), roughness=0.7)
    pants = make_mat("PantsMat", (0.20, 0.22, 0.28), roughness=0.75)
    shoe = make_mat("ShoeMat", (0.16, 0.12, 0.10), roughness=0.5)
    hair = make_mat("HairMat", (0.12, 0.09, 0.08), roughness=0.7)
    eye = make_mat("EyeMat", (0.06, 0.06, 0.08), roughness=0.25)

    torso = make_empty("Torso", (0, 0, 0.90), root)
    add_box("CustomerTorso", (0.44, 0.27, 0.48), (0, 0, 0.0), shirt, torso, bevel=0.045)
    add_box("CustomerHips", (0.42, 0.26, 0.14), (0, 0, -0.24), pants, torso, bevel=0.025)

    head = make_empty("Head", (0, 0, 1.20), root)
    add_sphere("CustomerHead", 0.205, (0, 0, 0.17), skin, head, scale=(1.0, 0.96, 1.04))
    add_sphere("CustomerHair", 0.215, (0, 0.03, 0.22), hair, head, scale=(1.04, 1.04, 0.86))
    add_sphere("EyeL", 0.022, (0.07, -0.185, 0.18), eye, head)
    add_sphere("EyeR", 0.022, (-0.07, -0.185, 0.18), eye, head)

    arm_l = make_empty("ArmL", (0.27, 0, 1.10), root)
    add_box("ArmMeshL", (0.11, 0.12, 0.42), (0.02, 0, -0.19), shirt, arm_l, bevel=0.025)
    add_sphere("HandL", 0.055, (0.02, 0, -0.41), skin, arm_l)

    arm_r = make_empty("ArmR", (-0.27, 0, 1.10), root)
    add_box("ArmMeshR", (0.11, 0.12, 0.42), (-0.02, 0, -0.19), shirt, arm_r, bevel=0.025)
    add_sphere("HandR", 0.055, (-0.02, 0, -0.41), skin, arm_r)

    leg_l = make_empty("LegL", (0.11, 0, 0.60), root)
    add_box("LegMeshL", (0.15, 0.15, 0.48), (0, 0, -0.25), pants, leg_l, bevel=0.025)
    add_box("ShoeMeshL", (0.15, 0.23, 0.09), (0, -0.04, -0.54), shoe, leg_l, bevel=0.02)

    leg_r = make_empty("LegR", (-0.11, 0, 0.60), root)
    add_box("LegMeshR", (0.15, 0.15, 0.48), (0, 0, -0.25), pants, leg_r, bevel=0.025)
    add_box("ShoeMeshR", (0.15, 0.23, 0.09), (0, -0.04, -0.54), shoe, leg_r, bevel=0.02)

    auto_uv_and_export("customer.glb")


def build_booth_table():
    clear_scene()
    root = make_empty("BoothTableRoot")

    red_vinyl = make_mat("RedVinylMat", (0.76, 0.13, 0.14), roughness=0.38)
    red_trim = make_mat("RedTrimMat", (0.92, 0.85, 0.72), roughness=0.45)
    dark_wood = make_mat("DarkWoodMat", (0.26, 0.15, 0.10), roughness=0.65)
    marble = make_mat("MarbleTopMat", (0.94, 0.91, 0.84), roughness=0.25)
    chrome = make_mat("ChromeMat", (0.85, 0.87, 0.90), roughness=0.20, metallic=0.9)
    soy_glass = make_mat("SoyMat", (0.16, 0.07, 0.05), roughness=0.2)
    cap_red = make_mat("CapRedMat", (0.82, 0.15, 0.12), roughness=0.35)

    # Central table (tabletop at z=0.72 in Blender -> y=0.72 in Three.js)
    add_box("TablePedestalBase", (0.48, 0.36, 0.04), (0, 0, 0.02), chrome, root, bevel=0.01)
    add_cyl("TablePedestalCol", 0.06, 0.66, 12, (0, 0, 0.36), chrome, root)
    add_box("TableChromeRim", (1.20, 0.68, 0.055), (0, 0, 0.715), chrome, root, bevel=0.015)
    add_box("TableTop", (1.16, 0.64, 0.05), (0, 0, 0.725), marble, root, bevel=0.01)

    # Small condiment set on left edge of table (away from center dish zone)
    add_cyl("SoyBottle", 0.035, 0.11, 10, (-0.42, 0.16, 0.805), soy_glass, root)
    add_cone("SoyCap", 0.032, 0.02, 0.035, 10, (-0.42, 0.16, 0.875), cap_red, root)
    add_cyl("TissueBox", 0.042, 0.08, 10, (-0.42, -0.14, 0.79), red_trim, root)

    # Two facing red vinyl booth benches at y = -0.66 and y = +0.66
    for side, y_sign in [("Front", -1.0), ("Back", 1.0)]:
        by = y_sign * 0.64
        # Wooden plinth
        add_box(f"BoothBase_{side}", (1.28, 0.46, 0.18), (0, by, 0.09), dark_wood, root, bevel=0.015)
        # Seat cushion
        add_box(f"BoothSeat_{side}", (1.26, 0.48, 0.22), (0, by - y_sign * 0.03, 0.29), red_vinyl, root, bevel=0.04)
        # Backrest frame + cushioned ribs
        add_box(f"BoothBackWood_{side}", (1.30, 0.12, 0.76), (0, by + y_sign * 0.20, 0.56), dark_wood, root, bevel=0.015)
        for i in range(4):
            rx = -0.45 + i * 0.30
            add_box(
                f"BoothRib_{side}_{i}", (0.28, 0.12, 0.58),
                (rx, by + y_sign * 0.14, 0.64), red_vinyl, root, bevel=0.035
            )
        # Cream piping trim across top of backrest
        add_box(f"BoothTopTrim_{side}", (1.28, 0.14, 0.05), (0, by + y_sign * 0.16, 0.95), red_trim, root, bevel=0.015)

    auto_uv_and_export("booth_table.glb")


def build_bun_station():
    clear_scene()
    root = make_empty("BunStationRoot")

    cabinet = make_mat("CabinetMat", (0.76, 0.89, 0.83), roughness=0.45)
    steel = make_mat("SteelMat", (0.80, 0.83, 0.86), roughness=0.25, metallic=0.85)
    wood = make_mat("WoodMat", (0.58, 0.38, 0.22), roughness=0.6)
    warm_glow = make_mat("WarmGlowMat", (1.0, 0.82, 0.45), roughness=0.3, emission=(1.0, 0.72, 0.28), emission_strength=1.4)
    bun_crust = make_mat("BunCrustMat", (0.86, 0.54, 0.18), roughness=0.55)
    bun_base = make_mat("BunBaseMat", (0.94, 0.78, 0.46), roughness=0.65)
    butter = make_mat("ButterMat", (0.99, 0.88, 0.26), roughness=0.3)
    glass_frame = make_mat("BrassFrameMat", (0.74, 0.58, 0.24), roughness=0.35, metallic=0.75)

    # Lower counter
    add_box("BunCounterBase", (1.24, 0.82, 0.86), (0, 0, 0.43), cabinet, root, bevel=0.02)
    add_box("BunCounterTop", (1.30, 0.88, 0.06), (0, 0, 0.89), steel, root, bevel=0.015)

    # Glowing bakery warmer case on back half of counter
    add_box("WarmerBack", (1.04, 0.06, 0.56), (0, 0.28, 1.20), steel, root, bevel=0.01)
    add_box("WarmerTop", (1.06, 0.46, 0.05), (0, 0.08, 1.48), glass_frame, root, bevel=0.01)
    add_box("WarmerGlowStrip", (0.94, 0.10, 0.04), (0, 0.08, 1.44), warm_glow, root)
    for sx in [-0.50, 0.50]:
        add_box(f"WarmerPost_{sx:.1f}", (0.04, 0.04, 0.54), (sx, -0.13, 1.20), glass_frame, root)
    add_box("WarmerShelf", (0.96, 0.36, 0.03), (0, 0.08, 1.18), steel, root)

    # Golden pineapple buns displayed on shelves
    for bx in [-0.30, 0.0, 0.30]:
        for bz in [0.97, 1.25]:
            add_sphere(f"DisplayBun_{bx:.1f}_{bz:.1f}", 0.10, (bx, 0.06, bz), bun_base, root, scale=(1.1, 1.0, 0.65))
            add_sphere(f"DisplayCrust_{bx:.1f}_{bz:.1f}", 0.095, (bx, 0.06, bz + 0.03), bun_crust, root, scale=(1.05, 0.95, 0.45))

    # Front prep cutting board + slab of cold butter
    add_box("CuttingBoard", (0.42, 0.28, 0.03), (-0.18, -0.24, 0.935), wood, root, bevel=0.01)
    add_box("ButterBlock", (0.16, 0.10, 0.06), (-0.18, -0.24, 0.98), butter, root, bevel=0.008)

    auto_uv_and_export("bun_station.glb")


def build_tea_station():
    clear_scene()
    root = make_empty("TeaStationRoot")

    cabinet = make_mat("CabinetMat", (0.76, 0.89, 0.83), roughness=0.45)
    steel = make_mat("SteelMat", (0.82, 0.85, 0.88), roughness=0.22, metallic=0.88)
    copper = make_mat("CopperPotMat", (0.80, 0.48, 0.24), roughness=0.28, metallic=0.82)
    burner_glow = make_mat("BurnerGlowMat", (0.98, 0.38, 0.12), roughness=0.3, emission=(1.0, 0.36, 0.08), emission_strength=1.5)
    cup_white = make_mat("CupWhiteMat", (0.96, 0.95, 0.92), roughness=0.25)
    cup_red = make_mat("CupRedMat", (0.78, 0.14, 0.14), roughness=0.3)
    tea_amber = make_mat("TeaAmberMat", (0.66, 0.34, 0.12), roughness=0.25)
    dark_handle = make_mat("DarkHandleMat", (0.12, 0.10, 0.10), roughness=0.6)

    # Base counter
    add_box("TeaCounterBase", (1.24, 0.82, 0.86), (0, 0, 0.43), cabinet, root, bevel=0.02)
    add_box("TeaCounterTop", (1.30, 0.88, 0.06), (0, 0, 0.89), steel, root, bevel=0.015)

    # Recessed water bar stove unit
    add_box("StoveHousing", (0.78, 0.44, 0.12), (-0.16, 0.08, 0.98), steel, root, bevel=0.015)
    for idx, px in enumerate([-0.34, 0.02]):
        add_cyl(f"BurnerRing_{idx}", 0.12, 0.02, 16, (px, 0.08, 1.05), burner_glow, root)
        # Tall iconic HK tea pot
        add_cone(f"TeaPotBody_{idx}", 0.11, 0.08, 0.32, 14, (px, 0.08, 1.22), copper, root)
        add_cyl(f"TeaPotLid_{idx}", 0.085, 0.03, 14, (px, 0.08, 1.39), steel, root)
        add_sphere(f"TeaPotKnob_{idx}", 0.025, (px, 0.08, 1.42), dark_handle, root)
        add_box(f"TeaPotHandle_{idx}", (0.03, 0.09, 0.18), (px, 0.21, 1.24), dark_handle, root, bevel=0.006)
        add_cyl(f"TeaPotSpout_{idx}", 0.02, 0.18, 8, (px, -0.08, 1.26), copper, root, rotation=(math.radians(52), 0, 0))

    # Stack of classic thick ceramic cups on the right
    for c_idx, cy in enumerate([-0.14, 0.10]):
        add_cyl(f"CupBody_{c_idx}", 0.065, 0.11, 14, (0.40, cy, 0.975), cup_white, root)
        add_cyl(f"CupRim_{c_idx}", 0.068, 0.02, 14, (0.40, cy, 1.02), cup_red, root)
        add_cyl(f"CupTea_{c_idx}", 0.056, 0.01, 12, (0.40, cy, 1.025), tea_amber, root)

    auto_uv_and_export("tea_station.glb")


def build_discard_bin():
    clear_scene()
    root = make_empty("DiscardBinRoot")

    steel = make_mat("SteelMat", (0.78, 0.81, 0.85), roughness=0.28, metallic=0.82)
    dark_chute = make_mat("DarkChuteMat", (0.12, 0.13, 0.15), roughness=0.7)
    red_accent = make_mat("RedAccentMat", (0.82, 0.22, 0.18), roughness=0.45)

    add_box("BinBody", (0.64, 0.64, 0.74), (0, 0, 0.37), steel, root, bevel=0.025)
    add_box("BinStripe", (0.66, 0.66, 0.10), (0, 0, 0.66), red_accent, root, bevel=0.015)
    add_box("BinTop", (0.68, 0.68, 0.12), (0, 0, 0.79), steel, root, bevel=0.02)
    add_box("BinOpening", (0.44, 0.44, 0.06), (0, 0, 0.85), dark_chute, root, bevel=0.01)

    auto_uv_and_export("discard_bin.glb")


def build_dish_bun():
    clear_scene()
    root = make_empty("DishBunRoot")

    plate = make_mat("PlateMat", (0.96, 0.95, 0.92), roughness=0.22)
    bun_bottom = make_mat("BunBottomMat", (0.92, 0.74, 0.42), roughness=0.65)
    bun_top = make_mat("BunTopMat", (0.84, 0.48, 0.14), roughness=0.52)
    butter = make_mat("ButterMat", (0.99, 0.86, 0.20), roughness=0.28)

    add_cyl("Plate", 0.22, 0.025, 18, (0, 0, 0.015), plate, root)
    add_sphere("BunLower", 0.14, (0, 0, 0.06), bun_bottom, root, scale=(1.05, 1.0, 0.42))
    # Thick golden butter slab peeking out!
    add_box("ButterSlab", (0.17, 0.13, 0.045), (0, -0.03, 0.105), butter, root, bevel=0.008)
    add_sphere("BunCrown", 0.142, (0, 0.01, 0.145), bun_top, root, scale=(1.05, 0.98, 0.52))

    auto_uv_and_export("dish_bun.glb")


def build_dish_tea():
    clear_scene()
    root = make_empty("DishTeaRoot")

    ceramic = make_mat("CeramicMat", (0.97, 0.96, 0.93), roughness=0.2)
    red_band = make_mat("RedBandMat", (0.80, 0.14, 0.14), roughness=0.25)
    milk_tea = make_mat("MilkTeaMat", (0.72, 0.42, 0.18), roughness=0.22)
    silver = make_mat("SilverMat", (0.88, 0.90, 0.92), roughness=0.18, metallic=0.92)

    add_cyl("Saucer", 0.18, 0.024, 18, (0, 0, 0.014), ceramic, root)
    add_cone("CupBody", 0.085, 0.115, 0.16, 16, (0, 0, 0.105), ceramic, root)
    add_cyl("CupBand", 0.117, 0.022, 16, (0, 0, 0.17), red_band, root)
    add_cyl("TeaSurface", 0.102, 0.012, 16, (0, 0, 0.175), milk_tea, root)
    add_box("CupHandle", (0.03, 0.07, 0.09), (0.125, 0, 0.11), ceramic, root, bevel=0.01)
    add_box("Spoon", (0.02, 0.15, 0.01), (-0.08, -0.05, 0.032), silver, root, bevel=0.003)

    auto_uv_and_export("dish_tea.glb")


def build_pendant_lamp():
    clear_scene()
    root = make_empty("PendantLampRoot")

    jade_shade = make_mat("JadeShadeMat", (0.12, 0.42, 0.28), roughness=0.35, metallic=0.2)
    brass = make_mat("BrassMat", (0.78, 0.62, 0.26), roughness=0.3, metallic=0.8)
    bulb = make_mat("BulbMat", (1.0, 0.90, 0.62), roughness=0.2, emission=(1.0, 0.82, 0.42), emission_strength=2.2)

    add_cyl("Cord", 0.015, 0.90, 8, (0, 0, 0.45), brass, root)
    add_cyl("Cap", 0.055, 0.08, 12, (0, 0, 0.02), brass, root)
    add_cone("Shade", 0.28, 0.07, 0.16, 18, (0, 0, -0.07), jade_shade, root)
    add_sphere("Bulb", 0.065, (0, 0, -0.13), bulb, root)

    auto_uv_and_export("pendant_lamp.glb")


if __name__ == "__main__":
    build_player()
    build_customer()
    build_booth_table()
    build_bun_station()
    build_tea_station()
    build_discard_bin()
    build_dish_bun()
    build_dish_tea()
    build_pendant_lamp()
    print("All models exported successfully.")
