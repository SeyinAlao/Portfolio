"""Renders the hero background loop: a Lagos gallery room in late light, with two of the projects hung on
the wall beside an adire cloth, light falling through a breeze-block screen and a linen curtain.

Run with Blender's Python module (pip install bpy==4.2.0, Python 3.11):
    python scripts/hero-loop/render.py --out /tmp/hero-frames [--preview] [--frames 0,40]
    python scripts/hero-loop/render.py --out /tmp/hero-frames --light oja
Every animated value is periodic over LOOP_FRAMES, so the last frame meets the first. Each project frame
has a picture light with a pull cord; --light renders only that lamp's light, for the page to add over
the film when the cord is pulled. The project pictures themselves are drawn by the page, sharp at any
size: the film hangs blank paper in their place, which records how the room's light falls on them, and
hotspots.json (src/lib/components/hero/) holds the homography that lays each picture onto its paper,
with the outlines of the frames and cords.
"""

import argparse
import json
import math
import random
from pathlib import Path

import bpy
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
HOTSPOTS = ROOT / "src/lib/components/hero/hotspots.json"

LOOP_FRAMES = 64
FPS = 8

WALL_Y = 4.0
RIGHT_WALL_X = 5.2
CEILING = 4.2

PAPER = (0.93, 0.90, 0.84)
PLASTER = (0.80, 0.74, 0.65)
WALNUT = (0.05, 0.035, 0.026)
IROKO = (0.16, 0.085, 0.045)
TERRACOTTA = (0.42, 0.14, 0.06)
LEAF = (0.06, 0.12, 0.05)
INDIGO = (0.015, 0.03, 0.09)
UNDYED = (0.78, 0.76, 0.70)
CONCRETE = (0.55, 0.52, 0.47)
BRASS = (0.62, 0.45, 0.22)


def phase(frame: int) -> float:
    return 2 * math.pi * frame / LOOP_FRAMES


def principled(name, color, roughness=0.8):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    return mat, mat.node_tree, shader


def flat(name, color, roughness=0.8):
    return principled(name, color, roughness)[0]


def textured(name, image, roughness=0.6):
    mat, tree, shader = principled(name, PAPER, roughness)
    node = tree.nodes.new("ShaderNodeTexImage")
    node.image = image
    tree.links.new(node.outputs["Color"], shader.inputs["Base Color"])
    return mat


def plaster():
    mat, tree, shader = principled("plaster", PLASTER, 0.92)
    noise = tree.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 6
    noise.inputs["Detail"].default_value = 12
    bump = tree.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.06
    tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    tint = tree.nodes.new("ShaderNodeMix")
    tint.data_type = "RGBA"
    tint.inputs["A"].default_value = (*PLASTER, 1)
    tint.inputs["B"].default_value = (0.72, 0.65, 0.55, 1)
    tree.links.new(noise.outputs["Fac"], tint.inputs["Factor"])
    tree.links.new(tint.outputs["Result"], shader.inputs["Base Color"])
    return mat


def terrazzo():
    mat, tree, shader = principled("terrazzo", (0.58, 0.54, 0.48), 0.28)
    chips = tree.nodes.new("ShaderNodeTexVoronoi")
    chips.inputs["Scale"].default_value = 70
    chips.inputs["Randomness"].default_value = 1
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.08
    ramp.color_ramp.elements[0].color = (1, 1, 1, 1)
    ramp.color_ramp.elements[1].position = 0.12
    ramp.color_ramp.elements[1].color = (0, 0, 0, 1)
    shade = tree.nodes.new("ShaderNodeValToRGB")
    shade.color_ramp.elements[0].color = (0.12, 0.10, 0.09, 1)
    shade.color_ramp.elements[1].color = (0.45, 0.20, 0.10, 1)
    shade.color_ramp.elements.new(0.5).color = (0.85, 0.82, 0.76, 1)
    mix = tree.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.inputs["A"].default_value = (0.58, 0.54, 0.48, 1)
    tree.links.new(chips.outputs["Distance"], ramp.inputs["Fac"])
    tree.links.new(chips.outputs["Color"], shade.inputs["Fac"])
    tree.links.new(ramp.outputs["Color"], mix.inputs["Factor"])
    tree.links.new(shade.outputs["Color"], mix.inputs["B"])
    tree.links.new(mix.outputs["Result"], shader.inputs["Base Color"])
    return mat


