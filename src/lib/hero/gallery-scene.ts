import {
	AmbientLight,
	BoxGeometry,
	CanvasTexture,
	Group,
	MathUtils,
	Mesh,
	MeshStandardMaterial,
	PCFSoftShadowMap,
	PerspectiveCamera,
	PlaneGeometry,
	Scene,
	ShadowMaterial,
	SpotLight,
	SRGBColorSpace,
	WebGLRenderer
} from 'three';
import { blockAndMark, branches, orbit, type Artwork } from './artworks';
import type { ScenePalette } from './palette';

interface FrameSpec {
	width: number;
	height: number;
	x: number;
	y: number;
	tilt: number;
	artwork: Artwork;
}

const FRAMES: readonly FrameSpec[] = [
	{ width: 2.2, height: 2.8, x: -1.1, y: 0.3, tilt: -0.012, artwork: blockAndMark },
	{ width: 1.5, height: 1.5, x: 1.05, y: 0.95, tilt: 0.018, artwork: orbit },
	{ width: 1.5, height: 1.1, x: 1.05, y: -0.75, tilt: -0.008, artwork: branches }
];

const FIELD_OF_VIEW = 30;
const SCENE_HALF_WIDTH = 2.6;
const SCENE_HALF_HEIGHT = 2;
const FRAME_DEPTH = 0.09;
const MAT_INSET = 0.1;
const ART_SCALE = 0.62;
const TEXTURE_SIZE = 512;
const MAX_TILT = 0.07;
const LIGHT_TRAVEL = 1.6;
const EASING = 0.06;
const SETTLED = 0.0005;
const WOOD = '#2b241d';

export interface GalleryScene {
	setPalette(palette: ScenePalette): void;
	dispose(): void;
}

function paintArtwork(texture: CanvasTexture, artwork: Artwork, palette: ScenePalette): void {
	const canvas = texture.image as HTMLCanvasElement;
	const context = canvas.getContext('2d');
	if (!context) return;
	context.fillStyle = palette.paper;
	context.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
	artwork(context, TEXTURE_SIZE, palette);
	texture.needsUpdate = true;
}

export function createGalleryScene(
	canvas: HTMLCanvasElement,
	initialPalette: ScenePalette,
	onFirstFrame: () => void
): GalleryScene | null {
	let renderer: WebGLRenderer;
	try {
		renderer = new WebGLRenderer({
			canvas,
			alpha: true,
			antialias: true,
			powerPreference: 'low-power'
		});
	} catch {
		return null;
	}
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = PCFSoftShadowMap;

	const scene = new Scene();
	const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);

	const wall = new Mesh(new PlaneGeometry(40, 30), new ShadowMaterial({ opacity: 0.16 }));
	wall.receiveShadow = true;
	scene.add(wall);

	const hanging = new Group();
	hanging.position.z = 0.25;
	scene.add(hanging);

	const woodMaterial = new MeshStandardMaterial({ color: WOOD, roughness: 0.7 });
	const matMaterial = new MeshStandardMaterial({ roughness: 0.95 });
	const artworks: { texture: CanvasTexture; artwork: Artwork }[] = [];
	const disposables: { dispose(): void }[] = [woodMaterial, matMaterial];

	for (const spec of FRAMES) {
		const frame = new Group();
		frame.position.set(spec.x, spec.y, 0);
		frame.rotation.z = spec.tilt;

		const moulding = new Mesh(new BoxGeometry(spec.width, spec.height, FRAME_DEPTH), woodMaterial);
		moulding.castShadow = true;

		const matWidth = spec.width - MAT_INSET * 2;
		const matHeight = spec.height - MAT_INSET * 2;
		const mat = new Mesh(new PlaneGeometry(matWidth, matHeight), matMaterial);
		mat.position.z = FRAME_DEPTH / 2 + 0.001;

		const artSize = Math.min(matWidth, matHeight) * ART_SCALE;
		const texture = new CanvasTexture(
			Object.assign(document.createElement('canvas'), { width: TEXTURE_SIZE, height: TEXTURE_SIZE })
		);
		texture.colorSpace = SRGBColorSpace;
		const artMaterial = new MeshStandardMaterial({ map: texture, roughness: 0.9 });
		const art = new Mesh(new PlaneGeometry(artSize, artSize), artMaterial);
		art.position.z = FRAME_DEPTH / 2 + 0.002;

		frame.add(moulding, mat, art);
		hanging.add(frame);
		artworks.push({ texture, artwork: spec.artwork });
		disposables.push(moulding.geometry, mat.geometry, art.geometry, artMaterial, texture);
	}

	scene.add(new AmbientLight('#ffffff', 1.6));
	const spot = new SpotLight('#fff6e8', 60, 30, 0.42, 0.85, 1.4);
	spot.position.set(0.6, 4.5, 7);
	spot.castShadow = true;
	spot.shadow.mapSize.set(1024, 1024);
	spot.shadow.radius = 6;
	scene.add(spot, spot.target);

	const target = { x: 0, y: 0 };
	const current = { x: 0, y: 0 };
	let frameRequest = 0;
	let visible = true;
	let firstFrame = true;

	const render = () => {
		frameRequest = 0;
		current.x = MathUtils.lerp(current.x, target.x, EASING);
		current.y = MathUtils.lerp(current.y, target.y, EASING);

		hanging.rotation.y = current.x * MAX_TILT;
		hanging.rotation.x = -current.y * MAX_TILT;
		spot.target.position.set(current.x * LIGHT_TRAVEL, -current.y * LIGHT_TRAVEL, 0);
		renderer.render(scene, camera);

		if (firstFrame) {
			firstFrame = false;
			onFirstFrame();
		}
		const settled =
			Math.abs(target.x - current.x) < SETTLED && Math.abs(target.y - current.y) < SETTLED;
		if (!settled) requestRender();
	};

	const requestRender = () => {
		if (visible && !frameRequest) frameRequest = requestAnimationFrame(render);
	};

	const resize = () => {
		const { clientWidth: width, clientHeight: height } = canvas;
		if (!width || !height) return;
		renderer.setSize(width, height, false);
		camera.aspect = width / height;
		const halfFov = Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2));
		camera.position.z = Math.max(
			SCENE_HALF_HEIGHT / halfFov,
			SCENE_HALF_WIDTH / (halfFov * camera.aspect)
		);
		camera.updateProjectionMatrix();
		requestRender();
	};

	const follow = (event: PointerEvent) => {
		target.x = (event.clientX / innerWidth) * 2 - 1;
		target.y = (event.clientY / innerHeight) * 2 - 1;
		requestRender();
	};

	const setPalette = (palette: ScenePalette) => {
		matMaterial.color.set(palette.paper);
		for (const { texture, artwork } of artworks) paintArtwork(texture, artwork, palette);
		requestRender();
	};

	const resizeObserver = new ResizeObserver(resize);
	resizeObserver.observe(canvas);
	const visibilityObserver = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (visible) requestRender();
	});
	visibilityObserver.observe(canvas);
	window.addEventListener('pointermove', follow, { passive: true });

	setPalette(initialPalette);
	resize();

	return {
		setPalette,
		dispose() {
			cancelAnimationFrame(frameRequest);
			resizeObserver.disconnect();
			visibilityObserver.disconnect();
			window.removeEventListener('pointermove', follow);
			for (const item of disposables) item.dispose();
			wall.geometry.dispose();
			wall.material.dispose();
			renderer.dispose();
		}
	};
}
