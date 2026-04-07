import type { LocationRecord } from './types.js';
import nigeriaDataRaw from '../nigeria_postal_codes.json';

const nigeriaData = ((nigeriaDataRaw as any).default || nigeriaDataRaw) as LocationRecord[];

/**
 * Lists all states in Nigeria.
 */
export function getStates(): string[] {
  return Array.from(new Set(nigeriaData.map((r) => r.state))).sort((a, b) => a.localeCompare(b));
}

/**
 * Lists all LGAs in a specific state.
 */
export function getLgasByState(state: string): string[] {
  const lgas = nigeriaData
    .filter((r) => r.state.toLowerCase() === state.toLowerCase())
    .map((r) => r.lga);
  return Array.from(new Set(lgas)).sort((a, b) => a.localeCompare(b));
}

/**
 * Lists all street names in a specific LGA and state.
 */
export function getStreetsByLga(state: string, lga: string): string[] {
  const records = nigeriaData.filter(
    (r) =>
      r.state.toLowerCase() === state.toLowerCase() &&
      r.lga.toLowerCase() === lga.toLowerCase()
  );

  const streets = new Set<string>();
  records.forEach((r) => {
    r.streets.forEach((s) => streets.add(s));
  });

  return Array.from(streets).sort((a, b) => a.localeCompare(b));
}

/**
 * Lists all unique street names in a specific state.
 */
export function getStreetsByState(state: string): string[] {
  const records = nigeriaData.filter(
    (r) => r.state.toLowerCase() === state.toLowerCase()
  );

  const streets = new Set<string>();
  records.forEach((r) => {
    r.streets.forEach((s) => streets.add(s));
  });

  return Array.from(streets).sort((a, b) => a.localeCompare(b));
}

/**
 * Finds the LGA and State for a given postal code.
 */
export function findLocationByPostcode(postcode: string): {
  state: string;
  lga: string;
} | null {
  const record = nigeriaData.find((r) => r.postal_codes.includes(postcode));
  if (record) {
    return { state: record.state, lga: record.lga };
  }
  return null;
}

/**
 * Finds the LGA name for a given postal code.
 */
export function getLgaByPostcode(postcode: string): string | null {
  const location = findLocationByPostcode(postcode);
  return location ? location.lga : null;
}

/**
 * Finds the State name for a given postal code.
 */
export function getStateByPostcode(postcode: string): string | null {
  const location = findLocationByPostcode(postcode);
  return location ? location.state : null;
}

export * from './types.js';