def linen():
    mat = bpy.data.materials.new("linen")
    mat.use_nodes = True
    tree = mat.node_tree
    output = tree.nodes["Material Output"]
    tree.nodes.remove(tree.nodes["Principled BSDF"])
    diffuse = tree.nodes.new("ShaderNodeBsdfDiffuse")
    diffuse.inputs["Color"].default_value = (0.86, 0.82, 0.74, 1)
    translucent = tree.nodes.new("ShaderNodeBsdfTranslucent")
    translucent.inputs["Color"].default_value = (0.95, 0.88, 0.76, 1)
    transparent = tree.nodes.new("ShaderNodeBsdfTransparent")
    cloth = tree.nodes.new("ShaderNodeMixShader")
    cloth.inputs["Fac"].default_value = 0.6
    sheer = tree.nodes.new("ShaderNodeMixShader")
    sheer.inputs["Fac"].default_value = 0.1
    tree.links.new(diffuse.outputs["BSDF"], cloth.inputs[1])
    tree.links.new(translucent.outputs["BSDF"], cloth.inputs[2])
    tree.links.new(cloth.outputs["Shader"], sheer.inputs[1])
    tree.links.new(transparent.outputs["BSDF"], sheer.inputs[2])
    tree.links.new(sheer.outputs["Shader"], output.inputs["Surface"])
    return mat


def add_box(name, size, location, mat, rotation=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    obj.data.materials.append(mat)
    return obj


def add_plane(name, size, location, rotation, mat):
    bpy.ops.mesh.primitive_plane_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (*size, 1)
    bpy.ops.object.transform_apply(scale=True)
    obj.data.materials.append(mat)
    return obj


def add_cylinder(name, radius, depth, location, mat, top_radius=None, vertices=48):
    if top_radius is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=location)
    else:
        bpy.ops.mesh.primitive_cone_add(
            vertices=vertices, radius1=radius, radius2=top_radius, depth=depth, location=location
        )
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return obj


def adire_cloth(size=768):
    """Eleko-style resist pattern: a grid of hand-drawn motifs left pale on indigo."""
    rng = np.random.default_rng(7)
    y, x = np.mgrid[0:size, 0:size] / size
    y = y * 4 / 3
    pixels = np.ones((size, size, 4), dtype=np.float32)
    pixels[..., :3] = INDIGO
    cell = 1 / 3
    for row in range(4):
        for col in range(3):
            cx, cy = (col + 0.5) * cell, (row + 0.5) * cell
            u, v = x - cx, y - cy
            inside = (abs(u) < cell * 0.42) & (abs(v) < cell * 0.42)
            r = np.hypot(u, v)
            motif = (row + col) % 4
            if motif == 0:
                mark = inside & (np.sin(r * 140) > 0.55)
            elif motif == 1:
                mark = inside & (np.hypot((u * 9) % 1 - 0.5, (v * 9) % 1 - 0.5) < 0.18)
            elif motif == 2:
                mark = inside & (np.sin((u + v) * 120) > 0.6)
            else:
                mark = inside & ((abs(u) < 0.006) | (abs(v) < 0.006) | (abs(r - cell * 0.3) < 0.006))
            pixels[mark, :3] = UNDYED
            grid = (abs(u) > cell * 0.47) | (abs(v) > cell * 0.47)
            pixels[grid & (abs(u) < cell * 0.5) & (abs(v) < cell * 0.5), :3] = UNDYED
    pixels[..., :3] *= 0.9 + 0.1 * rng.random((size, size, 1))
    image = bpy.data.images.new("adire", size, size)
    image.pixels.foreach_set(np.flipud(pixels).ravel())
    return image


ART_DEPTH = WALL_Y - 0.054


