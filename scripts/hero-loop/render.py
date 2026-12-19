"""Renders the hero background loop: a quiet gallery room where late light drifts across three framed pieces.

Run with Blender's Python module (pip install bpy==4.2.0, Python 3.11):
    python scripts/hero-loop/render.py --out /tmp/hero-frames [--preview]
Every animated value is periodic over LOOP_FRAMES, so the last frame meets the first.
"""

import argparse
import math
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

LOOP_FRAMES = 80
FPS = 8

PAPER = (0.93, 0.90, 0.84)
PLASTER = (0.78, 0.74, 0.67)
CONCRETE = (0.30, 0.28, 0.26)
WALNUT = (0.06, 0.045, 0.035)
INK = (0.03, 0.03, 0.03)
GREEN = (0.03, 0.09, 0.055)
PENCIL = (0.52, 0.05, 0.03)


def phase(frame: int) -> float:
    return 2 * math.pi * frame / LOOP_FRAMES


def material(name, color, roughness=0.8, texture=None):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Roughness"].default_value = roughness
    if texture is None:
        shader.inputs["Base Color"].default_value = (*color, 1)
    else:
        image = mat.node_tree.nodes.new("ShaderNodeTexImage")
        image.image = texture
        mat.node_tree.links.new(image.outputs["Color"], shader.inputs["Base Color"])
    return mat


