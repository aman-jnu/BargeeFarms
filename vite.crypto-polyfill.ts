import { randomFillSync } from 'crypto';

if (typeof globalThis.crypto === 'undefined') {
  globalThis.crypto = {
    getRandomValues(array: NodeJS.ArrayBufferView) {
      randomFillSync(array);
      return array;
    },
  } as Crypto;
  // Optionally add stubs for subtle, randomUUID if needed
}

export default function cryptoPolyfill() {
  return {
    name: 'vite-plugin-crypto-polyfill',
    // No configResolved needed
  };
}
