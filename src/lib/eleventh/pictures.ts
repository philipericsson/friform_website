import list from './pictures.json';

export type Picture = (typeof list)[number];

export const pictures: Picture[] = list;

// Where the page's pictures are kept
export const folder = '/images/eleventh-largest';

export const source = (picture: Picture) => `${folder}/d-${picture.id}.webp`;