def hang(name, art, art_size, mat_border, center, mats):
    """A walnut frame with a paper mat. art is a material, or None to leave blank paper for the page to fill."""
    width, height = art_size
    x, z = center
    outer = (width + 2 * mat_border + 0.08, height + 2 * mat_border + 0.08)
    frame = add_box(f"{name}-frame", (outer[0], 0.05, outer[1]), (x, WALL_Y - 0.026, z), mats["walnut"])
    add_plane(f"{name}-mat", (outer[0] - 0.08, outer[1] - 0.08), (x, WALL_Y - 0.0525, z), (math.pi / 2, 0, 0), mats["paper"])
    picture = add_plane(f"{name}-art", art_size, (x, ART_DEPTH, z), (math.pi / 2, 0, 0), art or mats["paper"])
    add_box(f"{name}-label", (0.11, 0.004, 0.07), (x + outer[0] / 2 + 0.16, WALL_Y - 0.003, z - outer[1] / 2 + 0.08), mats["paper"])
    return frame, picture


def picture_light(name, frame, mats):
    """A brass picture light over the frame, switched by a cord with a wooden bead."""
    corners = [frame.matrix_world @ Vector(corner) for corner in frame.bound_box]
    x = sum(c.x for c in corners) / len(corners)
    z = max(c.z for c in corners)
    bar = frame.dimensions.x + 0.08
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.022, depth=bar, location=(x, WALL_Y - 0.17, z + 0.12))
    hood = bpy.context.active_object
    hood.name = f"{name}-hood"
    hood.rotation_euler = (0, math.pi / 2, 0)
    hood.data.materials.append(mats["brass"])
    bpy.ops.object.shade_smooth()
    for side in (-1, 1):
        arm = add_cylinder(f"{name}-arm", 0.006, 0.17, (x + side * bar * 0.35, WALL_Y - 0.085, z + 0.12), mats["brass"], vertices=12)
        arm.rotation_euler = (math.pi / 2, 0, 0)
    add_cylinder(f"{name}-plate", 0.03, 0.01, (x, WALL_Y - 0.005, z + 0.12), mats["brass"]).rotation_euler = (math.pi / 2, 0, 0)

    cord_x, cord_top, length = x + bar / 2 - 0.012, z + 0.1, 0.62
    cord = add_cylinder(f"{name}-cord", 0.0035, length, (cord_x, WALL_Y - 0.17, cord_top - length / 2), mats["cord"], vertices=8)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.016, location=(cord_x, WALL_Y - 0.17, cord_top - length - 0.012))
    bead = bpy.context.active_object
    bead.name = f"{name}-bead"
    bead.scale = (1, 1, 1.4)
    bead.data.materials.append(mats["iroko"])
    bpy.ops.object.shade_smooth()

    bpy.ops.object.light_add(type="AREA", location=(x, WALL_Y - 0.24, z + 0.12))
    lamp = bpy.context.active_object
    lamp.name = f"{name}-lamp"
    lamp.data.shape = "RECTANGLE"
    lamp.data.size, lamp.data.size_y = frame.dimensions.x * 0.85, 0.03
    lamp.data.energy = 7
    lamp.data.color = (1.0, 0.85, 0.68)
    lamp.data.spread = math.radians(100)
    lamp.rotation_euler = (math.radians(28), 0, 0)
    return lamp, (cord, bead)


