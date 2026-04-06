import { getStates, getLgaByPostcode } from './dist/index.mjs';

console.log('States count:', getStates().length);
console.log('LGA for 240104:', getLgaByPostcode('240104'));
