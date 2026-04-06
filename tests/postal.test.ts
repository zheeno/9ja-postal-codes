import { describe, it, expect } from 'vitest';
import { 
  getStates, 
  getLgasByState, 
  getStreetsByLga, 
  findLocationByPostcode,
  getLgaByPostcode,
  getStateByPostcode
} from '../src/index.js';

describe('9jaPostalCodes', () => {
  it('should list all states', () => {
    const states = getStates();
    expect(states).toContain('Lagos');
    expect(states).toContain('Abuja');
    expect(states).toContain('Kano');
    expect(states.length).toBeGreaterThan(30);
  });

  it('should list LGAs in a state', () => {
    const lgas = getLgasByState('Abuja');
    expect(lgas).toContain('Abaji');
    expect(lgas).toContain('Kuje');
  });

  it('should return empty array for non-existent state', () => {
    const lgas = getLgasByState('NonExistentState');
    expect(lgas).toEqual([]);
  });

  it('should list streets in an LGA', () => {
    // From Asa in Kwara (based on previous view_file results)
    const streets = getStreetsByLga('Kwara', 'Asa');
    expect(streets.length).toBeGreaterThan(0);
    expect(streets[0]).toHaveProperty('street');
    expect(streets[0]).toHaveProperty('code');
  });

  it('should find location by postcode (street level)', () => {
    // 240104 is Abayawa in Asa, Kwara
    const location = findLocationByPostcode('240104');
    expect(location).not.toBeNull();
    if (location) {
      expect(location.state).toBe('Kwara');
      expect(location.lga).toBe('Asa');
    }
  });

  it('should find location by postcode (LGA level)', () => {
    // 100275 is Alimosho default_code
    const location = findLocationByPostcode('100275');
    expect(location).not.toBeNull();
    if (location) {
      expect(location.state).toBe('Lagos');
      expect(location.lga).toBe('Alimosho');
    }
  });

  it('should return null for invalid postcode', () => {
    const location = findLocationByPostcode('000000');
    expect(location).toBeNull();
  });

  it('should get LGA by postcode', () => {
    const lga = getLgaByPostcode('240104');
    expect(lga).toBe('Asa');
  });

  it('should get State by postcode', () => {
    const state = getStateByPostcode('240104');
    expect(state).toBe('Kwara');
  });
});
