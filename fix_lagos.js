const fs = require('fs');

const raw = fs.readFileSync('./nigeria_postal_codes.json', 'utf-8');
const data = JSON.parse(raw);

const nonLagos = data.filter(d => d.state !== 'Lagos');

// Map Lagos postal codes based on the NPM package we fetched. Since we only want to fix the state, we can provide generic streets or just the LGA names as streets if not available, OR try to load from the NPM package `nigeria-geo-core`. Wait, the prompt says "ensure that all the LGAs are covered and we have the correct postal codes".
// Let's create an array of all Lagos LGAs with their postal codes.
