// Polyfill Web Crypto getRandomValues using Node's crypto.randomFillSync
// This file is CommonJS and intended to be loaded with -r/--require
if (typeof globalThis.crypto === "undefined") {
  const { randomFillSync } = require('crypto');
  globalThis.crypto = {
    getRandomValues: (arr) => {
      if (!arr || typeof arr !== 'object' || typeof arr.length !== 'number') {
        throw new TypeError('expected typed array');
      }
      return randomFillSync(arr);
    }
  };
}