def box(name, size, location, mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    obj.data.materials.append(mat)
    return obj


def plane(name, size, location, rotation, mat):
    bpy.ops.mesh.primitive_plane_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (*size, 1)
    bpy.ops.object.transform_apply(scale=True)
    obj.data.materials.append(mat)
    return obj


def canvas_image(name, painter, size=512):
    pixels = np.ones((size, size, 4), dtype=np.float32)
    pixels[..., :3] = PAPER
    painter(pixels, np.mgrid[0:size, 0:size] / size)
    image = bpy.data.images.new(name, size, size)
    image.pixels.foreach_set(pixels.ravel())
    return image


def block_and_mark(px, grid):
    y, x = grid
    px[(abs(x - 0.5) < 0.24) & (abs(y - 0.55) < 0.24), :3] = INK
    stroke = abs(y - (0.22 + 0.06 * np.sin(x * 9))) < 0.012
    px[stroke & (x > 0.2) & (x < 0.8), :3] = PENCIL


def orbit(px, grid):
    y, x = grid
    r = np.hypot(x - 0.5, y - 0.5)
    px[r < 0.2, :3] = GREEN
    px[abs(r - 0.33) < 0.006, :3] = INK


def branches(px, grid):
    y, x = grid
    for k, offset in enumerate((0.2, 0.4, 0.6, 0.8)):
        px[(abs(x - offset) < 0.006) & (y > 0.15 + 0.1 * k), :3] = INK
    px[(abs(y - 0.85) < 0.006) & (x > 0.18) & (x < 0.82), :3] = INK
    px[np.hypot(x - 0.6, y - 0.45) < 0.05, :3] = PENCIL


def hang(name, painter, width, height, center):
    x, z = center
    wall_y = 3.98
    box(f"{name}-frame", (width + 0.1, 0.05, height + 0.1), (x, wall_y - 0.025, z), MATS["walnut"])
    plane(f"{name}-mat", (width, height), (x, wall_y - 0.052, z), (math.pi / 2, 0, 0), MATS["paper"])
    art = material(f"{name}-art", PAPER, 0.9, canvas_image(name, painter))
    inset = 0.62
    plane(f"{name}-art", (width * inset, height * inset), (x, wall_y - 0.054, z), (math.pi / 2, 0, 0), art)


def build_room():
    plane("floor", (24, 24), (0, 0, 0), (0, 0, 0), MATS["concrete"])
    plane("ceiling", (11, 13), (1, -2.5, 4.2), (math.pi, 0, 0), MATS["plaster"])
    plane("back-wall", (11, 4.2), (1, 4, 2.1), (math.pi / 2, 0, 0), MATS["plaster"])
    plane("front-wall", (11, 4.2), (1, -9, 2.1), (-math.pi / 2, 0, 0), MATS["plaster"])
    plane("right-wall", (14, 4.2), (6.5, -2.5, 2.1), (math.pi / 2, 0, math.pi / 2), MATS["plaster"])

    wall_x, opening = -4.5, ((-1.0, 3.4), (0.4, 3.7))
    (y0, y1), (z0, z1) = opening
    thickness = 0.3
    box("left-wall-back", (thickness, 4 - y1, 4.2), (wall_x, (4 + y1) / 2, 2.1), MATS["plaster"])
    box("left-wall-front", (thickness, y0 + 9, 4.2), (wall_x, (y0 - 9) / 2, 2.1), MATS["plaster"])
    box("left-wall-sill", (thickness, y1 - y0, z0), (wall_x, (y0 + y1) / 2, z0 / 2), MATS["plaster"])
    box("left-wall-head", (thickness, y1 - y0, 4.2 - z1), (wall_x, (y0 + y1) / 2, (4.2 + z1) / 2), MATS["plaster"])
    for k in range(1, 4):
        y = y0 + (y1 - y0) * k / 4
        box(f"mullion-{k}", (0.12, 0.05, z1 - z0), (wall_x, y, (z0 + z1) / 2), MATS["walnut"])
    box("transom", (0.12, y1 - y0, 0.05), (wall_x, (y0 + y1) / 2, z0 + (z1 - z0) * 0.68), MATS["walnut"])

    hang("block", block_and_mark, 1.0, 1.25, (-2.3, 1.75))
    hang("orbit", orbit, 0.8, 0.8, (-0.85, 1.9))
    hang("branches", branches, 0.7, 1.0, (0.35, 1.7))

    box("bench-seat", (1.8, 0.45, 0.06), (-1.6, 1.6, 0.45), MATS["walnut"])
    for dx in (-0.8, 0.8):
        box("bench-leg", (0.05, 0.4, 0.42), (-1.6 + dx, 1.6, 0.21), MATS["walnut"])


def build_lighting(scene):
    bpy.ops.object.light_add(type="SUN")
    sun = bpy.context.active_object
    sun.data.energy = 7
    sun.data.angle = math.radians(1.5)
    sun.data.color = (1.0, 0.78, 0.55)

    world = bpy.data.worlds.new("dusk")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.32, 0.38, 0.5, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.6
    scene.world = world
    return sun


def build_camera(scene):
    bpy.ops.object.camera_add()
    camera = bpy.context.active_object
    camera.data.lens = 32
    camera.data.dof.use_dof = True
    camera.data.dof.aperture_fstop = 2.8
    scene.camera = camera
    return camera


def keyframe(sun, camera, target):
    for frame in range(LOOP_FRAMES + 1):
        t = phase(frame)
        sun.rotation_euler = (math.radians(55 + 2 * math.sin(t)), 0, math.radians(-40 + 6 * math.sin(t + 0.6)))
        sun.keyframe_insert("rotation_euler", frame=frame)

        camera.location = (-1.4 + 0.2 * math.sin(t), -4.2 + 0.1 * math.cos(t), 1.35)
        direction = target - camera.location
        camera.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        camera.data.dof.focus_distance = direction.length
        camera.keyframe_insert("location", frame=frame)
        camera.keyframe_insert("rotation_euler", frame=frame)
        camera.data.dof.keyframe_insert("focus_distance", frame=frame)


def configure(scene, out: Path, preview: bool):
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24 if preview else 32
    scene.cycles.adaptive_threshold = 0.03
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 4
    scene.render.use_persistent_data = True
    scene.render.resolution_x, scene.render.resolution_y = 1280, 720
    scene.render.resolution_percentage = 50 if preview else 100
    scene.render.fps = FPS
    scene.frame_start, scene.frame_end = 0, LOOP_FRAMES - 1
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = -0.3
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = str(out / "frame-")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--preview", action="store_true")
    parser.add_argument("--frames", type=str, help="comma list of frames to render instead of the loop")
    args = parser.parse_args()

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    global MATS
    MATS = {
        "paper": material("paper", PAPER, 0.95),
        "plaster": material("plaster", PLASTER, 0.95),
        "concrete": material("concrete", CONCRETE, 0.35),
        "walnut": material("walnut", WALNUT, 0.5),
    }
    build_room()
    sun = build_lighting(scene)
    camera = build_camera(scene)
    keyframe(sun, camera, Vector((-1.2, 4.0, 1.6)))
    configure(scene, args.out, args.preview)

    if args.frames:
        for frame in map(int, args.frames.split(",")):
            scene.frame_set(frame)
            scene.render.filepath = str(args.out / f"still-{frame:04d}.png")
            bpy.ops.render.render(write_still=True)
    else:
        bpy.ops.render.render(animation=True)


MATS = {}

if __name__ == "__main__":
    main()
