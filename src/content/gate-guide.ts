// The 64 gates explained in depth (1 Dec 2026, Cici: "i want the gates to be explained better").
// Each gate: its I Ching root, what it is, how it shows up in everyday life, and one thing to try.
// Gift and shadow stay in gates-deep.ts. Centre and channel partners come from the engine.
import { CENTRE_GATES, CHANNELS, type CentreId } from '../engine/hd';
import { G1 } from './gate-guide-1';
import { G2 } from './gate-guide-2';
import { G3 } from './gate-guide-3';
import { G4 } from './gate-guide-4';

type Lang = 'en' | 'ar';
export interface GateText { about: string; life: string; try: string }
export interface GateGuide { iching: Record<Lang, string>; en: GateText; ar: GateText }

export const GATE_GUIDE: Record<number, GateGuide> = { ...G1, ...G2, ...G3, ...G4 };

export function gateCentre(g: number): CentreId | undefined {
  return (Object.keys(CENTRE_GATES) as CentreId[]).find((c) => CENTRE_GATES[c].includes(g));
}

/** Every channel this gate is part of, with the partner gate on the other end. */
export function gatePartners(g: number): { partner: number; key: string; name: string }[] {
  return CHANNELS.filter(([a, b]) => a === g || b === g).map(([a, b, name]) => ({ partner: a === g ? b : a, key: `${a}-${b}`, name }));
}
