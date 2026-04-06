# 🇳🇬 @zheeno/9ja-postal-codes

[![npm version](https://img.shields.io/npm/v/@zheeno/9ja-postal-codes.svg)](https://www.npmjs.com/package/@zheeno/9ja-postal-codes)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]()

A modern, type-safe, and lightweight utility library for querying Nigerian postal codes, Local Government Areas (LGAs), and States.

---

## 🧐 The Problem

For years, developers building applications for the Nigerian market have struggled with a lack of standardized, easily accessible postal data. Address validation, shipping fee calculations, and location-based filtering were often built on manual lists or outdated spreadsheets.

**@zheeno/9ja-postal-codes** solves this by providing:
- **Centralized Data**: A single source of truth for Nigeria's 36 states + FCT.
- **Granular Precision**: Precise street-level postal codes for major residential and commercial hubs.
- **Developer Experience**: A smooth, typed API that works in both modern ESM and legacy CJS projects.

## ✨ Features

- **📍 Postcode Lookup**: Instantly find the State and LGA for any valid 6-digit Nigerian postal code.
- **🏛️ Comprehensive Coverage**: Includes all 774 Local Government Areas.
- **🏗️ Dual Support**: Seamlessly works with `import` or `require`.
- **💪 TypeScript Native**: Built with TS, providing full IntelliSense and type safety for your IDE.
- **⚡️ Zero Dependencies**: Ultra-fast and lightweight (data is bundled as efficient JSON).

---

## 🚀 Installation

Install via your favorite package manager:

```bash
# npm
npm install @zheeno/9ja-postal-codes

# yarn
yarn add @zheeno/9ja-postal-codes

# pnpm
pnpm add @zheeno/9ja-postal-codes
```

---

## 🛠️ Usage

### Modern JavaScript/TypeScript (ESM)
```typescript
import { getLgaByPostcode, getStates, findLocationByPostcode } from '@zheeno/9ja-postal-codes';

// 1. Find LGA from a postal code
const lga = getLgaByPostcode('240104'); 
console.log(lga); // 'Asa'

// 2. Comprehensive lookup
const location = findLocationByPostcode('100275');
// { state: 'Lagos', lga: 'Agege' }

// 3. List all states
const states = getStates();
```

### Legacy Node.js (CommonJS)
```javascript
const { getLgaByPostcode } = require('@zheeno/9ja-postal-codes');

const lga = getLgaByPostcode('101254'); 
console.log(lga); // 'Apapa'
```

---

## 📚 API Reference

### `getStates(): string[]`
Returns a list of all Nigerian States including the FCT.

### `getLgasByState(state: string): string[]`
Fetch all LGAs belonging to a specific state. Search is case-insensitive.
- `state`: The name of the state (e.g., 'Lagos', 'Kwara').

### `findLocationByPostcode(postcode: string): LocationInfo | null`
The most comprehensive lookup tool. Returns State and LGA for a given 6-digit code.
- `postcode`: A 6-digit string.

### `getLgaByPostcode(postcode: string): string | null`
Convenience helper to get just the LGA name from a postcode.

### `getStateByPostcode(postcode: string): string | null`
Convenience helper to get just the State name from a postcode.

### `getStreetsByLga(state: string, lga: string): Street[]`
Returns a list of streets and their specific postal codes within an LGA.

---

## 📐 Data Structure (TypeScript)

```typescript
export interface Street {
  street: string;
  code: string;
}

export interface LGA {
  name: string;
  default_code: string | null;
  streets: Street[];
}

export interface StateData {
  state: string;
  lgas: LGA[];
}
```

---

## 🤝 Contributing

Contributions are welcome! If you find a missing postal code or a typo in a street name:
1. Fork the repo.
2. Edit `nigeria_postal_codes.json`.
3. Submit a Pull Request.

## 📄 License

Distributed under the **MIT License**.

---

*Built with ❤️ for the Nigerian dev community.*
