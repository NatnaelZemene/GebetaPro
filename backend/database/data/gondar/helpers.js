/**
 * database/data/gondar/helpers.js
 * Shared image & coordinate helpers for Gondar businesses dataset.
 */

export const unsplash = (id, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`

/**
 * Generates direct high-resolution, CDN-backed thumbnail URLs for authentic Wikimedia Commons media.
 */
export const wikimedia = (filename, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`

/**
 * Standardizes Gondar coordinates if small jitter is needed around known district centers.
 */
export const DISTRICTS = {
  PIASSA: { area: 'Piassa (Downtown)', lat: 12.6075, lng: 37.4682 },
  ARADA: { area: 'Arada Commercial District', lat: 12.6092, lng: 37.4645 },
  MARAKI: { area: 'Maraki University Zone', lat: 12.5875, lng: 37.4435 },
  AZEZO: { area: 'Azezo Airport Road', lat: 12.5480, lng: 37.4320 },
  CHECHELA: { area: 'Chechela Health Corridor', lat: 12.6140, lng: 37.4610 },
  KEBELE_18: { area: 'Kebele 18 (Posta Bet)', lat: 12.6020, lng: 37.4695 },
  FASIL: { area: 'Fasil Ghebbi Heritage Precinct', lat: 12.6085, lng: 37.4710 },
  GOHA_HILL: { area: 'Goha Hilltop Viewpoint', lat: 12.6190, lng: 37.4735 },
  LIDETA: { area: 'Lideta Residential & Trade Area', lat: 12.6045, lng: 37.4580 },
  BILCO: { area: 'Bilco Commercial Center', lat: 12.5990, lng: 37.4625 },
  AYIRA: { area: 'Ayira Hospital Road', lat: 12.6110, lng: 37.4660 },
  TEDA: { area: 'Teda Suburb & Agro Zone', lat: 12.5200, lng: 37.4150 },
}