def build_room(mats):
    width = RIGHT_WALL_X + 7
    center_x = RIGHT_WALL_X - width / 2
    add_plane("floor", (width, 13), (center_x, -2.5, 0), (0, 0, 0), mats["terrazzo"])
    add_plane("ceiling", (width, 13), (center_x, -2.5, CEILING), (math.pi, 0, 0), mats["plaster"])
    add_plane("back-wall", (width, CEILING), (center_x, WALL_Y, CEILING / 2), (math.pi / 2, 0, 0), mats["plaster"])
    add_plane("front-wall", (width, CEILING), (center_x, -9, CEILING / 2), (-math.pi / 2, 0, 0), mats["plaster"])
    add_plane("left-wall", (13, CEILING), (-7, -2.5, CEILING / 2), (math.pi / 2, 0, -math.pi / 2), mats["plaster"])
    add_box("skirting", (width, 0.02, 0.1), (center_x, WALL_Y - 0.01, 0.05), mats["walnut"])

    (y0, y1), (z0, z1) = (-0.6, 3.3), (0.45, 3.7)
    t = 0.3
    x = RIGHT_WALL_X + t / 2
    add_box("right-wall-back", (t, WALL_Y - y1, CEILING), (x, (WALL_Y + y1) / 2, CEILING / 2), mats["plaster"])
    add_box("right-wall-front", (t, y0 + 9, CEILING), (x, (y0 - 9) / 2, CEILING / 2), mats["plaster"])
    add_box("sill", (t, y1 - y0, z0), (x, (y0 + y1) / 2, z0 / 2), mats["plaster"])
    add_box("lintel", (t, y1 - y0, CEILING - z1), (x, (y0 + y1) / 2, (CEILING + z1) / 2), mats["plaster"])

    glass_end = 1.3
    for k, y in enumerate((y0 + 0.03, (y0 + glass_end) / 2, glass_end)):
        add_box(f"mullion-{k}", (0.08, 0.06, z1 - z0), (x, y, (z0 + z1) / 2), mats["walnut"])
    add_box("transom", (0.08, glass_end - y0, 0.06), (x, (y0 + glass_end) / 2, z0 + (z1 - z0) * 0.72), mats["walnut"])

    cell = 0.32
    columns = round((y1 - glass_end) / cell)
    rows = round((z1 - z0) / cell)
    cell_y, cell_z = (y1 - glass_end) / columns, (z1 - z0) / rows
    for c in range(columns + 1):
        add_box(f"screen-v{c}", (0.22, 0.05, z1 - z0), (x, glass_end + c * cell_y, (z0 + z1) / 2), mats["concrete"])
    for r in range(rows + 1):
        add_box(f"screen-h{r}", (0.22, y1 - glass_end, 0.05), (x, (glass_end + y1) / 2, z0 + r * cell_z), mats["concrete"])
    diagonal = math.hypot(cell_y, cell_z) * 0.5
    angle = math.atan2(cell_z, cell_y)
    for c in range(columns):
        for r in range(rows):
            cy, cz = glass_end + (c + 0.5) * cell_y, z0 + (r + 0.5) * cell_z
            for sign in (1, -1):
                for k, offset in enumerate((-0.25, 0.25)):
                    add_box(
                        f"screen-d{c}-{r}-{sign}-{k}",
                        (0.18, diagonal, 0.035),
                        (x, cy + offset * cell_y, cz + sign * offset * cell_z),
                        mats["concrete"],
                        rotation=(sign * angle, 0, 0),
                    )


def build_furniture(mats):
    bench_x, bench_y = 2.05, 2.55
    add_box("bench-seat", (1.7, 0.42, 0.06), (bench_x, bench_y, 0.46), mats["walnut"])
    for dx in (-0.75, 0.75):
        add_box("bench-leg", (0.05, 0.38, 0.43), (bench_x + dx, bench_y, 0.215), mats["walnut"])
    add_box("bench-rail", (1.5, 0.03, 0.04), (bench_x, bench_y, 0.12), mats["walnut"])

    stool = (-0.6, 2.2)
    add_cylinder("stool-base", 0.24, 0.05, (*stool, 0.025), mats["iroko"])
    add_cylinder("stool-waist-low", 0.2, 0.17, (*stool, 0.135), mats["iroko"], top_radius=0.09)
    add_cylinder("stool-waist-high", 0.09, 0.17, (*stool, 0.305), mats["iroko"], top_radius=0.22)
    add_cylinder("stool-seat", 0.27, 0.05, (*stool, 0.415), mats["iroko"])

    pot = (4.6, 3.3)
    add_cylinder("pot", 0.19, 0.5, (*pot, 0.25), mats["terracotta"], top_radius=0.24)
    rng = random.Random(4)
    for k in range(9):
        height = rng.uniform(0.55, 1.0)
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.045, radius2=0.004, depth=height)
        leaf = bpy.context.active_object
        leaf.name = f"sansevieria-{k}"
        leaf.scale = (1, 0.18, 1)
        leaf.location = (pot[0] + rng.uniform(-0.1, 0.1), pot[1] + rng.uniform(-0.1, 0.1), 0.5 + height / 2)
        leaf.rotation_euler = (rng.uniform(-0.18, 0.18), rng.uniform(-0.18, 0.18), rng.uniform(0, math.pi))
        leaf.data.materials.append(mats["leaf"])


