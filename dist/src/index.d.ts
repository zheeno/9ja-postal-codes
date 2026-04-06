import type { Street } from './types.js';
/**
 * Lists all states in Nigeria.
 */
export declare function getStates(): string[];
/**
 * Lists all LGAs in a specific state.
 */
export declare function getLgasByState(state: string): string[];
/**
 * Lists all streets in a specific LGA and state.
 */
export declare function getStreetsByLga(state: string, lga: string): Street[];
/**
 * Lists all unique streets in a specific state.
 */
export declare function getStreetsByState(state: string): Street[];
/**
 * Finds the LGA and State for a given postal code.
 */
export declare function findLocationByPostcode(postcode: string): {
    state: string;
    lga: string;
    street?: string;
} | null;
/**
 * Finds the LGA name for a given postal code.
 */
export declare function getLgaByPostcode(postcode: string): string | null;
/**
 * Finds the State name for a given postal code.
 */
export declare function getStateByPostcode(postcode: string): string | null;
export * from './types.js';
//# sourceMappingURL=index.d.ts.map