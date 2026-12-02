import heroPanorama from './images/hero_travelex_panorama_1796208219221.jpg';
import parisEiffel from './images/dest_paris_eiffel_1796208219727.jpg';
import tokyoFuji from './images/dest_tokyo_fuji_1796208219893.jpg';
import maldivesResort from './images/dest_maldives_resort_1796208220489.jpg';
import cappadociaTurkey from './images/dest_cappadocia_turkey_1796208221026.jpg';
import dubaiSkyline from './images/dest_dubai_skyline_1796208221671.jpg';
import samarkandRegistan from './images/dest_samarkand_registan_1796209002946.jpg';
import swissAlps from './images/dest_swiss_alps_1796209004043.jpg';
import egyptPyramids from './images/dest_egypt_pyramids_1796209003756.jpg';
import baliIndonesia from './images/dest_bali_indonesia_1796209003907.jpg';
import norwayFjords from './images/dest_norway_fjords_1796209005268.jpg';
import newYorkSkyline from './images/dest_newyork_skyline_1796209005062.jpg';
import { ScenicMotif } from '../types/travel';

export const TRAVEL_IMAGES = {
  heroPanorama,
  parisEiffel,
  tokyoFuji,
  maldivesResort,
  cappadociaTurkey,
  dubaiSkyline,
  samarkandRegistan,
  swissAlps,
  egyptPyramids,
  baliIndonesia,
  norwayFjords,
  newYorkSkyline,
};

export const MOTIF_PHOTO_MAP: Record<ScenicMotif, string> = {
  alpine: swissAlps,
  mediterranean: heroPanorama,
  desert_pyramids: egyptPyramids,
  tropical_lagoon: maldivesResort,
  east_asia_pagoda: tokyoFuji,
  futuristic_skyline: dubaiSkyline,
  islamic_domes: samarkandRegistan,
  european_classic: parisEiffel,
  nordic_fjord: norwayFjords,
  savanna: cappadociaTurkey,
  andes_peaks: baliIndonesia,
  caribbean_cove: maldivesResort,
  metropolis: newYorkSkyline,
};
