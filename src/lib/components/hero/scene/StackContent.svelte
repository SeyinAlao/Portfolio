<script lang="ts">
	import { T, useTask, useThrelte } from '@threlte/core';
	import { ContactShadows, interactivity, type IntersectionEvent } from '@threlte/extras';
	import { onDestroy } from 'svelte';
	import { BoxGeometry, Group, MeshStandardMaterial, PlaneGeometry, type Texture } from 'three';
	import type { FeaturedProject } from '$lib/data/projects';
	import { DEVELOP } from '$lib/motion/tokens';
	import { CARD, CARD_HEIGHT, PHOTO, STACK_BOUNDS, poseAt } from '../stack-layout';
	import { createFilmMaterial, type FilmMaterial } from './film-material';
	import { createPaperTexture, loadPhotoTexture } from './textures';

	interface Props {
		projects: readonly FeaturedProject[];
		developed: boolean;
		developing: boolean;
		onselect: (slug: string) => void;
		onhoverchange: (hovering: boolean) => void;
		onready: () => void;
	}

	let { projects, developed, developing, onselect, onhoverchange, onready }: Props = $props();

	const FOV = 20;
	const SMOOTHING = 9;
	const SETTLE_EPSILON = 1e-4;
	const MAX_TILT = 0.12;
	const HOVER = { lift: 0.14, scale: 1.04, straighten: 0.6 } as const;
	const FAN_SCROLL_DISTANCE = 0.35;
	const MAX_FRAME_DELTA = 0.1;
	const developTotal = $derived(DEVELOP.duration + (projects.length - 1) * DEVELOP.stagger);

	interface CardState {
		x: number;
		y: number;
		z: number;
		rotation: number;
		scale: number;
	}

	interactivity();
	const { renderer, size } = useThrelte();

	const stackGroup = new Group();

	const paperTexture = createPaperTexture();
	const paperGeometry = new BoxGeometry(CARD.width, CARD_HEIGHT, CARD.thickness);
	const photoGeometry = new PlaneGeometry(PHOTO.width, PHOTO.height);
	const paperMaterial = new MeshStandardMaterial({
		color: '#fbf8f2',
		map: paperTexture,
		roughness: 0.92,
		metalness: 0
	});

	let photoMaterials = $state.raw<FilmMaterial[]>([]);
	let developElapsed = 0;
	let shadows: { refresh: () => void } | undefined;
	let hoveredIndex: number | null = null;
	let scrollProgress = readScrollProgress();
	let notifiedReady = false;

	const tilt = { x: 0, y: 0 };
	const tiltTarget = { x: 0, y: 0 };
	const cardGroups = $derived(projects.map(() => new Group()));
	const cards = $derived<CardState[]>(
		projects.map((_, index) => ({ ...poseAt(index, projects.length, scrollProgress), scale: 1 }))
	);

	const cameraDistance = $derived.by(() => {
		const { width, height } = size.current;
		const aspect = height > 0 ? width / height : 1;
		const tanHalfFov = Math.tan((FOV * Math.PI) / 360);
		const fitHeight = STACK_BOUNDS.height / 2 / tanHalfFov;
		const fitWidth = STACK_BOUNDS.width / 2 / (tanHalfFov * aspect);
		return Math.max(fitHeight, fitWidth);
	});

	function readScrollProgress(): number {
		return Math.min(window.scrollY / (window.innerHeight * FAN_SCROLL_DISTANCE), 1);
	}

	function approach(current: number, target: number, factor: number): number {
		const next = current + (target - current) * factor;
		return Math.abs(target - next) < SETTLE_EPSILON ? target : next;
	}

	const { start, stop } = useTask(
		(delta) => {
			const frameDelta = Math.min(delta, MAX_FRAME_DELTA);
			const factor = 1 - Math.exp(-SMOOTHING * frameDelta);
			let settled = true;

			cards.forEach((card, index) => {
				const pose = poseAt(index, cards.length, scrollProgress);
				const hovered = hoveredIndex === index;
				const target: CardState = {
					x: pose.x,
					y: pose.y,
					z: pose.z + (hovered ? HOVER.lift : 0),
					rotation: pose.rotation * (hovered ? HOVER.straighten : 1),
					scale: hovered ? HOVER.scale : 1
				};

				for (const key of ['x', 'y', 'z', 'rotation', 'scale'] as const) {
					card[key] = approach(card[key], target[key], factor);
					if (card[key] !== target[key]) settled = false;
				}

				const group = cardGroups[index];
				group.position.set(card.x, card.y, card.z);
				group.rotation.z = card.rotation;
				group.scale.setScalar(card.scale);
			});

			tilt.x = approach(tilt.x, tiltTarget.x, factor);
			tilt.y = approach(tilt.y, tiltTarget.y, factor);
			if (tilt.x !== tiltTarget.x || tilt.y !== tiltTarget.y) settled = false;
			stackGroup.rotation.set(tilt.x, tilt.y, 0);

			shadows?.refresh();

			if (developed) developElapsed = developTotal;
			else if (developing) developElapsed = Math.min(developElapsed + frameDelta, developTotal);
			photoMaterials.forEach((material, index) => {
				material.uniforms.develop.value = developProgress(index);
			});
			if (developing && developElapsed < developTotal) settled = false;

			if (!notifiedReady) {
				notifiedReady = true;
				onready();
			}
			if (settled) stop();
		},
		{ autoStart: false }
	);

	function developProgress(index: number): number {
		const t = (developElapsed - index * DEVELOP.stagger) / DEVELOP.duration;
		return Math.min(Math.max(t, 0), 1);
	}

	$effect(() => {
		if (developing || developed) start();
	});

	$effect(() => {
		const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
		let materials: FilmMaterial[] = [];
		let cancelled = false;

		Promise.all(projects.map((project) => loadPhotoTexture(project, anisotropy))).then(
			(textures: Texture[]) => {
				materials = textures.map((map) => createFilmMaterial(map));
				if (cancelled) return disposeMaterials(materials);
				photoMaterials = materials;
				start();
			}
		);

		return () => {
			cancelled = true;
			disposeMaterials(materials);
		};
	});

	function disposeMaterials(materials: readonly FilmMaterial[]) {
		for (const material of materials) {
			material.uniforms.map.value.dispose();
			material.dispose();
		}
	}

	function handleScroll() {
		scrollProgress = readScrollProgress();
		start();
	}

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		const ndcX = (event.clientX / window.innerWidth) * 2 - 1;
		const ndcY = 1 - (event.clientY / window.innerHeight) * 2;
		tiltTarget.x = -ndcY * MAX_TILT;
		tiltTarget.y = ndcX * MAX_TILT;
		start();
	}

	function setHovered(index: number | null) {
		if (hoveredIndex === index) return;
		hoveredIndex = index;
		onhoverchange(index !== null);
		start();
	}

	function handleCardPointerMove(event: IntersectionEvent<PointerEvent>, index: number) {
		event.stopPropagation();
		setHovered(index);
	}

	function handleCardPointerLeave(index: number) {
		if (hoveredIndex === index) setHovered(null);
	}

	function handleCardClick(event: IntersectionEvent<MouseEvent>, slug: string) {
		event.stopPropagation();
		onselect(slug);
	}

	onDestroy(() => {
		paperTexture.dispose();
		paperGeometry.dispose();
		photoGeometry.dispose();
		paperMaterial.dispose();
	});
