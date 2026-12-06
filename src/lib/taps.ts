import { redis as db } from './redis';
import { beers, getBeer, type Beer } from '../data/beers';

/** A Car Bar beer, referenced by slug so its details stay in src/data/beers.ts */
export interface HouseTap {
  kind: 'house';
  slug: string;
}

/** A beer from another brewery, typed in by staff */
export interface GuestTap {
  kind: 'guest';
  name: string;
  brewery: string;
  style: string;
  abv: string;
}

export type Tap = HouseTap | GuestTap;

export interface TapList {
  taps: Tap[];
  /** Optional message shown under the board, e.g. "NEIPA back on Friday!" */
  note: string;
  updatedAt: string | null;
}

/** A tap with its house beer resolved, ready to render */
export type ResolvedTap = { kind: 'house'; beer: Beer } | GuestTap;

export const GUEST_SLOTS = 4;
const KEY = 'car-bar:taps';
const EMPTY: TapList = { taps: [], note: '', updatedAt: null };

export async function getTapList(): Promise<TapList> {
  const data = await db().get<TapList>(KEY);
  return data ?? EMPTY;
}

export async function saveTapList(list: TapList): Promise<void> {
  await db().set(KEY, list);
}

export function resolveTaps(list: TapList): ResolvedTap[] {
  return list.taps.flatMap((tap): ResolvedTap[] => {
    if (tap.kind === 'guest') return [tap];
    const beer = getBeer(tap.slug);
    return beer ? [{ kind: 'house', beer }] : [];
  });
}

const clean = (value: FormDataEntryValue | null, max: number) =>
  String(value ?? '')
    .trim()
    .slice(0, max);

/** Build a tap list from the admin form, ignoring anything unexpected */
export function tapListFromForm(form: FormData): TapList {
  const onTap = new Set(form.getAll('house').map(String));
  const taps: Tap[] = beers.filter((b) => onTap.has(b.slug)).map((b) => ({ kind: 'house', slug: b.slug }));

  for (let i = 0; i < GUEST_SLOTS; i++) {
    const name = clean(form.get(`guest-${i}-name`), 60);
    if (!name) continue;
    taps.push({
      kind: 'guest',
      name,
      brewery: clean(form.get(`guest-${i}-brewery`), 60),
      style: clean(form.get(`guest-${i}-style`), 40),
      abv: clean(form.get(`guest-${i}-abv`), 8),
    });
  }

  return { taps, note: clean(form.get('note'), 200), updatedAt: new Date().toISOString() };
}