def build_curtain(mats):
    """A linen sheer drawn across the glazed part of the window, folded and breathing slightly."""
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=80, y_subdivisions=2, size=1)
    curtain = bpy.context.active_object
    curtain.name = "curtain"
    for vertex in curtain.data.vertices:
        u, v = vertex.co.x + 0.5, vertex.co.y + 0.5
        vertex.co = Vector((0.03 * math.sin(u * 46), -0.6 + u * 1.95, 0.4 + v * 3.35))
    curtain.location = (RIGHT_WALL_X - 0.12, 0, 0)
    curtain.data.materials.append(mats["linen"])
    bpy.ops.object.shade_smooth()
    return curtain


def build_dust(mats, count=90):
    rng = random.Random(11)
    motes = []
    for _ in range(count):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=rng.uniform(0.008, 0.016))
        mote = bpy.context.active_object
        mote.data.materials.append(mats["dust"])
        base = Vector((rng.uniform(0.5, 5.0), rng.uniform(-1.5, 3.6), rng.uniform(0.3, 3.2)))
        motes.append((mote, base, rng.uniform(0, math.tau), rng.uniform(0.04, 0.12), rng.choice((1, 2))))
    return motes


def build_lighting(scene):
    bpy.ops.object.light_add(type="SUN")
    sun = bpy.context.active_object
    sun.data.energy = 6.5
    sun.data.angle = math.radians(0.8)
    sun.data.color = (1.0, 0.76, 0.52)

    world = bpy.data.worlds.new("lagos-afternoon")
    world.use_nodes = True
    background = world.node_tree.nodes["Background"]
    background.inputs["Color"].default_value = (0.95, 0.86, 0.72, 1)
    background.inputs["Strength"].default_value = 0.7
    scene.world = world
    return sun


def build_camera(scene):
    bpy.ops.object.camera_add()
    camera = bpy.context.active_object
    camera.data.lens = 30
    camera.data.dof.use_dof = True
    camera.data.dof.aperture_fstop = 8
    scene.camera = camera
    return camera


def animate(sun, camera, target, curtain, motes):
    for frame in range(LOOP_FRAMES + 1):
        t = phase(frame)
        sun.rotation_euler = (math.radians(70 + 1.2 * math.sin(t)), 0, math.radians(60 + 3 * math.sin(t + 0.6)))
        sun.keyframe_insert("rotation_euler", frame=frame)

        curtain.location.y = 0.025 * math.sin(t)
        curtain.keyframe_insert("location", frame=frame)

        camera.location = (-2.3, -2.3, 1.45)
        direction = target - camera.location
        camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        camera.data.dof.focus_distance = direction.length
        camera.keyframe_insert("location", frame=frame)
        camera.keyframe_insert("rotation_euler", frame=frame)
        camera.data.dof.keyframe_insert("focus_distance", frame=frame)

        for mote, base, offset, amplitude, speed in motes:
            mote.location = base + Vector(
                (
                    amplitude * math.sin(speed * t + offset),
                    amplitude * math.cos(speed * t + offset * 1.3),
                    amplitude * 1.5 * math.sin(speed * t + offset * 0.7),
                )
            )
            mote.keyframe_insert("location", frame=frame)


def outline(scene, camera, objects):
    """The objects' bounds on screen, as percentages of the picture."""
    points = [
        world_to_camera_view(scene, camera, obj.matrix_world @ Vector(corner))
        for obj in objects
        for corner in obj.bound_box
    ]
    xs, ys = [p.x for p in points], [1 - p.y for p in points]
    return {
        "left": round(min(xs) * 100, 2),
        "top": round(min(ys) * 100, 2),
        "width": round((max(xs) - min(xs)) * 100, 2),
        "height": round((max(ys) - min(ys)) * 100, 2),
    }


def homography(source, target):
    """The 3x3 projective map, last entry 1, taking four source points onto four target points."""
    rows, rhs = [], []
    for (x, y), (u, v) in zip(source, target):
        rows.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        rows.append([0, 0, 0, x, y, 1, -v * x, -v * y])
        rhs += [u, v]
    return np.append(np.linalg.solve(np.array(rows), np.array(rhs)), 1).reshape(3, 3)


