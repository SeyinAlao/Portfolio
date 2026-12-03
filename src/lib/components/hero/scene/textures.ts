import { CanvasTexture, SRGBColorSpace, TextureLoader, type Texture } from 'three';
import type { FeaturedProject } from '$lib/data/projects';
import { PHOTO } from '../stack-layout';

const PHOTO_ASPECT = PHOTO.width / PHOTO.height;
const PLACEHOLDER_SIZE = { width: 512, height: 384 } as const;
const PLACEHOLDER_FONT = '700 34px "Space Mono", monospace';

function createCanvas(width: number, height: number) {
	const canvas = document.createElement('canvas');
	canvas.width = width;
	canvas.height = height;
	const context = canvas.getContext('2d');
	if (!context) throw new Error('2D canvas is not supported');
	return { canvas, context };
}

export function createPaperTexture(): Texture {
	const size = 128;
	const { canvas, context } = createCanvas(size, size);
	const image = context.createImageData(size, size);
	for (let i = 0; i < image.data.length; i += 4) {
		const shade = 247 + Math.random() * 8;
		image.data[i] = shade;
		image.data[i + 1] = shade;
		image.data[i + 2] = shade;
		image.data[i + 3] = 255;
	}
	context.putImageData(image, 0, 0);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	return texture;
}

async function createPlaceholderTexture(title: string): Promise<Texture> {
	await document.fonts.load(PLACEHOLDER_FONT);
	const { width, height } = PLACEHOLDER_SIZE;
	const { canvas, context } = createCanvas(width, height);

	context.fillStyle = '#e9e3d7';
	context.fillRect(0, 0, width, height);
	context.strokeStyle = 'rgba(26, 26, 26, 0.035)';
	for (let offset = -height; offset < width; offset += 14) {
		context.beginPath();
		context.moveTo(offset, height);
		context.lineTo(offset + height, 0);
		context.stroke();
	}

	context.font = PLACEHOLDER_FONT;
	context.fillStyle = 'rgba(26, 26, 26, 0.7)';
	context.textAlign = 'center';
	context.textBaseline = 'middle';
	context.fillText(title.toUpperCase(), width / 2, height / 2, width * 0.84);

	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	return texture;
}

function coverFromTop(texture: Texture): void {
	const { width, height } = texture.image as { width: number; height: number };
	const imageAspect = width / height;
	if (imageAspect > PHOTO_ASPECT) {
		texture.repeat.set(PHOTO_ASPECT / imageAspect, 1);
		texture.offset.set((1 - texture.repeat.x) / 2, 0);
	} else {
		texture.repeat.set(1, imageAspect / PHOTO_ASPECT);
		texture.offset.set(0, 1 - texture.repeat.y);
	}
}

export async function loadPhotoTexture(
	project: FeaturedProject,
	anisotropy: number
): Promise<Texture> {
	if (!project.screenshot) return createPlaceholderTexture(project.title);

	const texture = await new TextureLoader().loadAsync(project.screenshot.src);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = anisotropy;
	coverFromTop(texture);
	return texture;
}
