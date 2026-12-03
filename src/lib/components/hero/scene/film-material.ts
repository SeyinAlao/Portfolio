import { Color, ShaderMaterial, type IUniform, type Texture } from 'three';
import { FILM_COLORS } from '../film-colors';

const vertexShader = `
	uniform mat3 uvTransform;
	varying vec2 vUv;

	void main() {
		vUv = (uvTransform * vec3(uv, 1.0)).xy;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
	}
`;

const fragmentShader = `
	uniform sampler2D map;
	uniform float develop;
	uniform vec3 filmColor;
	uniform vec3 shadowColor;
	uniform vec3 tint;
	varying vec2 vUv;

	void main() {
		vec3 photo = texture2D(map, vUv).rgb * tint;
		float luma = dot(photo, vec3(0.2126, 0.7152, 0.0722));
		vec3 latent = mix(shadowColor, filmColor, sqrt(luma));
		vec3 emerging = mix(filmColor, latent, smoothstep(0.0, 0.6, develop));
		gl_FragColor = vec4(mix(emerging, photo, smoothstep(0.4, 1.0, develop)), 1.0);
		#include <colorspace_fragment>
	}
`;

export type FilmMaterial = ShaderMaterial & {
	uniforms: { map: IUniform<Texture>; develop: IUniform<number> };
};

export function createFilmMaterial(map: Texture): FilmMaterial {
	map.updateMatrix();
	return new ShaderMaterial({
		vertexShader,
		fragmentShader,
		toneMapped: false,
		uniforms: {
			map: { value: map },
			uvTransform: { value: map.matrix },
			develop: { value: 0 },
			filmColor: { value: new Color(FILM_COLORS.base) },
			shadowColor: { value: new Color(FILM_COLORS.shadow) },
			tint: { value: new Color(FILM_COLORS.tint) }
		}
	}) as FilmMaterial;
}