</script>

<svelte:window onscroll={handleScroll} onpointermove={handlePointerMove} />

<T.PerspectiveCamera
	makeDefault
	fov={FOV}
	near={0.1}
	far={50}
	position={[0, cameraDistance, 0]}
	rotation.x={-Math.PI / 2}
/>

<ContactShadows
	bind:this={shadows}
	width={STACK_BOUNDS.width + 1}
	height={STACK_BOUNDS.height + 1}
	scale={1}
	far={0.6}
	blur={2.4}
	opacity={0.42}
	resolution={256}
	color="#3b2a1b"
	frames={0}
/>

<T.Group rotation.x={-Math.PI / 2} position.z={STACK_BOUNDS.centerY}>
	<T.AmbientLight intensity={2.6} />
	<T.DirectionalLight color="#fff6ea" intensity={1.3} position={[-2.5, 3, 5]} />

	{#if photoMaterials.length === projects.length}
		<T is={stackGroup}>
			{#each projects as project, index (project.slug)}
				<T
					is={cardGroups[index]}
					onpointermove={(event: IntersectionEvent<PointerEvent>) =>
						handleCardPointerMove(event, index)}
					onpointerleave={() => handleCardPointerLeave(index)}
					onclick={(event: IntersectionEvent<MouseEvent>) => handleCardClick(event, project.slug)}
				>
					<T.Mesh geometry={paperGeometry} material={paperMaterial} />
					<T.Mesh
						geometry={photoGeometry}
						material={photoMaterials[index]}
						position={[0, PHOTO.offsetY, CARD.thickness / 2 + 0.001]}
					/>
				</T>
			{/each}
		</T>
	{/if}
</T.Group>
