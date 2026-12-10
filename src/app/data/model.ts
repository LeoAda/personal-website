import { BadgeId } from './badges';

/** A year ('2019') or a year and month ('2024-05'). */
export type PartialDate = `${number}` | `${number}-${number}`;

export interface Period {
  readonly start: PartialDate;
  /** Omitted for a single month or year; 'present' while it is still going on. */
  readonly end?: PartialDate | 'present';
}

export interface Link {
  readonly label: string;
  readonly url: string;
}

export interface Technology {
  readonly name: string;
  /** Shown as a badge image instead of plain text when set. */
  readonly badge?: BadgeId;
}

/** A paragraph, or a bulleted list. */
export type ContentBlock = string | readonly string[];

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly category: 'personal' | 'school' | 'work';
  readonly organization?: string;
  readonly period: Period;
  readonly summary: string;
  readonly description: readonly ContentBlock[];
  readonly skills: readonly string[];
  readonly technologies: readonly Technology[];
  readonly links: readonly Link[];
  /** Explains missing or partial source code. */
  readonly sourceNote?: string;
}

export interface Experience {
  readonly role: string;
  readonly company: string;
  readonly city: string;
  readonly period: Period;
  readonly highlights: readonly string[];
}

export interface Education {
  readonly degree: string;
  readonly school: string;
  readonly period: Period;
  readonly description: string;
  readonly courses: readonly string[];
}

export interface Certification {
  readonly title: string;
  readonly issuer: string;
  readonly date: PartialDate;
}
