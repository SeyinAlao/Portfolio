import type { Picture } from '@sveltejs/enhanced-img';
import type { Component } from 'svelte';
import type { Asset } from '$app/types';

export interface YearMonth {
	year: number;
	month: number;
}

/** An ISO 8601 calendar date, `YYYY-MM-DD`. */
export type IsoDate = `${number}-${number}-${number}`;

export interface SocialLink {
	network: 'github' | 'linkedin';
	label: string;
	handle: string;
	href: string;
}

export interface Headline {
	lead: string;
	rest: string;
	marked: string;
}

export interface Profile {
	name: { first: string; last: string };
	displayName: string;
	role: string;
	headline: Headline;
	introduction: string;
	workedWith: readonly string[];
	location: string;
	availability: string;
	status: string;
	email: string;
	cv: { file: Asset; label: string };
	socials: readonly SocialLink[];
}

export interface ProjectLinks {
	live?: string;
	source?: string;
}

export interface Still {
	picture: Picture;
	alt: string;
}

export interface Photo {
	slug: string;
	alt: string;
	picture: Picture;
}

export type AlbumIcon = 'photos' | 'person';

export interface Album {
	slug: string;
	label: string;
	icon: AlbumIcon;
	photos: readonly Photo[];
}

export interface Exhibit {
	slug: string;
	title: string;
	year: string;
	summary: string;
	proof: string;
	medium: readonly string[];
	links: ProjectLinks;
	caseStudy: boolean;
	still?: Still;
	loop?: string;
}

export interface CaseStudySection {
	heading: string;
	paragraphs: readonly string[];
}

export interface CaseStudy {
	slug: string;
	description: string;
	intro: string;
	sections: readonly CaseStudySection[];
}

export interface PrivateProject {
	title: string;
	year: string;
	organisation: string;
	summary: string;
	medium: readonly string[];
}

export type ArchiveStatus = 'Live' | 'Private';

export interface ArchiveEntry {
	title: string;
	year: string;
	summary: string;
	medium: readonly string[];
	status: ArchiveStatus;
	url?: string;
}

export interface Role {
	organisation: string;
	title: string;
	start: YearMonth;
	end?: YearMonth;
	location: string;
	highlights: readonly string[];
}

export type WritingTopic = 'Engineering' | 'Career' | 'Finance' | 'Research';

export type WritingOutlet = 'Medium' | 'DEV';

export interface Piece {
	title: string;
	published: IsoDate;
	topic: WritingTopic;
	outlet: WritingOutlet;
	url: string;
	draft?: true;
}

export interface Study {
	id: string;
	title: string;
	note: string;
	load: () => Promise<{ default: Component }>;
}

export interface CurrentlyEntry {
	label: string;
	value: string;
}

export interface Currently {
	updated: YearMonth;
	entries: readonly CurrentlyEntry[];
}
