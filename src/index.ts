import type { StateData, LGA, Street } from './types.js';
import nigeriaDataRaw from '../nigeria_postal_codes.json';

const nigeriaData = ((nigeriaDataRaw as any).default || nigeriaDataRaw) as StateData[];

/**
 * Lists all states in Nigeria.
 */
export function getStates(): string[] {
  return nigeriaData.map((s) => s.state);
}

/**
 * Lists all LGAs in a specific state.
 */
export function getLgasByState(state: string): string[] {
  const stateFound = nigeriaData.find(
    (s) => s.state.toLowerCase() === state.toLowerCase()
  );
  return stateFound ? stateFound.lgas.map((l) => l.name) : [];
}

/**
 * Lists all streets in a specific LGA and state.
 */
export function getStreetsByLga(state: string, lga: string): Street[] {
  const stateFound = nigeriaData.find(
    (s) => s.state.toLowerCase() === state.toLowerCase()
  );
  if (!stateFound) return [];

  const lgaFound = stateFound.lgas.find(
    (l) => l.name.toLowerCase() === lga.toLowerCase()
  );
  return lgaFound ? lgaFound.streets : [];
}

/**
 * Lists all unique streets in a specific state.
 */
export function getStreetsByState(state: string): Street[] {
  const stateFound = nigeriaData.find(
    (s) => s.state.toLowerCase() === state.toLowerCase()
  );
  if (!stateFound) return [];

  const streets: Street[] = [];
  stateFound.lgas.forEach((lga) => {
    streets.push(...lga.streets);
  });
  return streets;
}

/**
 * Finds the LGA and State for a given postal code.
 */
export function findLocationByPostcode(postcode: string): {
  state: string;
  lga: string;
  street?: string;
} | null {
  for (const state of nigeriaData) {
    for (const lga of state.lgas) {
      // Check default code
      if (lga.default_code === postcode) {
        return { state: state.state, lga: lga.name };
      }

      // Check streets
      for (const street of lga.streets) {
        if (street.code === postcode) {
          return { state: state.state, lga: lga.name, street: street.street };
        }
      }
    }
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
