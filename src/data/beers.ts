import type { ImageMetadata } from 'astro';
import houseLager from '../assets/beers/house-lager.png';
import neipa from '../assets/beers/neipa.png';
import redIpa from '../assets/beers/red-ipa.png';
import paleAle from '../assets/beers/pale-ale.png';
import sessionIpa from '../assets/beers/session-ipa.png';
import extraPaleAle from '../assets/beers/extra-pale-ale.png';
import darkLager from '../assets/beers/dark-lager.png';

export interface Beer {
  slug: string;
  name: string;
  style: string;
  abv: string;
  tags: string[];
  /** Short line used on cards */
  tagline: string;
  description: string;
  availability: string[];
  image: ImageMetadata;
  /** Accent colour pulled from the pump clip artwork */
  accent: string;
}

export const beers: Beer[] = [
  {
    slug: 'house-lager',
    name: 'House Lager',
    style: 'Premium Lager',
    abv: '4%',
    tags: ['Simple', 'Crisp', 'Refreshing'],
    tagline: 'A classic, premium lager.',
    description:
      'A classic, premium lager with a crisp, malty backbone and a clean, balanced bitterness. Tasting notes of orange zest, tropical fruits and a delicate hint of pine lead to a clean, refreshing finish.',
    availability: ['On draught'],
    image: houseLager,
    accent: '#c1272d',
  },
  {
    slug: 'neipa',
    name: 'NEIPA',
    style: 'New England IPA',
    abv: '5%',
    tags: ['Hoppy', 'Sessionable', 'Big Flavour'],
    tagline: 'Smooth, soft and juicy.',
    description:
      'Smooth and soft on the palate, with juicy tropical tasting notes of ripe mango, papaya and pineapple. A gentle haze enhances its full-bodied character, leading to a refreshing and flavourful finish.',
    availability: ['On draught'],
    image: neipa,
    accent: '#2a5a73',
  },
  {
    slug: 'red-ipa',
    name: 'Red IPA',
    style: 'Red India Pale Ale',
    abv: '4.8%',
    tags: ['Bold', 'Spicy', 'Hoppy', 'Distinctive'],
    tagline: 'Bold, copper-red and punchy.',
    description:
      'A bold, copper-red IPA bursting with vibrant aromas of pine, citrus and subtle floral notes. Distinctive hop character delivers a punchy bitterness, balanced by a gentle caramel sweetness and a crisp, refreshing finish.',
    availability: ['On draught'],
    image: redIpa,
    accent: '#a61e22',
  },
  {
    slug: 'pale-ale',
    name: 'Pale Ale',
    style: 'Pale Ale',
    abv: '4.4%',
    tags: ['Bright', 'Aromatic', 'Floral & Fruity'],
    tagline: 'Bright citrus and juicy pineapple.',
    description:
      'A crisp and refreshing pale ale, bursting with bright citrus and juicy pineapple flavours. A smooth, lightly biscuity malt base brings balance, while vibrant fruity aromas and a gentle bitterness keep it fresh and easy drinking. Light-bodied, full of character and seriously moreish.',
    availability: ['On draught'],
    image: paleAle,
    accent: '#1f4e9c',
  },
  {
    slug: 'session-ipa',
    name: 'Session IPA',
    style: 'Session IPA',
    abv: '4.2%',
    tags: ['Light', 'Hoppy', 'Refreshing'],
    tagline: 'A burst of tropical flavours.',
    description:
      'A bold, hop-forward Session IPA bursting with zesty citrus, juicy tropical fruits and subtle pine notes. Aromatic and refreshingly balanced, with a crisp, lingering bitterness that keeps you coming back for more.',
    availability: ['On draught', 'Cans to take away'],
    image: sessionIpa,
    accent: '#1e5631',
  },
  {
    slug: 'extra-pale-ale',
    name: 'Extra Pale Ale',
    style: 'Extra Pale Ale',
    abv: '4.5%',
    tags: ['Bright', 'Hoppy', 'Moreish', 'Juicy & Aromatic'],
    tagline: 'Exceptionally pale, packed with flavour.',
    description:
      'Exceptionally pale, yet packed with flavour, it combines a light biscuity malt character with vibrant, fruit-forward hops. Expect fresh citrus aromas, subtle resinous notes and a gentle, balanced bitterness. Crisp, juicy and seriously moreish, with an easy-drinking finish that keeps you coming back for another.',
    availability: ['On draught'],
    image: extraPaleAle,
    accent: '#d9a400',
  },
  {
    slug: 'dark-lager',
    name: 'Dark Lager',
    style: 'Dark Lager',
    abv: '4.6%',
    tags: ['Malty', 'Refreshing'],
    tagline: 'Malty, smooth and refreshing.',
    // NOTE: the original site has artwork for this beer but no description — placeholder copy, confirm with Car Bar.
    description:
      'Our house lager’s darker sibling. A smooth, malty dark lager with gentle roasted notes and a clean, refreshing finish. American spirit, British brewed.',
    availability: ['On draught'],
    image: darkLager,
    accent: '#1a1a1a',
  },
];

export const getBeer = (slug: string) => beers.find((b) => b.slug === slug);
