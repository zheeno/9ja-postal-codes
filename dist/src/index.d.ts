/**
 * Lists all states in Nigeria.
 */
export declare function getStates(): string[];
/**
 * Lists all LGAs in a specific state.
 */
export declare function getLgasByState(state: string): string[];
/**
 * Lists all street names in a specific LGA and state.
 */
export declare function getStreetsByLga(state: string, lga: string): string[];
/**
 * Lists all unique street names in a specific state.
 */
export declare function getStreetsByState(state: string): string[];
/**
 * Finds the LGA and State for a given postal code.
 */
export declare function findLocationByPostcode(postcode: string): {
    state: string;
    lga: string;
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