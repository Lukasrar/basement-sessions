import type { Genre } from './genre.js';

export const techno: Genre = {
  id: 'techno',
  name: 'Techno',
  palette: {
    brand: {
      primary: '#FF221A',
      core: '#FF7A70',
      deep: '#2B0302',
    },
    room: {
      wall: '#23262B',
      floor: '#101114',
      floorDetail: '#3A3F46',
      light: '#E8F1FF',
      accent: '#FF221A',
      sign: '#FF221A',
      text: '#F4EFE6',
    },
  },
  light: {
    mode: 'kick-pulse',
    pulseIntensity: 1,
  },
  limits: {
    bpm: { min: 122, max: 140 },
    energy: { min: 0.4, max: 1 },
  },
};

export const postPunk: Genre = {
  id: 'post-punk',
  name: 'Post-punk',
  palette: {
    brand: {
      primary: '#B7EB17',
      core: '#DCFF70',
      deep: '#162404',
    },
    room: {
      wall: '#2A3328',
      floor: '#161A15',
      floorDetail: '#46523F',
      light: '#DDEBC8',
      accent: '#B7EB17',
      sign: '#B7EB17',
      text: '#F4EFE6',
    },
  },
  light: {
    mode: 'flicker',
    pulseIntensity: 0.1,
  },
  limits: {
    bpm: { min: 115, max: 125 },
    energy: { min: 0.4, max: 0.7 },
  },
};

export const darkwave: Genre = {
  id: 'darkwave',
  name: 'Darkwave',
  palette: {
    brand: {
      primary: '#F740C9',
      core: '#FF8FE0',
      deep: '#2B0420',
    },
    room: {
      wall: '#2A1230',
      wallSecondary: '#3D0F24',
      floor: '#140A18',
      floorDetail: '#4A1530',
      light: '#FFB45E',
      accent: '#FFB45E',
      sign: '#F740C9',
      text: '#F4EFE6',
    },
  },
  light: {
    mode: 'breathing',
    pulseIntensity: 0.2,
  },
  limits: {
    bpm: { min: 105, max: 115 },
    energy: { min: 0.2, max: 0.6 },
  },
};

export const synthwave: Genre = {
  id: 'synthwave',
  name: 'Synthwave',
  palette: {
    brand: {
      primary: '#08E6F4',
      core: '#7DF3FF',
      deep: '#02222B',
    },
    room: {
      wall: '#1B0F38',
      floor: '#0B1026',
      floorDetail: '#08E6F4',
      light: '#E83EBA',
      lightSecondary: '#FF8A3D',
      accent: '#08E6F4',
      sign: '#08E6F4',
      text: '#F4EFE6',
    },
  },
  light: {
    mode: 'sweep-grid',
    pulseIntensity: 0.6,
  },
  limits: {
    bpm: { min: 100, max: 115 },
    energy: { min: 0.3, max: 0.7 },
  },
};