def placement(scene, camera, picture):
    """Where the picture lands, in units of the frame's width: a box size and the map from that box to the screen."""
    points = [picture.matrix_world @ Vector(corner) for corner in picture.bound_box]
    left, right = min(p.x for p in points), max(p.x for p in points)
    bottom, top = min(p.z for p in points), max(p.z for p in points)
    box = (0.25, 0.25 * (top - bottom) / (right - left))
    aspect = scene.render.resolution_y / scene.render.resolution_x
    target = []
    for cx, cz in ((left, top), (right, top), (right, bottom), (left, bottom)):
        p = world_to_camera_view(scene, camera, Vector((cx, ART_DEPTH, cz)))
        target.append((p.x, (1 - p.y) * aspect))
    source = [(0, 0), (box[0], 0), box, (0, box[1])]
    return {"box": [round(v, 5) for v in box], "homography": [round(float(v), 6) for v in homography(source, target).ravel()[:8]]}


def write_hotspots(scene, camera, frames, pictures, cords):
    """Saves where each project frame, picture and cord sit in the film, for the page's layers and controls."""
    scene.frame_set(0)
    hotspots = {
        slug: {
            "frame": outline(scene, camera, [frame]),
            "cord": outline(scene, camera, cords[slug]),
            "art": placement(scene, camera, pictures[slug]),
        }
        for slug, frame in frames.items()
    }
    HOTSPOTS.write_text(json.dumps(hotspots, indent="\t") + "\n")


def configure(scene, out: Path, preview: bool):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 16 if preview else 24
    scene.cycles.adaptive_threshold = 0.03
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 4
    scene.render.use_persistent_data = True
    scene.render.resolution_x, scene.render.resolution_y = 1600, 900
    scene.render.resolution_percentage = 50 if preview else 100
    scene.render.fps = FPS
    scene.frame_start, scene.frame_end = 0, LOOP_FRAMES - 1
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = 0.35
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(out / "frame-")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--frames", type=str, help="comma list of frames to render instead of the loop")
    parser.add_argument("--light", type=str, help="render only this project's picture light, as light-<slug>.png")
    args = parser.parse_args()

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    mats = {
        "paper": flat("paper", PAPER, 0.95),
        "plaster": plaster(),
        "terrazzo": terrazzo(),
        "walnut": flat("walnut", WALNUT, 0.45),
        "iroko": flat("iroko", IROKO, 0.5),
        "terracotta": flat("terracotta", TERRACOTTA, 0.85),
        "leaf": flat("leaf", LEAF, 0.6),
        "concrete": flat("concrete", CONCRETE, 0.9),
        "dust": flat("dust", (0.9, 0.85, 0.75), 1.0),
        "linen": linen(),
        "brass": flat("brass", BRASS, 0.35),
        "cord": flat("cord", (0.75, 0.7, 0.6), 0.9),
        "unlit": flat("unlit", (0, 0, 0), 1.0),
    }

    build_room(mats)
    blank = mats["unlit"] if args.light else None
    project_frames, pictures = {}, {}
    for slug, size, border, center in (("portfolio", (1.12, 0.84), 0.1, (0.75, 1.75)), ("oja", (0.88, 0.66), 0.09, (3.55, 1.72))):
        project_frames[slug], pictures[slug] = hang(slug, blank, size, border, center, mats)
    hang("adire", textured("adire", adire_cloth()), (0.6, 0.8), 0.07, (2.2, 1.8), mats)
    lamps, cords = {}, {}
    for slug, frame in project_frames.items():
        lamps[slug], cords[slug] = picture_light(slug, frame, mats)
    build_furniture(mats)
    curtain = build_curtain(mats)
    motes = build_dust(mats)

    sun = build_lighting(scene)
    camera = build_camera(scene)
    animate(sun, camera, Vector((0.4, WALL_Y, 1.55)), curtain, motes)
    configure(scene, args.out, args.preview)
    write_hotspots(scene, camera, project_frames, pictures, cords)

    if args.light:
        for slug, lamp in lamps.items():
            lamp.hide_render = slug != args.light
        sun.hide_render = True
        scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0
        scene.cycles.samples = 64
        scene.frame_set(0)
        scene.render.filepath = str(args.out / f"light-{args.light}.png")
        bpy.ops.render.render(write_still=True)
        return

    for lamp in lamps.values():
        lamp.hide_render = True

    if args.frames:
        for frame in map(int, args.frames.split(",")):
            scene.frame_set(frame)
            scene.render.filepath = str(args.out / f"still-{frame:04d}.png")
            bpy.ops.render.render(write_still=True)
    else:
        bpy.ops.render.render(animation=True)


if __name__ == "__main__":
    main()
