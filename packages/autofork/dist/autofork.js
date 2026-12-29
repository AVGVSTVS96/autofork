#!/usr/bin/env node
import { createRequire } from "node:module";
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
var __require = /* @__PURE__ */ createRequire(import.meta.url);

// ../../node_modules/.bun/tweetnacl@1.0.3/node_modules/tweetnacl/nacl-fast.js
var require_nacl_fast = __commonJS(function(exports, module) {
  (function(nacl) {
    var gf = function(init) {
      var i, r = new Float64Array(16);
      if (init)
        for (i = 0;i < init.length; i++)
          r[i] = init[i];
      return r;
    };
    var randombytes = function() {
      throw new Error("no PRNG");
    };
    var _0 = new Uint8Array(16);
    var _9 = new Uint8Array(32);
    _9[0] = 9;
    var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
    function ts64(x, i, h, l) {
      x[i] = h >> 24 & 255;
      x[i + 1] = h >> 16 & 255;
      x[i + 2] = h >> 8 & 255;
      x[i + 3] = h & 255;
      x[i + 4] = l >> 24 & 255;
      x[i + 5] = l >> 16 & 255;
      x[i + 6] = l >> 8 & 255;
      x[i + 7] = l & 255;
    }
    function vn(x, xi, y, yi, n) {
      var i, d = 0;
      for (i = 0;i < n; i++)
        d |= x[xi + i] ^ y[yi + i];
      return (1 & d - 1 >>> 8) - 1;
    }
    function crypto_verify_16(x, xi, y, yi) {
      return vn(x, xi, y, yi, 16);
    }
    function crypto_verify_32(x, xi, y, yi) {
      return vn(x, xi, y, yi, 32);
    }
    function core_salsa20(o, p, k, c) {
      var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
      var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
      for (var i = 0;i < 20; i += 2) {
        u = x0 + x12 | 0;
        x4 ^= u << 7 | u >>> 32 - 7;
        u = x4 + x0 | 0;
        x8 ^= u << 9 | u >>> 32 - 9;
        u = x8 + x4 | 0;
        x12 ^= u << 13 | u >>> 32 - 13;
        u = x12 + x8 | 0;
        x0 ^= u << 18 | u >>> 32 - 18;
        u = x5 + x1 | 0;
        x9 ^= u << 7 | u >>> 32 - 7;
        u = x9 + x5 | 0;
        x13 ^= u << 9 | u >>> 32 - 9;
        u = x13 + x9 | 0;
        x1 ^= u << 13 | u >>> 32 - 13;
        u = x1 + x13 | 0;
        x5 ^= u << 18 | u >>> 32 - 18;
        u = x10 + x6 | 0;
        x14 ^= u << 7 | u >>> 32 - 7;
        u = x14 + x10 | 0;
        x2 ^= u << 9 | u >>> 32 - 9;
        u = x2 + x14 | 0;
        x6 ^= u << 13 | u >>> 32 - 13;
        u = x6 + x2 | 0;
        x10 ^= u << 18 | u >>> 32 - 18;
        u = x15 + x11 | 0;
        x3 ^= u << 7 | u >>> 32 - 7;
        u = x3 + x15 | 0;
        x7 ^= u << 9 | u >>> 32 - 9;
        u = x7 + x3 | 0;
        x11 ^= u << 13 | u >>> 32 - 13;
        u = x11 + x7 | 0;
        x15 ^= u << 18 | u >>> 32 - 18;
        u = x0 + x3 | 0;
        x1 ^= u << 7 | u >>> 32 - 7;
        u = x1 + x0 | 0;
        x2 ^= u << 9 | u >>> 32 - 9;
        u = x2 + x1 | 0;
        x3 ^= u << 13 | u >>> 32 - 13;
        u = x3 + x2 | 0;
        x0 ^= u << 18 | u >>> 32 - 18;
        u = x5 + x4 | 0;
        x6 ^= u << 7 | u >>> 32 - 7;
        u = x6 + x5 | 0;
        x7 ^= u << 9 | u >>> 32 - 9;
        u = x7 + x6 | 0;
        x4 ^= u << 13 | u >>> 32 - 13;
        u = x4 + x7 | 0;
        x5 ^= u << 18 | u >>> 32 - 18;
        u = x10 + x9 | 0;
        x11 ^= u << 7 | u >>> 32 - 7;
        u = x11 + x10 | 0;
        x8 ^= u << 9 | u >>> 32 - 9;
        u = x8 + x11 | 0;
        x9 ^= u << 13 | u >>> 32 - 13;
        u = x9 + x8 | 0;
        x10 ^= u << 18 | u >>> 32 - 18;
        u = x15 + x14 | 0;
        x12 ^= u << 7 | u >>> 32 - 7;
        u = x12 + x15 | 0;
        x13 ^= u << 9 | u >>> 32 - 9;
        u = x13 + x12 | 0;
        x14 ^= u << 13 | u >>> 32 - 13;
        u = x14 + x13 | 0;
        x15 ^= u << 18 | u >>> 32 - 18;
      }
      x0 = x0 + j0 | 0;
      x1 = x1 + j1 | 0;
      x2 = x2 + j2 | 0;
      x3 = x3 + j3 | 0;
      x4 = x4 + j4 | 0;
      x5 = x5 + j5 | 0;
      x6 = x6 + j6 | 0;
      x7 = x7 + j7 | 0;
      x8 = x8 + j8 | 0;
      x9 = x9 + j9 | 0;
      x10 = x10 + j10 | 0;
      x11 = x11 + j11 | 0;
      x12 = x12 + j12 | 0;
      x13 = x13 + j13 | 0;
      x14 = x14 + j14 | 0;
      x15 = x15 + j15 | 0;
      o[0] = x0 >>> 0 & 255;
      o[1] = x0 >>> 8 & 255;
      o[2] = x0 >>> 16 & 255;
      o[3] = x0 >>> 24 & 255;
      o[4] = x1 >>> 0 & 255;
      o[5] = x1 >>> 8 & 255;
      o[6] = x1 >>> 16 & 255;
      o[7] = x1 >>> 24 & 255;
      o[8] = x2 >>> 0 & 255;
      o[9] = x2 >>> 8 & 255;
      o[10] = x2 >>> 16 & 255;
      o[11] = x2 >>> 24 & 255;
      o[12] = x3 >>> 0 & 255;
      o[13] = x3 >>> 8 & 255;
      o[14] = x3 >>> 16 & 255;
      o[15] = x3 >>> 24 & 255;
      o[16] = x4 >>> 0 & 255;
      o[17] = x4 >>> 8 & 255;
      o[18] = x4 >>> 16 & 255;
      o[19] = x4 >>> 24 & 255;
      o[20] = x5 >>> 0 & 255;
      o[21] = x5 >>> 8 & 255;
      o[22] = x5 >>> 16 & 255;
      o[23] = x5 >>> 24 & 255;
      o[24] = x6 >>> 0 & 255;
      o[25] = x6 >>> 8 & 255;
      o[26] = x6 >>> 16 & 255;
      o[27] = x6 >>> 24 & 255;
      o[28] = x7 >>> 0 & 255;
      o[29] = x7 >>> 8 & 255;
      o[30] = x7 >>> 16 & 255;
      o[31] = x7 >>> 24 & 255;
      o[32] = x8 >>> 0 & 255;
      o[33] = x8 >>> 8 & 255;
      o[34] = x8 >>> 16 & 255;
      o[35] = x8 >>> 24 & 255;
      o[36] = x9 >>> 0 & 255;
      o[37] = x9 >>> 8 & 255;
      o[38] = x9 >>> 16 & 255;
      o[39] = x9 >>> 24 & 255;
      o[40] = x10 >>> 0 & 255;
      o[41] = x10 >>> 8 & 255;
      o[42] = x10 >>> 16 & 255;
      o[43] = x10 >>> 24 & 255;
      o[44] = x11 >>> 0 & 255;
      o[45] = x11 >>> 8 & 255;
      o[46] = x11 >>> 16 & 255;
      o[47] = x11 >>> 24 & 255;
      o[48] = x12 >>> 0 & 255;
      o[49] = x12 >>> 8 & 255;
      o[50] = x12 >>> 16 & 255;
      o[51] = x12 >>> 24 & 255;
      o[52] = x13 >>> 0 & 255;
      o[53] = x13 >>> 8 & 255;
      o[54] = x13 >>> 16 & 255;
      o[55] = x13 >>> 24 & 255;
      o[56] = x14 >>> 0 & 255;
      o[57] = x14 >>> 8 & 255;
      o[58] = x14 >>> 16 & 255;
      o[59] = x14 >>> 24 & 255;
      o[60] = x15 >>> 0 & 255;
      o[61] = x15 >>> 8 & 255;
      o[62] = x15 >>> 16 & 255;
      o[63] = x15 >>> 24 & 255;
    }
    function core_hsalsa20(o, p, k, c) {
      var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
      var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
      for (var i = 0;i < 20; i += 2) {
        u = x0 + x12 | 0;
        x4 ^= u << 7 | u >>> 32 - 7;
        u = x4 + x0 | 0;
        x8 ^= u << 9 | u >>> 32 - 9;
        u = x8 + x4 | 0;
        x12 ^= u << 13 | u >>> 32 - 13;
        u = x12 + x8 | 0;
        x0 ^= u << 18 | u >>> 32 - 18;
        u = x5 + x1 | 0;
        x9 ^= u << 7 | u >>> 32 - 7;
        u = x9 + x5 | 0;
        x13 ^= u << 9 | u >>> 32 - 9;
        u = x13 + x9 | 0;
        x1 ^= u << 13 | u >>> 32 - 13;
        u = x1 + x13 | 0;
        x5 ^= u << 18 | u >>> 32 - 18;
        u = x10 + x6 | 0;
        x14 ^= u << 7 | u >>> 32 - 7;
        u = x14 + x10 | 0;
        x2 ^= u << 9 | u >>> 32 - 9;
        u = x2 + x14 | 0;
        x6 ^= u << 13 | u >>> 32 - 13;
        u = x6 + x2 | 0;
        x10 ^= u << 18 | u >>> 32 - 18;
        u = x15 + x11 | 0;
        x3 ^= u << 7 | u >>> 32 - 7;
        u = x3 + x15 | 0;
        x7 ^= u << 9 | u >>> 32 - 9;
        u = x7 + x3 | 0;
        x11 ^= u << 13 | u >>> 32 - 13;
        u = x11 + x7 | 0;
        x15 ^= u << 18 | u >>> 32 - 18;
        u = x0 + x3 | 0;
        x1 ^= u << 7 | u >>> 32 - 7;
        u = x1 + x0 | 0;
        x2 ^= u << 9 | u >>> 32 - 9;
        u = x2 + x1 | 0;
        x3 ^= u << 13 | u >>> 32 - 13;
        u = x3 + x2 | 0;
        x0 ^= u << 18 | u >>> 32 - 18;
        u = x5 + x4 | 0;
        x6 ^= u << 7 | u >>> 32 - 7;
        u = x6 + x5 | 0;
        x7 ^= u << 9 | u >>> 32 - 9;
        u = x7 + x6 | 0;
        x4 ^= u << 13 | u >>> 32 - 13;
        u = x4 + x7 | 0;
        x5 ^= u << 18 | u >>> 32 - 18;
        u = x10 + x9 | 0;
        x11 ^= u << 7 | u >>> 32 - 7;
        u = x11 + x10 | 0;
        x8 ^= u << 9 | u >>> 32 - 9;
        u = x8 + x11 | 0;
        x9 ^= u << 13 | u >>> 32 - 13;
        u = x9 + x8 | 0;
        x10 ^= u << 18 | u >>> 32 - 18;
        u = x15 + x14 | 0;
        x12 ^= u << 7 | u >>> 32 - 7;
        u = x12 + x15 | 0;
        x13 ^= u << 9 | u >>> 32 - 9;
        u = x13 + x12 | 0;
        x14 ^= u << 13 | u >>> 32 - 13;
        u = x14 + x13 | 0;
        x15 ^= u << 18 | u >>> 32 - 18;
      }
      o[0] = x0 >>> 0 & 255;
      o[1] = x0 >>> 8 & 255;
      o[2] = x0 >>> 16 & 255;
      o[3] = x0 >>> 24 & 255;
      o[4] = x5 >>> 0 & 255;
      o[5] = x5 >>> 8 & 255;
      o[6] = x5 >>> 16 & 255;
      o[7] = x5 >>> 24 & 255;
      o[8] = x10 >>> 0 & 255;
      o[9] = x10 >>> 8 & 255;
      o[10] = x10 >>> 16 & 255;
      o[11] = x10 >>> 24 & 255;
      o[12] = x15 >>> 0 & 255;
      o[13] = x15 >>> 8 & 255;
      o[14] = x15 >>> 16 & 255;
      o[15] = x15 >>> 24 & 255;
      o[16] = x6 >>> 0 & 255;
      o[17] = x6 >>> 8 & 255;
      o[18] = x6 >>> 16 & 255;
      o[19] = x6 >>> 24 & 255;
      o[20] = x7 >>> 0 & 255;
      o[21] = x7 >>> 8 & 255;
      o[22] = x7 >>> 16 & 255;
      o[23] = x7 >>> 24 & 255;
      o[24] = x8 >>> 0 & 255;
      o[25] = x8 >>> 8 & 255;
      o[26] = x8 >>> 16 & 255;
      o[27] = x8 >>> 24 & 255;
      o[28] = x9 >>> 0 & 255;
      o[29] = x9 >>> 8 & 255;
      o[30] = x9 >>> 16 & 255;
      o[31] = x9 >>> 24 & 255;
    }
    function crypto_core_salsa20(out, inp, k, c) {
      core_salsa20(out, inp, k, c);
    }
    function crypto_core_hsalsa20(out, inp, k, c) {
      core_hsalsa20(out, inp, k, c);
    }
    var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
    function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
      var z = new Uint8Array(16), x = new Uint8Array(64);
      var u, i;
      for (i = 0;i < 16; i++)
        z[i] = 0;
      for (i = 0;i < 8; i++)
        z[i] = n[i];
      while (b >= 64) {
        crypto_core_salsa20(x, z, k, sigma);
        for (i = 0;i < 64; i++)
          c[cpos + i] = m[mpos + i] ^ x[i];
        u = 1;
        for (i = 8;i < 16; i++) {
          u = u + (z[i] & 255) | 0;
          z[i] = u & 255;
          u >>>= 8;
        }
        b -= 64;
        cpos += 64;
        mpos += 64;
      }
      if (b > 0) {
        crypto_core_salsa20(x, z, k, sigma);
        for (i = 0;i < b; i++)
          c[cpos + i] = m[mpos + i] ^ x[i];
      }
      return 0;
    }
    function crypto_stream_salsa20(c, cpos, b, n, k) {
      var z = new Uint8Array(16), x = new Uint8Array(64);
      var u, i;
      for (i = 0;i < 16; i++)
        z[i] = 0;
      for (i = 0;i < 8; i++)
        z[i] = n[i];
      while (b >= 64) {
        crypto_core_salsa20(x, z, k, sigma);
        for (i = 0;i < 64; i++)
          c[cpos + i] = x[i];
        u = 1;
        for (i = 8;i < 16; i++) {
          u = u + (z[i] & 255) | 0;
          z[i] = u & 255;
          u >>>= 8;
        }
        b -= 64;
        cpos += 64;
      }
      if (b > 0) {
        crypto_core_salsa20(x, z, k, sigma);
        for (i = 0;i < b; i++)
          c[cpos + i] = x[i];
      }
      return 0;
    }
    function crypto_stream(c, cpos, d, n, k) {
      var s = new Uint8Array(32);
      crypto_core_hsalsa20(s, n, k, sigma);
      var sn = new Uint8Array(8);
      for (var i = 0;i < 8; i++)
        sn[i] = n[i + 16];
      return crypto_stream_salsa20(c, cpos, d, sn, s);
    }
    function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
      var s = new Uint8Array(32);
      crypto_core_hsalsa20(s, n, k, sigma);
      var sn = new Uint8Array(8);
      for (var i = 0;i < 8; i++)
        sn[i] = n[i + 16];
      return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
    }
    var poly1305 = function(key) {
      this.buffer = new Uint8Array(16);
      this.r = new Uint16Array(10);
      this.h = new Uint16Array(10);
      this.pad = new Uint16Array(8);
      this.leftover = 0;
      this.fin = 0;
      var t0, t1, t2, t3, t4, t5, t6, t7;
      t0 = key[0] & 255 | (key[1] & 255) << 8;
      this.r[0] = t0 & 8191;
      t1 = key[2] & 255 | (key[3] & 255) << 8;
      this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
      t2 = key[4] & 255 | (key[5] & 255) << 8;
      this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
      t3 = key[6] & 255 | (key[7] & 255) << 8;
      this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
      t4 = key[8] & 255 | (key[9] & 255) << 8;
      this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
      this.r[5] = t4 >>> 1 & 8190;
      t5 = key[10] & 255 | (key[11] & 255) << 8;
      this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
      t6 = key[12] & 255 | (key[13] & 255) << 8;
      this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
      t7 = key[14] & 255 | (key[15] & 255) << 8;
      this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
      this.r[9] = t7 >>> 5 & 127;
      this.pad[0] = key[16] & 255 | (key[17] & 255) << 8;
      this.pad[1] = key[18] & 255 | (key[19] & 255) << 8;
      this.pad[2] = key[20] & 255 | (key[21] & 255) << 8;
      this.pad[3] = key[22] & 255 | (key[23] & 255) << 8;
      this.pad[4] = key[24] & 255 | (key[25] & 255) << 8;
      this.pad[5] = key[26] & 255 | (key[27] & 255) << 8;
      this.pad[6] = key[28] & 255 | (key[29] & 255) << 8;
      this.pad[7] = key[30] & 255 | (key[31] & 255) << 8;
    };
    poly1305.prototype.blocks = function(m, mpos, bytes) {
      var hibit = this.fin ? 0 : 1 << 11;
      var t0, t1, t2, t3, t4, t5, t6, t7, c;
      var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
      var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
      var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
      while (bytes >= 16) {
        t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
        h0 += t0 & 8191;
        t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
        h1 += (t0 >>> 13 | t1 << 3) & 8191;
        t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
        h2 += (t1 >>> 10 | t2 << 6) & 8191;
        t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
        h3 += (t2 >>> 7 | t3 << 9) & 8191;
        t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
        h4 += (t3 >>> 4 | t4 << 12) & 8191;
        h5 += t4 >>> 1 & 8191;
        t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
        h6 += (t4 >>> 14 | t5 << 2) & 8191;
        t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
        h7 += (t5 >>> 11 | t6 << 5) & 8191;
        t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
        h8 += (t6 >>> 8 | t7 << 8) & 8191;
        h9 += t7 >>> 5 | hibit;
        c = 0;
        d0 = c;
        d0 += h0 * r0;
        d0 += h1 * (5 * r9);
        d0 += h2 * (5 * r8);
        d0 += h3 * (5 * r7);
        d0 += h4 * (5 * r6);
        c = d0 >>> 13;
        d0 &= 8191;
        d0 += h5 * (5 * r5);
        d0 += h6 * (5 * r4);
        d0 += h7 * (5 * r3);
        d0 += h8 * (5 * r2);
        d0 += h9 * (5 * r1);
        c += d0 >>> 13;
        d0 &= 8191;
        d1 = c;
        d1 += h0 * r1;
        d1 += h1 * r0;
        d1 += h2 * (5 * r9);
        d1 += h3 * (5 * r8);
        d1 += h4 * (5 * r7);
        c = d1 >>> 13;
        d1 &= 8191;
        d1 += h5 * (5 * r6);
        d1 += h6 * (5 * r5);
        d1 += h7 * (5 * r4);
        d1 += h8 * (5 * r3);
        d1 += h9 * (5 * r2);
        c += d1 >>> 13;
        d1 &= 8191;
        d2 = c;
        d2 += h0 * r2;
        d2 += h1 * r1;
        d2 += h2 * r0;
        d2 += h3 * (5 * r9);
        d2 += h4 * (5 * r8);
        c = d2 >>> 13;
        d2 &= 8191;
        d2 += h5 * (5 * r7);
        d2 += h6 * (5 * r6);
        d2 += h7 * (5 * r5);
        d2 += h8 * (5 * r4);
        d2 += h9 * (5 * r3);
        c += d2 >>> 13;
        d2 &= 8191;
        d3 = c;
        d3 += h0 * r3;
        d3 += h1 * r2;
        d3 += h2 * r1;
        d3 += h3 * r0;
        d3 += h4 * (5 * r9);
        c = d3 >>> 13;
        d3 &= 8191;
        d3 += h5 * (5 * r8);
        d3 += h6 * (5 * r7);
        d3 += h7 * (5 * r6);
        d3 += h8 * (5 * r5);
        d3 += h9 * (5 * r4);
        c += d3 >>> 13;
        d3 &= 8191;
        d4 = c;
        d4 += h0 * r4;
        d4 += h1 * r3;
        d4 += h2 * r2;
        d4 += h3 * r1;
        d4 += h4 * r0;
        c = d4 >>> 13;
        d4 &= 8191;
        d4 += h5 * (5 * r9);
        d4 += h6 * (5 * r8);
        d4 += h7 * (5 * r7);
        d4 += h8 * (5 * r6);
        d4 += h9 * (5 * r5);
        c += d4 >>> 13;
        d4 &= 8191;
        d5 = c;
        d5 += h0 * r5;
        d5 += h1 * r4;
        d5 += h2 * r3;
        d5 += h3 * r2;
        d5 += h4 * r1;
        c = d5 >>> 13;
        d5 &= 8191;
        d5 += h5 * r0;
        d5 += h6 * (5 * r9);
        d5 += h7 * (5 * r8);
        d5 += h8 * (5 * r7);
        d5 += h9 * (5 * r6);
        c += d5 >>> 13;
        d5 &= 8191;
        d6 = c;
        d6 += h0 * r6;
        d6 += h1 * r5;
        d6 += h2 * r4;
        d6 += h3 * r3;
        d6 += h4 * r2;
        c = d6 >>> 13;
        d6 &= 8191;
        d6 += h5 * r1;
        d6 += h6 * r0;
        d6 += h7 * (5 * r9);
        d6 += h8 * (5 * r8);
        d6 += h9 * (5 * r7);
        c += d6 >>> 13;
        d6 &= 8191;
        d7 = c;
        d7 += h0 * r7;
        d7 += h1 * r6;
        d7 += h2 * r5;
        d7 += h3 * r4;
        d7 += h4 * r3;
        c = d7 >>> 13;
        d7 &= 8191;
        d7 += h5 * r2;
        d7 += h6 * r1;
        d7 += h7 * r0;
        d7 += h8 * (5 * r9);
        d7 += h9 * (5 * r8);
        c += d7 >>> 13;
        d7 &= 8191;
        d8 = c;
        d8 += h0 * r8;
        d8 += h1 * r7;
        d8 += h2 * r6;
        d8 += h3 * r5;
        d8 += h4 * r4;
        c = d8 >>> 13;
        d8 &= 8191;
        d8 += h5 * r3;
        d8 += h6 * r2;
        d8 += h7 * r1;
        d8 += h8 * r0;
        d8 += h9 * (5 * r9);
        c += d8 >>> 13;
        d8 &= 8191;
        d9 = c;
        d9 += h0 * r9;
        d9 += h1 * r8;
        d9 += h2 * r7;
        d9 += h3 * r6;
        d9 += h4 * r5;
        c = d9 >>> 13;
        d9 &= 8191;
        d9 += h5 * r4;
        d9 += h6 * r3;
        d9 += h7 * r2;
        d9 += h8 * r1;
        d9 += h9 * r0;
        c += d9 >>> 13;
        d9 &= 8191;
        c = (c << 2) + c | 0;
        c = c + d0 | 0;
        d0 = c & 8191;
        c = c >>> 13;
        d1 += c;
        h0 = d0;
        h1 = d1;
        h2 = d2;
        h3 = d3;
        h4 = d4;
        h5 = d5;
        h6 = d6;
        h7 = d7;
        h8 = d8;
        h9 = d9;
        mpos += 16;
        bytes -= 16;
      }
      this.h[0] = h0;
      this.h[1] = h1;
      this.h[2] = h2;
      this.h[3] = h3;
      this.h[4] = h4;
      this.h[5] = h5;
      this.h[6] = h6;
      this.h[7] = h7;
      this.h[8] = h8;
      this.h[9] = h9;
    };
    poly1305.prototype.finish = function(mac, macpos) {
      var g = new Uint16Array(10);
      var c, mask, f, i;
      if (this.leftover) {
        i = this.leftover;
        this.buffer[i++] = 1;
        for (;i < 16; i++)
          this.buffer[i] = 0;
        this.fin = 1;
        this.blocks(this.buffer, 0, 16);
      }
      c = this.h[1] >>> 13;
      this.h[1] &= 8191;
      for (i = 2;i < 10; i++) {
        this.h[i] += c;
        c = this.h[i] >>> 13;
        this.h[i] &= 8191;
      }
      this.h[0] += c * 5;
      c = this.h[0] >>> 13;
      this.h[0] &= 8191;
      this.h[1] += c;
      c = this.h[1] >>> 13;
      this.h[1] &= 8191;
      this.h[2] += c;
      g[0] = this.h[0] + 5;
      c = g[0] >>> 13;
      g[0] &= 8191;
      for (i = 1;i < 10; i++) {
        g[i] = this.h[i] + c;
        c = g[i] >>> 13;
        g[i] &= 8191;
      }
      g[9] -= 1 << 13;
      mask = (c ^ 1) - 1;
      for (i = 0;i < 10; i++)
        g[i] &= mask;
      mask = ~mask;
      for (i = 0;i < 10; i++)
        this.h[i] = this.h[i] & mask | g[i];
      this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
      this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
      this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
      this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
      this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
      this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
      this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
      this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
      f = this.h[0] + this.pad[0];
      this.h[0] = f & 65535;
      for (i = 1;i < 8; i++) {
        f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
        this.h[i] = f & 65535;
      }
      mac[macpos + 0] = this.h[0] >>> 0 & 255;
      mac[macpos + 1] = this.h[0] >>> 8 & 255;
      mac[macpos + 2] = this.h[1] >>> 0 & 255;
      mac[macpos + 3] = this.h[1] >>> 8 & 255;
      mac[macpos + 4] = this.h[2] >>> 0 & 255;
      mac[macpos + 5] = this.h[2] >>> 8 & 255;
      mac[macpos + 6] = this.h[3] >>> 0 & 255;
      mac[macpos + 7] = this.h[3] >>> 8 & 255;
      mac[macpos + 8] = this.h[4] >>> 0 & 255;
      mac[macpos + 9] = this.h[4] >>> 8 & 255;
      mac[macpos + 10] = this.h[5] >>> 0 & 255;
      mac[macpos + 11] = this.h[5] >>> 8 & 255;
      mac[macpos + 12] = this.h[6] >>> 0 & 255;
      mac[macpos + 13] = this.h[6] >>> 8 & 255;
      mac[macpos + 14] = this.h[7] >>> 0 & 255;
      mac[macpos + 15] = this.h[7] >>> 8 & 255;
    };
    poly1305.prototype.update = function(m, mpos, bytes) {
      var i, want;
      if (this.leftover) {
        want = 16 - this.leftover;
        if (want > bytes)
          want = bytes;
        for (i = 0;i < want; i++)
          this.buffer[this.leftover + i] = m[mpos + i];
        bytes -= want;
        mpos += want;
        this.leftover += want;
        if (this.leftover < 16)
          return;
        this.blocks(this.buffer, 0, 16);
        this.leftover = 0;
      }
      if (bytes >= 16) {
        want = bytes - bytes % 16;
        this.blocks(m, mpos, want);
        mpos += want;
        bytes -= want;
      }
      if (bytes) {
        for (i = 0;i < bytes; i++)
          this.buffer[this.leftover + i] = m[mpos + i];
        this.leftover += bytes;
      }
    };
    function crypto_onetimeauth(out, outpos, m, mpos, n, k) {
      var s = new poly1305(k);
      s.update(m, mpos, n);
      s.finish(out, outpos);
      return 0;
    }
    function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
      var x = new Uint8Array(16);
      crypto_onetimeauth(x, 0, m, mpos, n, k);
      return crypto_verify_16(h, hpos, x, 0);
    }
    function crypto_secretbox(c, m, d, n, k) {
      var i;
      if (d < 32)
        return -1;
      crypto_stream_xor(c, 0, m, 0, d, n, k);
      crypto_onetimeauth(c, 16, c, 32, d - 32, c);
      for (i = 0;i < 16; i++)
        c[i] = 0;
      return 0;
    }
    function crypto_secretbox_open(m, c, d, n, k) {
      var i;
      var x = new Uint8Array(32);
      if (d < 32)
        return -1;
      crypto_stream(x, 0, 32, n, k);
      if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0)
        return -1;
      crypto_stream_xor(m, 0, c, 0, d, n, k);
      for (i = 0;i < 32; i++)
        m[i] = 0;
      return 0;
    }
    function set25519(r, a) {
      var i;
      for (i = 0;i < 16; i++)
        r[i] = a[i] | 0;
    }
    function car25519(o) {
      var i, v, c = 1;
      for (i = 0;i < 16; i++) {
        v = o[i] + c + 65535;
        c = Math.floor(v / 65536);
        o[i] = v - c * 65536;
      }
      o[0] += c - 1 + 37 * (c - 1);
    }
    function sel25519(p, q, b) {
      var t, c = ~(b - 1);
      for (var i = 0;i < 16; i++) {
        t = c & (p[i] ^ q[i]);
        p[i] ^= t;
        q[i] ^= t;
      }
    }
    function pack25519(o, n) {
      var i, j, b;
      var m = gf(), t = gf();
      for (i = 0;i < 16; i++)
        t[i] = n[i];
      car25519(t);
      car25519(t);
      car25519(t);
      for (j = 0;j < 2; j++) {
        m[0] = t[0] - 65517;
        for (i = 1;i < 15; i++) {
          m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
          m[i - 1] &= 65535;
        }
        m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
        b = m[15] >> 16 & 1;
        m[14] &= 65535;
        sel25519(t, m, 1 - b);
      }
      for (i = 0;i < 16; i++) {
        o[2 * i] = t[i] & 255;
        o[2 * i + 1] = t[i] >> 8;
      }
    }
    function neq25519(a, b) {
      var c = new Uint8Array(32), d = new Uint8Array(32);
      pack25519(c, a);
      pack25519(d, b);
      return crypto_verify_32(c, 0, d, 0);
    }
    function par25519(a) {
      var d = new Uint8Array(32);
      pack25519(d, a);
      return d[0] & 1;
    }
    function unpack25519(o, n) {
      var i;
      for (i = 0;i < 16; i++)
        o[i] = n[2 * i] + (n[2 * i + 1] << 8);
      o[15] &= 32767;
    }
    function A(o, a, b) {
      for (var i = 0;i < 16; i++)
        o[i] = a[i] + b[i];
    }
    function Z(o, a, b) {
      for (var i = 0;i < 16; i++)
        o[i] = a[i] - b[i];
    }
    function M(o, a, b) {
      var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
      v = a[0];
      t0 += v * b0;
      t1 += v * b1;
      t2 += v * b2;
      t3 += v * b3;
      t4 += v * b4;
      t5 += v * b5;
      t6 += v * b6;
      t7 += v * b7;
      t8 += v * b8;
      t9 += v * b9;
      t10 += v * b10;
      t11 += v * b11;
      t12 += v * b12;
      t13 += v * b13;
      t14 += v * b14;
      t15 += v * b15;
      v = a[1];
      t1 += v * b0;
      t2 += v * b1;
      t3 += v * b2;
      t4 += v * b3;
      t5 += v * b4;
      t6 += v * b5;
      t7 += v * b6;
      t8 += v * b7;
      t9 += v * b8;
      t10 += v * b9;
      t11 += v * b10;
      t12 += v * b11;
      t13 += v * b12;
      t14 += v * b13;
      t15 += v * b14;
      t16 += v * b15;
      v = a[2];
      t2 += v * b0;
      t3 += v * b1;
      t4 += v * b2;
      t5 += v * b3;
      t6 += v * b4;
      t7 += v * b5;
      t8 += v * b6;
      t9 += v * b7;
      t10 += v * b8;
      t11 += v * b9;
      t12 += v * b10;
      t13 += v * b11;
      t14 += v * b12;
      t15 += v * b13;
      t16 += v * b14;
      t17 += v * b15;
      v = a[3];
      t3 += v * b0;
      t4 += v * b1;
      t5 += v * b2;
      t6 += v * b3;
      t7 += v * b4;
      t8 += v * b5;
      t9 += v * b6;
      t10 += v * b7;
      t11 += v * b8;
      t12 += v * b9;
      t13 += v * b10;
      t14 += v * b11;
      t15 += v * b12;
      t16 += v * b13;
      t17 += v * b14;
      t18 += v * b15;
      v = a[4];
      t4 += v * b0;
      t5 += v * b1;
      t6 += v * b2;
      t7 += v * b3;
      t8 += v * b4;
      t9 += v * b5;
      t10 += v * b6;
      t11 += v * b7;
      t12 += v * b8;
      t13 += v * b9;
      t14 += v * b10;
      t15 += v * b11;
      t16 += v * b12;
      t17 += v * b13;
      t18 += v * b14;
      t19 += v * b15;
      v = a[5];
      t5 += v * b0;
      t6 += v * b1;
      t7 += v * b2;
      t8 += v * b3;
      t9 += v * b4;
      t10 += v * b5;
      t11 += v * b6;
      t12 += v * b7;
      t13 += v * b8;
      t14 += v * b9;
      t15 += v * b10;
      t16 += v * b11;
      t17 += v * b12;
      t18 += v * b13;
      t19 += v * b14;
      t20 += v * b15;
      v = a[6];
      t6 += v * b0;
      t7 += v * b1;
      t8 += v * b2;
      t9 += v * b3;
      t10 += v * b4;
      t11 += v * b5;
      t12 += v * b6;
      t13 += v * b7;
      t14 += v * b8;
      t15 += v * b9;
      t16 += v * b10;
      t17 += v * b11;
      t18 += v * b12;
      t19 += v * b13;
      t20 += v * b14;
      t21 += v * b15;
      v = a[7];
      t7 += v * b0;
      t8 += v * b1;
      t9 += v * b2;
      t10 += v * b3;
      t11 += v * b4;
      t12 += v * b5;
      t13 += v * b6;
      t14 += v * b7;
      t15 += v * b8;
      t16 += v * b9;
      t17 += v * b10;
      t18 += v * b11;
      t19 += v * b12;
      t20 += v * b13;
      t21 += v * b14;
      t22 += v * b15;
      v = a[8];
      t8 += v * b0;
      t9 += v * b1;
      t10 += v * b2;
      t11 += v * b3;
      t12 += v * b4;
      t13 += v * b5;
      t14 += v * b6;
      t15 += v * b7;
      t16 += v * b8;
      t17 += v * b9;
      t18 += v * b10;
      t19 += v * b11;
      t20 += v * b12;
      t21 += v * b13;
      t22 += v * b14;
      t23 += v * b15;
      v = a[9];
      t9 += v * b0;
      t10 += v * b1;
      t11 += v * b2;
      t12 += v * b3;
      t13 += v * b4;
      t14 += v * b5;
      t15 += v * b6;
      t16 += v * b7;
      t17 += v * b8;
      t18 += v * b9;
      t19 += v * b10;
      t20 += v * b11;
      t21 += v * b12;
      t22 += v * b13;
      t23 += v * b14;
      t24 += v * b15;
      v = a[10];
      t10 += v * b0;
      t11 += v * b1;
      t12 += v * b2;
      t13 += v * b3;
      t14 += v * b4;
      t15 += v * b5;
      t16 += v * b6;
      t17 += v * b7;
      t18 += v * b8;
      t19 += v * b9;
      t20 += v * b10;
      t21 += v * b11;
      t22 += v * b12;
      t23 += v * b13;
      t24 += v * b14;
      t25 += v * b15;
      v = a[11];
      t11 += v * b0;
      t12 += v * b1;
      t13 += v * b2;
      t14 += v * b3;
      t15 += v * b4;
      t16 += v * b5;
      t17 += v * b6;
      t18 += v * b7;
      t19 += v * b8;
      t20 += v * b9;
      t21 += v * b10;
      t22 += v * b11;
      t23 += v * b12;
      t24 += v * b13;
      t25 += v * b14;
      t26 += v * b15;
      v = a[12];
      t12 += v * b0;
      t13 += v * b1;
      t14 += v * b2;
      t15 += v * b3;
      t16 += v * b4;
      t17 += v * b5;
      t18 += v * b6;
      t19 += v * b7;
      t20 += v * b8;
      t21 += v * b9;
      t22 += v * b10;
      t23 += v * b11;
      t24 += v * b12;
      t25 += v * b13;
      t26 += v * b14;
      t27 += v * b15;
      v = a[13];
      t13 += v * b0;
      t14 += v * b1;
      t15 += v * b2;
      t16 += v * b3;
      t17 += v * b4;
      t18 += v * b5;
      t19 += v * b6;
      t20 += v * b7;
      t21 += v * b8;
      t22 += v * b9;
      t23 += v * b10;
      t24 += v * b11;
      t25 += v * b12;
      t26 += v * b13;
      t27 += v * b14;
      t28 += v * b15;
      v = a[14];
      t14 += v * b0;
      t15 += v * b1;
      t16 += v * b2;
      t17 += v * b3;
      t18 += v * b4;
      t19 += v * b5;
      t20 += v * b6;
      t21 += v * b7;
      t22 += v * b8;
      t23 += v * b9;
      t24 += v * b10;
      t25 += v * b11;
      t26 += v * b12;
      t27 += v * b13;
      t28 += v * b14;
      t29 += v * b15;
      v = a[15];
      t15 += v * b0;
      t16 += v * b1;
      t17 += v * b2;
      t18 += v * b3;
      t19 += v * b4;
      t20 += v * b5;
      t21 += v * b6;
      t22 += v * b7;
      t23 += v * b8;
      t24 += v * b9;
      t25 += v * b10;
      t26 += v * b11;
      t27 += v * b12;
      t28 += v * b13;
      t29 += v * b14;
      t30 += v * b15;
      t0 += 38 * t16;
      t1 += 38 * t17;
      t2 += 38 * t18;
      t3 += 38 * t19;
      t4 += 38 * t20;
      t5 += 38 * t21;
      t6 += 38 * t22;
      t7 += 38 * t23;
      t8 += 38 * t24;
      t9 += 38 * t25;
      t10 += 38 * t26;
      t11 += 38 * t27;
      t12 += 38 * t28;
      t13 += 38 * t29;
      t14 += 38 * t30;
      c = 1;
      v = t0 + c + 65535;
      c = Math.floor(v / 65536);
      t0 = v - c * 65536;
      v = t1 + c + 65535;
      c = Math.floor(v / 65536);
      t1 = v - c * 65536;
      v = t2 + c + 65535;
      c = Math.floor(v / 65536);
      t2 = v - c * 65536;
      v = t3 + c + 65535;
      c = Math.floor(v / 65536);
      t3 = v - c * 65536;
      v = t4 + c + 65535;
      c = Math.floor(v / 65536);
      t4 = v - c * 65536;
      v = t5 + c + 65535;
      c = Math.floor(v / 65536);
      t5 = v - c * 65536;
      v = t6 + c + 65535;
      c = Math.floor(v / 65536);
      t6 = v - c * 65536;
      v = t7 + c + 65535;
      c = Math.floor(v / 65536);
      t7 = v - c * 65536;
      v = t8 + c + 65535;
      c = Math.floor(v / 65536);
      t8 = v - c * 65536;
      v = t9 + c + 65535;
      c = Math.floor(v / 65536);
      t9 = v - c * 65536;
      v = t10 + c + 65535;
      c = Math.floor(v / 65536);
      t10 = v - c * 65536;
      v = t11 + c + 65535;
      c = Math.floor(v / 65536);
      t11 = v - c * 65536;
      v = t12 + c + 65535;
      c = Math.floor(v / 65536);
      t12 = v - c * 65536;
      v = t13 + c + 65535;
      c = Math.floor(v / 65536);
      t13 = v - c * 65536;
      v = t14 + c + 65535;
      c = Math.floor(v / 65536);
      t14 = v - c * 65536;
      v = t15 + c + 65535;
      c = Math.floor(v / 65536);
      t15 = v - c * 65536;
      t0 += c - 1 + 37 * (c - 1);
      c = 1;
      v = t0 + c + 65535;
      c = Math.floor(v / 65536);
      t0 = v - c * 65536;
      v = t1 + c + 65535;
      c = Math.floor(v / 65536);
      t1 = v - c * 65536;
      v = t2 + c + 65535;
      c = Math.floor(v / 65536);
      t2 = v - c * 65536;
      v = t3 + c + 65535;
      c = Math.floor(v / 65536);
      t3 = v - c * 65536;
      v = t4 + c + 65535;
      c = Math.floor(v / 65536);
      t4 = v - c * 65536;
      v = t5 + c + 65535;
      c = Math.floor(v / 65536);
      t5 = v - c * 65536;
      v = t6 + c + 65535;
      c = Math.floor(v / 65536);
      t6 = v - c * 65536;
      v = t7 + c + 65535;
      c = Math.floor(v / 65536);
      t7 = v - c * 65536;
      v = t8 + c + 65535;
      c = Math.floor(v / 65536);
      t8 = v - c * 65536;
      v = t9 + c + 65535;
      c = Math.floor(v / 65536);
      t9 = v - c * 65536;
      v = t10 + c + 65535;
      c = Math.floor(v / 65536);
      t10 = v - c * 65536;
      v = t11 + c + 65535;
      c = Math.floor(v / 65536);
      t11 = v - c * 65536;
      v = t12 + c + 65535;
      c = Math.floor(v / 65536);
      t12 = v - c * 65536;
      v = t13 + c + 65535;
      c = Math.floor(v / 65536);
      t13 = v - c * 65536;
      v = t14 + c + 65535;
      c = Math.floor(v / 65536);
      t14 = v - c * 65536;
      v = t15 + c + 65535;
      c = Math.floor(v / 65536);
      t15 = v - c * 65536;
      t0 += c - 1 + 37 * (c - 1);
      o[0] = t0;
      o[1] = t1;
      o[2] = t2;
      o[3] = t3;
      o[4] = t4;
      o[5] = t5;
      o[6] = t6;
      o[7] = t7;
      o[8] = t8;
      o[9] = t9;
      o[10] = t10;
      o[11] = t11;
      o[12] = t12;
      o[13] = t13;
      o[14] = t14;
      o[15] = t15;
    }
    function S(o, a) {
      M(o, a, a);
    }
    function inv25519(o, i) {
      var c = gf();
      var a;
      for (a = 0;a < 16; a++)
        c[a] = i[a];
      for (a = 253;a >= 0; a--) {
        S(c, c);
        if (a !== 2 && a !== 4)
          M(c, c, i);
      }
      for (a = 0;a < 16; a++)
        o[a] = c[a];
    }
    function pow2523(o, i) {
      var c = gf();
      var a;
      for (a = 0;a < 16; a++)
        c[a] = i[a];
      for (a = 250;a >= 0; a--) {
        S(c, c);
        if (a !== 1)
          M(c, c, i);
      }
      for (a = 0;a < 16; a++)
        o[a] = c[a];
    }
    function crypto_scalarmult(q, n, p) {
      var z = new Uint8Array(32);
      var x = new Float64Array(80), r, i;
      var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
      for (i = 0;i < 31; i++)
        z[i] = n[i];
      z[31] = n[31] & 127 | 64;
      z[0] &= 248;
      unpack25519(x, p);
      for (i = 0;i < 16; i++) {
        b[i] = x[i];
        d[i] = a[i] = c[i] = 0;
      }
      a[0] = d[0] = 1;
      for (i = 254;i >= 0; --i) {
        r = z[i >>> 3] >>> (i & 7) & 1;
        sel25519(a, b, r);
        sel25519(c, d, r);
        A(e, a, c);
        Z(a, a, c);
        A(c, b, d);
        Z(b, b, d);
        S(d, e);
        S(f, a);
        M(a, c, a);
        M(c, b, e);
        A(e, a, c);
        Z(a, a, c);
        S(b, a);
        Z(c, d, f);
        M(a, c, _121665);
        A(a, a, d);
        M(c, c, a);
        M(a, d, f);
        M(d, b, x);
        S(b, e);
        sel25519(a, b, r);
        sel25519(c, d, r);
      }
      for (i = 0;i < 16; i++) {
        x[i + 16] = a[i];
        x[i + 32] = c[i];
        x[i + 48] = b[i];
        x[i + 64] = d[i];
      }
      var x32 = x.subarray(32);
      var x16 = x.subarray(16);
      inv25519(x32, x32);
      M(x16, x16, x32);
      pack25519(q, x16);
      return 0;
    }
    function crypto_scalarmult_base(q, n) {
      return crypto_scalarmult(q, n, _9);
    }
    function crypto_box_keypair(y, x) {
      randombytes(x, 32);
      return crypto_scalarmult_base(y, x);
    }
    function crypto_box_beforenm(k, y, x) {
      var s = new Uint8Array(32);
      crypto_scalarmult(s, x, y);
      return crypto_core_hsalsa20(k, _0, s, sigma);
    }
    var crypto_box_afternm = crypto_secretbox;
    var crypto_box_open_afternm = crypto_secretbox_open;
    function crypto_box(c, m, d, n, y, x) {
      var k = new Uint8Array(32);
      crypto_box_beforenm(k, y, x);
      return crypto_box_afternm(c, m, d, n, k);
    }
    function crypto_box_open(m, c, d, n, y, x) {
      var k = new Uint8Array(32);
      crypto_box_beforenm(k, y, x);
      return crypto_box_open_afternm(m, c, d, n, k);
    }
    var K = [
      1116352408,
      3609767458,
      1899447441,
      602891725,
      3049323471,
      3964484399,
      3921009573,
      2173295548,
      961987163,
      4081628472,
      1508970993,
      3053834265,
      2453635748,
      2937671579,
      2870763221,
      3664609560,
      3624381080,
      2734883394,
      310598401,
      1164996542,
      607225278,
      1323610764,
      1426881987,
      3590304994,
      1925078388,
      4068182383,
      2162078206,
      991336113,
      2614888103,
      633803317,
      3248222580,
      3479774868,
      3835390401,
      2666613458,
      4022224774,
      944711139,
      264347078,
      2341262773,
      604807628,
      2007800933,
      770255983,
      1495990901,
      1249150122,
      1856431235,
      1555081692,
      3175218132,
      1996064986,
      2198950837,
      2554220882,
      3999719339,
      2821834349,
      766784016,
      2952996808,
      2566594879,
      3210313671,
      3203337956,
      3336571891,
      1034457026,
      3584528711,
      2466948901,
      113926993,
      3758326383,
      338241895,
      168717936,
      666307205,
      1188179964,
      773529912,
      1546045734,
      1294757372,
      1522805485,
      1396182291,
      2643833823,
      1695183700,
      2343527390,
      1986661051,
      1014477480,
      2177026350,
      1206759142,
      2456956037,
      344077627,
      2730485921,
      1290863460,
      2820302411,
      3158454273,
      3259730800,
      3505952657,
      3345764771,
      106217008,
      3516065817,
      3606008344,
      3600352804,
      1432725776,
      4094571909,
      1467031594,
      275423344,
      851169720,
      430227734,
      3100823752,
      506948616,
      1363258195,
      659060556,
      3750685593,
      883997877,
      3785050280,
      958139571,
      3318307427,
      1322822218,
      3812723403,
      1537002063,
      2003034995,
      1747873779,
      3602036899,
      1955562222,
      1575990012,
      2024104815,
      1125592928,
      2227730452,
      2716904306,
      2361852424,
      442776044,
      2428436474,
      593698344,
      2756734187,
      3733110249,
      3204031479,
      2999351573,
      3329325298,
      3815920427,
      3391569614,
      3928383900,
      3515267271,
      566280711,
      3940187606,
      3454069534,
      4118630271,
      4000239992,
      116418474,
      1914138554,
      174292421,
      2731055270,
      289380356,
      3203993006,
      460393269,
      320620315,
      685471733,
      587496836,
      852142971,
      1086792851,
      1017036298,
      365543100,
      1126000580,
      2618297676,
      1288033470,
      3409855158,
      1501505948,
      4234509866,
      1607167915,
      987167468,
      1816402316,
      1246189591
    ];
    function crypto_hashblocks_hl(hh, hl, m, n) {
      var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
      var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
      var pos = 0;
      while (n >= 128) {
        for (i = 0;i < 16; i++) {
          j = 8 * i + pos;
          wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
          wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
        }
        for (i = 0;i < 80; i++) {
          bh0 = ah0;
          bh1 = ah1;
          bh2 = ah2;
          bh3 = ah3;
          bh4 = ah4;
          bh5 = ah5;
          bh6 = ah6;
          bh7 = ah7;
          bl0 = al0;
          bl1 = al1;
          bl2 = al2;
          bl3 = al3;
          bl4 = al4;
          bl5 = al5;
          bl6 = al6;
          bl7 = al7;
          h = ah7;
          l = al7;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
          l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          h = ah4 & ah5 ^ ~ah4 & ah6;
          l = al4 & al5 ^ ~al4 & al6;
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          h = K[i * 2];
          l = K[i * 2 + 1];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          h = wh[i % 16];
          l = wl[i % 16];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          th = c & 65535 | d << 16;
          tl = a & 65535 | b << 16;
          h = th;
          l = tl;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
          l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
          l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          bh7 = c & 65535 | d << 16;
          bl7 = a & 65535 | b << 16;
          h = bh3;
          l = bl3;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = th;
          l = tl;
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          bh3 = c & 65535 | d << 16;
          bl3 = a & 65535 | b << 16;
          ah1 = bh0;
          ah2 = bh1;
          ah3 = bh2;
          ah4 = bh3;
          ah5 = bh4;
          ah6 = bh5;
          ah7 = bh6;
          ah0 = bh7;
          al1 = bl0;
          al2 = bl1;
          al3 = bl2;
          al4 = bl3;
          al5 = bl4;
          al6 = bl5;
          al7 = bl6;
          al0 = bl7;
          if (i % 16 === 15) {
            for (j = 0;j < 16; j++) {
              h = wh[j];
              l = wl[j];
              a = l & 65535;
              b = l >>> 16;
              c = h & 65535;
              d = h >>> 16;
              h = wh[(j + 9) % 16];
              l = wl[(j + 9) % 16];
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              th = wh[(j + 1) % 16];
              tl = wl[(j + 1) % 16];
              h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
              l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              th = wh[(j + 14) % 16];
              tl = wl[(j + 14) % 16];
              h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
              l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
              a += l & 65535;
              b += l >>> 16;
              c += h & 65535;
              d += h >>> 16;
              b += a >>> 16;
              c += b >>> 16;
              d += c >>> 16;
              wh[j] = c & 65535 | d << 16;
              wl[j] = a & 65535 | b << 16;
            }
          }
        }
        h = ah0;
        l = al0;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[0];
        l = hl[0];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[0] = ah0 = c & 65535 | d << 16;
        hl[0] = al0 = a & 65535 | b << 16;
        h = ah1;
        l = al1;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[1];
        l = hl[1];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[1] = ah1 = c & 65535 | d << 16;
        hl[1] = al1 = a & 65535 | b << 16;
        h = ah2;
        l = al2;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[2];
        l = hl[2];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[2] = ah2 = c & 65535 | d << 16;
        hl[2] = al2 = a & 65535 | b << 16;
        h = ah3;
        l = al3;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[3];
        l = hl[3];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[3] = ah3 = c & 65535 | d << 16;
        hl[3] = al3 = a & 65535 | b << 16;
        h = ah4;
        l = al4;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[4];
        l = hl[4];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[4] = ah4 = c & 65535 | d << 16;
        hl[4] = al4 = a & 65535 | b << 16;
        h = ah5;
        l = al5;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[5];
        l = hl[5];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[5] = ah5 = c & 65535 | d << 16;
        hl[5] = al5 = a & 65535 | b << 16;
        h = ah6;
        l = al6;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[6];
        l = hl[6];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[6] = ah6 = c & 65535 | d << 16;
        hl[6] = al6 = a & 65535 | b << 16;
        h = ah7;
        l = al7;
        a = l & 65535;
        b = l >>> 16;
        c = h & 65535;
        d = h >>> 16;
        h = hh[7];
        l = hl[7];
        a += l & 65535;
        b += l >>> 16;
        c += h & 65535;
        d += h >>> 16;
        b += a >>> 16;
        c += b >>> 16;
        d += c >>> 16;
        hh[7] = ah7 = c & 65535 | d << 16;
        hl[7] = al7 = a & 65535 | b << 16;
        pos += 128;
        n -= 128;
      }
      return n;
    }
    function crypto_hash(out, m, n) {
      var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
      hh[0] = 1779033703;
      hh[1] = 3144134277;
      hh[2] = 1013904242;
      hh[3] = 2773480762;
      hh[4] = 1359893119;
      hh[5] = 2600822924;
      hh[6] = 528734635;
      hh[7] = 1541459225;
      hl[0] = 4089235720;
      hl[1] = 2227873595;
      hl[2] = 4271175723;
      hl[3] = 1595750129;
      hl[4] = 2917565137;
      hl[5] = 725511199;
      hl[6] = 4215389547;
      hl[7] = 327033209;
      crypto_hashblocks_hl(hh, hl, m, n);
      n %= 128;
      for (i = 0;i < n; i++)
        x[i] = m[b - n + i];
      x[n] = 128;
      n = 256 - 128 * (n < 112 ? 1 : 0);
      x[n - 9] = 0;
      ts64(x, n - 8, b / 536870912 | 0, b << 3);
      crypto_hashblocks_hl(hh, hl, x, n);
      for (i = 0;i < 8; i++)
        ts64(out, 8 * i, hh[i], hl[i]);
      return 0;
    }
    function add(p, q) {
      var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
      Z(a, p[1], p[0]);
      Z(t, q[1], q[0]);
      M(a, a, t);
      A(b, p[0], p[1]);
      A(t, q[0], q[1]);
      M(b, b, t);
      M(c, p[3], q[3]);
      M(c, c, D2);
      M(d, p[2], q[2]);
      A(d, d, d);
      Z(e, b, a);
      Z(f, d, c);
      A(g, d, c);
      A(h, b, a);
      M(p[0], e, f);
      M(p[1], h, g);
      M(p[2], g, f);
      M(p[3], e, h);
    }
    function cswap(p, q, b) {
      var i;
      for (i = 0;i < 4; i++) {
        sel25519(p[i], q[i], b);
      }
    }
    function pack(r, p) {
      var tx = gf(), ty = gf(), zi = gf();
      inv25519(zi, p[2]);
      M(tx, p[0], zi);
      M(ty, p[1], zi);
      pack25519(r, ty);
      r[31] ^= par25519(tx) << 7;
    }
    function scalarmult(p, q, s) {
      var b, i;
      set25519(p[0], gf0);
      set25519(p[1], gf1);
      set25519(p[2], gf1);
      set25519(p[3], gf0);
      for (i = 255;i >= 0; --i) {
        b = s[i / 8 | 0] >> (i & 7) & 1;
        cswap(p, q, b);
        add(q, p);
        add(p, p);
        cswap(p, q, b);
      }
    }
    function scalarbase(p, s) {
      var q = [gf(), gf(), gf(), gf()];
      set25519(q[0], X);
      set25519(q[1], Y);
      set25519(q[2], gf1);
      M(q[3], X, Y);
      scalarmult(p, q, s);
    }
    function crypto_sign_keypair(pk, sk, seeded) {
      var d = new Uint8Array(64);
      var p = [gf(), gf(), gf(), gf()];
      var i;
      if (!seeded)
        randombytes(sk, 32);
      crypto_hash(d, sk, 32);
      d[0] &= 248;
      d[31] &= 127;
      d[31] |= 64;
      scalarbase(p, d);
      pack(pk, p);
      for (i = 0;i < 32; i++)
        sk[i + 32] = pk[i];
      return 0;
    }
    var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
    function modL(r, x) {
      var carry, i, j, k;
      for (i = 63;i >= 32; --i) {
        carry = 0;
        for (j = i - 32, k = i - 12;j < k; ++j) {
          x[j] += carry - 16 * x[i] * L[j - (i - 32)];
          carry = Math.floor((x[j] + 128) / 256);
          x[j] -= carry * 256;
        }
        x[j] += carry;
        x[i] = 0;
      }
      carry = 0;
      for (j = 0;j < 32; j++) {
        x[j] += carry - (x[31] >> 4) * L[j];
        carry = x[j] >> 8;
        x[j] &= 255;
      }
      for (j = 0;j < 32; j++)
        x[j] -= carry * L[j];
      for (i = 0;i < 32; i++) {
        x[i + 1] += x[i] >> 8;
        r[i] = x[i] & 255;
      }
    }
    function reduce(r) {
      var x = new Float64Array(64), i;
      for (i = 0;i < 64; i++)
        x[i] = r[i];
      for (i = 0;i < 64; i++)
        r[i] = 0;
      modL(r, x);
    }
    function crypto_sign(sm, m, n, sk) {
      var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
      var i, j, x = new Float64Array(64);
      var p = [gf(), gf(), gf(), gf()];
      crypto_hash(d, sk, 32);
      d[0] &= 248;
      d[31] &= 127;
      d[31] |= 64;
      var smlen = n + 64;
      for (i = 0;i < n; i++)
        sm[64 + i] = m[i];
      for (i = 0;i < 32; i++)
        sm[32 + i] = d[32 + i];
      crypto_hash(r, sm.subarray(32), n + 32);
      reduce(r);
      scalarbase(p, r);
      pack(sm, p);
      for (i = 32;i < 64; i++)
        sm[i] = sk[i];
      crypto_hash(h, sm, n + 64);
      reduce(h);
      for (i = 0;i < 64; i++)
        x[i] = 0;
      for (i = 0;i < 32; i++)
        x[i] = r[i];
      for (i = 0;i < 32; i++) {
        for (j = 0;j < 32; j++) {
          x[i + j] += h[i] * d[j];
        }
      }
      modL(sm.subarray(32), x);
      return smlen;
    }
    function unpackneg(r, p) {
      var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
      set25519(r[2], gf1);
      unpack25519(r[1], p);
      S(num, r[1]);
      M(den, num, D);
      Z(num, num, r[2]);
      A(den, r[2], den);
      S(den2, den);
      S(den4, den2);
      M(den6, den4, den2);
      M(t, den6, num);
      M(t, t, den);
      pow2523(t, t);
      M(t, t, num);
      M(t, t, den);
      M(t, t, den);
      M(r[0], t, den);
      S(chk, r[0]);
      M(chk, chk, den);
      if (neq25519(chk, num))
        M(r[0], r[0], I);
      S(chk, r[0]);
      M(chk, chk, den);
      if (neq25519(chk, num))
        return -1;
      if (par25519(r[0]) === p[31] >> 7)
        Z(r[0], gf0, r[0]);
      M(r[3], r[0], r[1]);
      return 0;
    }
    function crypto_sign_open(m, sm, n, pk) {
      var i;
      var t = new Uint8Array(32), h = new Uint8Array(64);
      var p = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
      if (n < 64)
        return -1;
      if (unpackneg(q, pk))
        return -1;
      for (i = 0;i < n; i++)
        m[i] = sm[i];
      for (i = 0;i < 32; i++)
        m[i + 32] = pk[i];
      crypto_hash(h, m, n);
      reduce(h);
      scalarmult(p, q, h);
      scalarbase(q, sm.subarray(32));
      add(p, q);
      pack(t, p);
      n -= 64;
      if (crypto_verify_32(sm, 0, t, 0)) {
        for (i = 0;i < n; i++)
          m[i] = 0;
        return -1;
      }
      for (i = 0;i < n; i++)
        m[i] = sm[i + 64];
      return n;
    }
    var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
    nacl.lowlevel = {
      crypto_core_hsalsa20,
      crypto_stream_xor,
      crypto_stream,
      crypto_stream_salsa20_xor,
      crypto_stream_salsa20,
      crypto_onetimeauth,
      crypto_onetimeauth_verify,
      crypto_verify_16,
      crypto_verify_32,
      crypto_secretbox,
      crypto_secretbox_open,
      crypto_scalarmult,
      crypto_scalarmult_base,
      crypto_box_beforenm,
      crypto_box_afternm,
      crypto_box,
      crypto_box_open,
      crypto_box_keypair,
      crypto_hash,
      crypto_sign,
      crypto_sign_keypair,
      crypto_sign_open,
      crypto_secretbox_KEYBYTES,
      crypto_secretbox_NONCEBYTES,
      crypto_secretbox_ZEROBYTES,
      crypto_secretbox_BOXZEROBYTES,
      crypto_scalarmult_BYTES,
      crypto_scalarmult_SCALARBYTES,
      crypto_box_PUBLICKEYBYTES,
      crypto_box_SECRETKEYBYTES,
      crypto_box_BEFORENMBYTES,
      crypto_box_NONCEBYTES,
      crypto_box_ZEROBYTES,
      crypto_box_BOXZEROBYTES,
      crypto_sign_BYTES,
      crypto_sign_PUBLICKEYBYTES,
      crypto_sign_SECRETKEYBYTES,
      crypto_sign_SEEDBYTES,
      crypto_hash_BYTES,
      gf,
      D,
      L,
      pack25519,
      unpack25519,
      M,
      A,
      S,
      Z,
      pow2523,
      add,
      set25519,
      modL,
      scalarmult,
      scalarbase
    };
    function checkLengths(k, n) {
      if (k.length !== crypto_secretbox_KEYBYTES)
        throw new Error("bad key size");
      if (n.length !== crypto_secretbox_NONCEBYTES)
        throw new Error("bad nonce size");
    }
    function checkBoxLengths(pk, sk) {
      if (pk.length !== crypto_box_PUBLICKEYBYTES)
        throw new Error("bad public key size");
      if (sk.length !== crypto_box_SECRETKEYBYTES)
        throw new Error("bad secret key size");
    }
    function checkArrayTypes() {
      for (var i = 0;i < arguments.length; i++) {
        if (!(arguments[i] instanceof Uint8Array))
          throw new TypeError("unexpected type, use Uint8Array");
      }
    }
    function cleanup(arr) {
      for (var i = 0;i < arr.length; i++)
        arr[i] = 0;
    }
    nacl.randomBytes = function(n) {
      var b = new Uint8Array(n);
      randombytes(b, n);
      return b;
    };
    nacl.secretbox = function(msg, nonce, key) {
      checkArrayTypes(msg, nonce, key);
      checkLengths(key, nonce);
      var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
      var c = new Uint8Array(m.length);
      for (var i = 0;i < msg.length; i++)
        m[i + crypto_secretbox_ZEROBYTES] = msg[i];
      crypto_secretbox(c, m, m.length, nonce, key);
      return c.subarray(crypto_secretbox_BOXZEROBYTES);
    };
    nacl.secretbox.open = function(box, nonce, key) {
      checkArrayTypes(box, nonce, key);
      checkLengths(key, nonce);
      var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
      var m = new Uint8Array(c.length);
      for (var i = 0;i < box.length; i++)
        c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
      if (c.length < 32)
        return null;
      if (crypto_secretbox_open(m, c, c.length, nonce, key) !== 0)
        return null;
      return m.subarray(crypto_secretbox_ZEROBYTES);
    };
    nacl.secretbox.keyLength = crypto_secretbox_KEYBYTES;
    nacl.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
    nacl.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
    nacl.scalarMult = function(n, p) {
      checkArrayTypes(n, p);
      if (n.length !== crypto_scalarmult_SCALARBYTES)
        throw new Error("bad n size");
      if (p.length !== crypto_scalarmult_BYTES)
        throw new Error("bad p size");
      var q = new Uint8Array(crypto_scalarmult_BYTES);
      crypto_scalarmult(q, n, p);
      return q;
    };
    nacl.scalarMult.base = function(n) {
      checkArrayTypes(n);
      if (n.length !== crypto_scalarmult_SCALARBYTES)
        throw new Error("bad n size");
      var q = new Uint8Array(crypto_scalarmult_BYTES);
      crypto_scalarmult_base(q, n);
      return q;
    };
    nacl.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
    nacl.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
    nacl.box = function(msg, nonce, publicKey, secretKey) {
      var k = nacl.box.before(publicKey, secretKey);
      return nacl.secretbox(msg, nonce, k);
    };
    nacl.box.before = function(publicKey, secretKey) {
      checkArrayTypes(publicKey, secretKey);
      checkBoxLengths(publicKey, secretKey);
      var k = new Uint8Array(crypto_box_BEFORENMBYTES);
      crypto_box_beforenm(k, publicKey, secretKey);
      return k;
    };
    nacl.box.after = nacl.secretbox;
    nacl.box.open = function(msg, nonce, publicKey, secretKey) {
      var k = nacl.box.before(publicKey, secretKey);
      return nacl.secretbox.open(msg, nonce, k);
    };
    nacl.box.open.after = nacl.secretbox.open;
    nacl.box.keyPair = function() {
      var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
      var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
      crypto_box_keypair(pk, sk);
      return { publicKey: pk, secretKey: sk };
    };
    nacl.box.keyPair.fromSecretKey = function(secretKey) {
      checkArrayTypes(secretKey);
      if (secretKey.length !== crypto_box_SECRETKEYBYTES)
        throw new Error("bad secret key size");
      var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
      crypto_scalarmult_base(pk, secretKey);
      return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
    };
    nacl.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
    nacl.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
    nacl.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
    nacl.box.nonceLength = crypto_box_NONCEBYTES;
    nacl.box.overheadLength = nacl.secretbox.overheadLength;
    nacl.sign = function(msg, secretKey) {
      checkArrayTypes(msg, secretKey);
      if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
        throw new Error("bad secret key size");
      var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
      crypto_sign(signedMsg, msg, msg.length, secretKey);
      return signedMsg;
    };
    nacl.sign.open = function(signedMsg, publicKey) {
      checkArrayTypes(signedMsg, publicKey);
      if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
        throw new Error("bad public key size");
      var tmp = new Uint8Array(signedMsg.length);
      var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
      if (mlen < 0)
        return null;
      var m = new Uint8Array(mlen);
      for (var i = 0;i < m.length; i++)
        m[i] = tmp[i];
      return m;
    };
    nacl.sign.detached = function(msg, secretKey) {
      var signedMsg = nacl.sign(msg, secretKey);
      var sig = new Uint8Array(crypto_sign_BYTES);
      for (var i = 0;i < sig.length; i++)
        sig[i] = signedMsg[i];
      return sig;
    };
    nacl.sign.detached.verify = function(msg, sig, publicKey) {
      checkArrayTypes(msg, sig, publicKey);
      if (sig.length !== crypto_sign_BYTES)
        throw new Error("bad signature size");
      if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
        throw new Error("bad public key size");
      var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
      var m = new Uint8Array(crypto_sign_BYTES + msg.length);
      var i;
      for (i = 0;i < crypto_sign_BYTES; i++)
        sm[i] = sig[i];
      for (i = 0;i < msg.length; i++)
        sm[i + crypto_sign_BYTES] = msg[i];
      return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
    };
    nacl.sign.keyPair = function() {
      var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
      var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
      crypto_sign_keypair(pk, sk);
      return { publicKey: pk, secretKey: sk };
    };
    nacl.sign.keyPair.fromSecretKey = function(secretKey) {
      checkArrayTypes(secretKey);
      if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
        throw new Error("bad secret key size");
      var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
      for (var i = 0;i < pk.length; i++)
        pk[i] = secretKey[32 + i];
      return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
    };
    nacl.sign.keyPair.fromSeed = function(seed) {
      checkArrayTypes(seed);
      if (seed.length !== crypto_sign_SEEDBYTES)
        throw new Error("bad seed size");
      var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
      var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
      for (var i = 0;i < 32; i++)
        sk[i] = seed[i];
      crypto_sign_keypair(pk, sk, true);
      return { publicKey: pk, secretKey: sk };
    };
    nacl.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
    nacl.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
    nacl.sign.seedLength = crypto_sign_SEEDBYTES;
    nacl.sign.signatureLength = crypto_sign_BYTES;
    nacl.hash = function(msg) {
      checkArrayTypes(msg);
      var h = new Uint8Array(crypto_hash_BYTES);
      crypto_hash(h, msg, msg.length);
      return h;
    };
    nacl.hash.hashLength = crypto_hash_BYTES;
    nacl.verify = function(x, y) {
      checkArrayTypes(x, y);
      if (x.length === 0 || y.length === 0)
        return false;
      if (x.length !== y.length)
        return false;
      return vn(x, 0, y, 0, x.length) === 0 ? true : false;
    };
    nacl.setPRNG = function(fn) {
      randombytes = fn;
    };
    (function() {
      var crypto2 = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
      if (crypto2 && crypto2.getRandomValues) {
        var QUOTA = 65536;
        nacl.setPRNG(function(x, n) {
          var i, v = new Uint8Array(n);
          for (i = 0;i < n; i += QUOTA) {
            crypto2.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
          }
          for (i = 0;i < n; i++)
            x[i] = v[i];
          cleanup(v);
        });
      } else if (true) {
        crypto2 = __require("crypto");
        if (crypto2 && crypto2.randomBytes) {
          nacl.setPRNG(function(x, n) {
            var i, v = crypto2.randomBytes(n);
            for (i = 0;i < n; i++)
              x[i] = v[i];
            cleanup(v);
          });
        }
      }
    })();
  })(typeof module !== "undefined" && exports ? exports : self.nacl = self.nacl || {});
});

// src/cli/chatgpt.ts
import { spawnSync as spawnSync2 } from "node:child_process";
import { randomUUID as randomUUID2 } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync as writeFileSync2 } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import path from "node:path";

// src/chatgpt/oauth.ts
import { createHash, randomBytes } from "node:crypto";

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/buffer_utils.js
var encoder = new TextEncoder;
var decoder = new TextDecoder;
var strictDecoder = new TextDecoder("utf-8", { fatal: true });
var UINT32_RANGE = 2 ** 32;
function concat(...buffers) {
  const size = buffers.reduce((acc, { length }) => acc + length, 0), buf = new Uint8Array(size);
  let i = 0;
  for (const buffer of buffers)
    buf.set(buffer, i), i += buffer.length;
  return buf;
}
var NON_ASCII = /[^\x00-\x7f]/;
function encode(string) {
  if (typeof string == "string" && string.length >= 128) {
    if (NON_ASCII.test(string))
      throw new TypeError("non-ASCII string encountered in encode()");
    return encoder.encode(string);
  }
  const bytes = new Uint8Array(string.length);
  for (let i = 0;i < string.length; i++) {
    const code = string.charCodeAt(i);
    if (code > 127)
      throw new TypeError("non-ASCII string encountered in encode()");
    bytes[i] = code;
  }
  return bytes;
}
function decodeBase64(encoded, url = false) {
  if (Uint8Array.fromBase64)
    return Uint8Array.fromBase64(encoded, { alphabet: url ? "base64url" : "base64" });
  if (url) {
    if (encoded.includes("+") || encoded.includes("/"))
      throw new TypeError("Invalid base64url");
    encoded = encoded.replace(/-/g, "+").replace(/_/g, "/");
  }
  const binary = atob(encoded), bytes = new Uint8Array(binary.length);
  for (let i = 0;i < binary.length; i++)
    bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/util/errors.js
class JOSEError extends Error {
  static code = "ERR_JOSE_GENERIC";
  code = "ERR_JOSE_GENERIC";
  constructor(message, options) {
    super(message, options), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
  }
}

class JWTClaimValidationFailed extends JOSEError {
  static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
  code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
  claim;
  reason;
  payload;
  constructor(message, payload, claim = "unspecified", reason = "unspecified") {
    super(message, { cause: { claim, reason, payload } }), this.claim = claim, this.reason = reason, this.payload = payload;
  }
}

class JWTExpired extends JOSEError {
  static code = "ERR_JWT_EXPIRED";
  code = "ERR_JWT_EXPIRED";
  claim;
  reason;
  payload;
  constructor(message, payload, claim = "unspecified", reason = "unspecified") {
    super(message, { cause: { claim, reason, payload } }), this.claim = claim, this.reason = reason, this.payload = payload;
  }
}

class JOSEAlgNotAllowed extends JOSEError {
  static code = "ERR_JOSE_ALG_NOT_ALLOWED";
  code = "ERR_JOSE_ALG_NOT_ALLOWED";
}

class JOSENotSupported extends JOSEError {
  static code = "ERR_JOSE_NOT_SUPPORTED";
  code = "ERR_JOSE_NOT_SUPPORTED";
}
class JWSInvalid extends JOSEError {
  static code = "ERR_JWS_INVALID";
  code = "ERR_JWS_INVALID";
}

class JWTInvalid extends JOSEError {
  static code = "ERR_JWT_INVALID";
  code = "ERR_JWT_INVALID";
}
class JWKSInvalid extends JOSEError {
  static code = "ERR_JWKS_INVALID";
  code = "ERR_JWKS_INVALID";
}

class JWKSNoMatchingKey extends JOSEError {
  static code = "ERR_JWKS_NO_MATCHING_KEY";
  code = "ERR_JWKS_NO_MATCHING_KEY";
  constructor(message = "no applicable key found in the JSON Web Key Set", options) {
    super(message, options);
  }
}

class JWKSMultipleMatchingKeys extends JOSEError {
  [Symbol.asyncIterator] = async function* () {};
  static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
  code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
  constructor(message = "multiple matching keys found in the JSON Web Key Set", options) {
    super(message, options);
  }
}

class JWKSTimeout extends JOSEError {
  static code = "ERR_JWKS_TIMEOUT";
  code = "ERR_JWKS_TIMEOUT";
  constructor(message = "request timed out", options) {
    super(message, options);
  }
}

class JWSSignatureVerificationFailed extends JOSEError {
  static code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
  code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
  constructor(message = "signature verification failed", options) {
    super(message, options);
  }
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/util/base64url.js
var invalid = "The input to be decoded is not correctly encoded.";
function decode(input) {
  try {
    return decodeBase64(typeof input == "string" ? input : decoder.decode(input), true);
  } catch (cause) {
    throw new TypeError(invalid, { cause });
  }
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/validate.js
function isObject(input) {
  if (typeof input != "object" || input === null || Object.prototype.toString.call(input) !== "[object Object]")
    return false;
  const prototype = Object.getPrototypeOf(input);
  return prototype === null || Object.getPrototypeOf(prototype) === null;
}
function isJwkSet(input) {
  return isObject(input) && Array.isArray(input.keys) && Array.from(input.keys).every(isObject);
}
function isDisjoint(...headers) {
  const parameters = /* @__PURE__ */ new Set;
  for (const header of headers)
    if (header)
      for (const parameter of Object.keys(header)) {
        if (parameters.has(parameter))
          return false;
        parameters.add(parameter);
      }
  return true;
}
function decodeBase64url(value, label, ErrorClass) {
  try {
    return decode(value);
  } catch (cause) {
    throw new ErrorClass(`Failed to base64url decode the ${label}`, { cause });
  }
}
function encodeAsciiMember(value, label, ErrorClass) {
  try {
    return encode(value);
  } catch (cause) {
    throw new ErrorClass(`The ${label} is not a valid base64url string`, { cause });
  }
}
function parseJoseHeader(encodedProtectedHeader, ErrorClass, message) {
  let parsed;
  try {
    parsed = JSON.parse(strictDecoder.decode(decode(encodedProtectedHeader)));
  } catch (cause) {
    throw new ErrorClass(message, { cause });
  }
  if (!isObject(parsed))
    throw new ErrorClass(message);
  return parsed;
}
var JWS_RECOGNIZED = { __proto__: null, b64: true };
function validateAlgorithms(option, algorithms) {
  if (algorithms !== undefined && (!Array.isArray(algorithms) || algorithms.some((s) => typeof s != "string")))
    throw new TypeError(`"${option}" option must be an array of strings`);
  return algorithms === undefined ? undefined : new Set(algorithms);
}
function validateCrit(Err, recognizedDefault, recognizedOption, protectedHeader, joseHeader) {
  if (joseHeader.crit !== undefined && protectedHeader?.crit === undefined)
    throw new Err('"crit" (Critical) Header Parameter MUST be integrity protected');
  if (!protectedHeader || protectedHeader.crit === undefined)
    return [];
  if (!Array.isArray(protectedHeader.crit) || protectedHeader.crit.length === 0 || protectedHeader.crit.some((input) => typeof input != "string" || input.length === 0))
    throw new Err('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
  const recognized = recognizedOption === undefined ? recognizedDefault : { __proto__: null, ...recognizedOption, ...recognizedDefault };
  for (const parameter of protectedHeader.crit) {
    if (!(parameter in recognized))
      throw new JOSENotSupported(`Extension Header Parameter "${parameter}" is not recognized`);
    if (!Object.hasOwn(joseHeader, parameter) || joseHeader[parameter] === undefined)
      throw new Err(`Extension Header Parameter "${parameter}" is missing`);
    if (recognized[parameter] && (!Object.hasOwn(protectedHeader, parameter) || protectedHeader[parameter] === undefined))
      throw new Err(`Extension Header Parameter "${parameter}" MUST be integrity protected`);
  }
  return protectedHeader.crit;
}
function validateB64(protectedHeader, extensions) {
  if (extensions.includes("b64")) {
    const b64 = protectedHeader.b64;
    if (typeof b64 != "boolean")
      throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
    return b64;
  }
  return true;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/key.js
var tag = (key) => key[Symbol.toStringTag];
var jwkMatchesOp = (entry, key, usage) => {
  const { alg } = entry;
  if (key.use !== undefined) {
    const expected = usage === "sign" || usage === "verify" ? "sig" : "enc";
    if (key.use !== expected)
      throw new TypeError(`Invalid key for this operation, its "use" must be "${expected}" when present`);
  }
  if (key.kty === "AKP" && key.alg === undefined)
    throw new TypeError('missing "alg" (Algorithm) Parameter value');
  if (key.alg !== undefined && key.alg !== alg)
    throw new TypeError(`Invalid key for this operation, its "alg" must be "${alg}" when present`);
  if (Array.isArray(key.key_ops)) {
    const expectedKeyOp = usage === "encrypt" || usage === "decrypt" ? entry.ops?.[usage === "encrypt" ? 0 : 1] : usage;
    if (expectedKeyOp && !key.key_ops.includes(expectedKeyOp))
      throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${expectedKeyOp}" when present`);
  }
};
async function prepareKey(entry, key, usage) {
  const { alg, secret } = entry, requiresPrivateKey = usage === "decrypt" || usage === "sign";
  if (secret && key instanceof Uint8Array)
    return key;
  let normalized, keyObject;
  if (isObject(key)) {
    if (normalized = normalizeJwk(key), typeof normalized.kty != "string")
      throw invalidKeyType(alg, key, secret);
    if (!(secret ? normalized.kty === "oct" && typeof normalized.k == "string" : normalized.kty !== "oct" && (requiresPrivateKey ? normalized.kty === "AKP" && typeof normalized.priv == "string" || typeof normalized.d == "string" : normalized.d === undefined && normalized.priv === undefined)))
      throw new TypeError(secret ? 'JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present' : `JSON Web Key for this operation must be a ${requiresPrivateKey ? "private" : "public"} JWK`);
    if (jwkMatchesOp(entry, normalized, usage), normalized.kty === "oct")
      return decode(normalized.k);
    if (!Object.isFrozen(key)) {
      const { key_ops } = key;
      Array.isArray(key_ops) && Object.freeze(key_ops), Object.freeze(key);
    }
  } else {
    if (!isKeyLike(key))
      throw invalidKeyType(alg, key, secret);
    const expectedType = secret ? "secret" : requiresPrivateKey ? "private" : "public";
    if (key.type !== expectedType && (secret || ["secret", "public", "private"].includes(key.type)))
      throw new TypeError(`${tag(key)} instances must be of type "${expectedType}" for the ${alg} algorithm`);
    if (isCryptoKey(key))
      return key;
    if (keyObject = key, keyObject.type === "secret")
      return keyObject.export();
  }
  cache ||= /* @__PURE__ */ new WeakMap;
  const cacheKey = key;
  let cached = cache.get(cacheKey);
  if (cached?.[alg])
    return cached[alg];
  if (cached || cache.set(cacheKey, cached = {}), keyObject && typeof keyObject.toCryptoKey == "function") {
    const isPublic = keyObject.type === "public", crv = nist[keyObject.asymmetricKeyDetails?.namedCurve], params = entry.resolve?.({ crv, asymmetricKeyType: keyObject.asymmetricKeyType }) ?? entry.subtle;
    return cached[alg] = keyObject.toCryptoKey(params, isPublic, entry.usages[isPublic ? 0 : 1]);
  }
  return normalized ??= keyObject.export({ format: "jwk" }), normalized.alg = alg, cached[alg] = await jwkToKey(entry, normalized);
}
var cache;
var nist = {
  __proto__: null,
  prime256v1: "P-256",
  secp384r1: "P-384",
  secp521r1: "P-521"
};
var isCryptoKey = (key) => {
  if (key?.[Symbol.toStringTag] === "CryptoKey")
    return true;
  try {
    return key instanceof CryptoKey;
  } catch {
    return false;
  }
};
var isKeyObject = (key) => key?.[Symbol.toStringTag] === "KeyObject";
var isKeyLike = (key) => isCryptoKey(key) || isKeyObject(key);
function message(msg, actual, ...types) {
  if (types.length > 2) {
    const last = types.pop();
    msg += `one of type ${types.join(", ")}, or ${last}.`;
  } else
    types.length === 2 ? msg += `one of type ${types[0]} or ${types[1]}.` : msg += `of type ${types[0]}.`;
  return actual == null ? msg += ` Received ${actual}` : typeof actual == "function" && actual.name ? msg += ` Received function ${actual.name}` : typeof actual == "object" && actual != null && actual.constructor?.name && (msg += ` Received an instance of ${actual.constructor.name}`), msg;
}
function invalidKeyType(alg, actual, secret) {
  const types = ["CryptoKey", "KeyObject", "JSON Web Key"];
  return secret && types.push("Uint8Array"), new TypeError(message(`Key for the ${alg} algorithm must be `, actual, ...types));
}
var unusable = (name, prop = "algorithm.name") => new TypeError(`CryptoKey does not support this operation, its ${prop} must be ${name}`);
function checkUsage(key, usage) {
  if (usage && !key.usages.includes(usage))
    throw new TypeError(`CryptoKey does not support this operation, its usages must include ${usage}.`);
}
function checkModulusLength(alg, key) {
  const { modulusLength } = key.algorithm;
  if (typeof modulusLength != "number" || modulusLength < 2048)
    throw new TypeError(`${alg} requires key modulusLength to be 2048 bits or larger`);
}
function checkCryptoKey(key, expected, usage) {
  const algorithm = key.algorithm;
  if (algorithm.name !== expected.name)
    throw unusable(expected.name);
  if (expected.hash && algorithm.hash?.name !== expected.hash)
    throw unusable(expected.hash, "algorithm.hash");
  if (expected.namedCurve && algorithm.namedCurve !== expected.namedCurve)
    throw unusable(expected.namedCurve, "algorithm.namedCurve");
  if (expected.length !== undefined && algorithm.length !== expected.length)
    throw unusable(expected.length, "algorithm.length");
  checkUsage(key, usage);
}
function snapshotJwk(jwk) {
  return { __proto__: null, ...jwk };
}
function normalizeJwk(jwk) {
  const normalized = snapshotJwk(jwk);
  if (normalized.ext !== undefined && typeof normalized.ext != "boolean")
    throw new TypeError('"ext" (Extractable) Parameter must be a boolean');
  if (normalized.key_ops !== undefined) {
    const value = normalized.key_ops, keyOps = Array.isArray(value) ? [...value] : undefined;
    if (!keyOps || keyOps.some((operation) => typeof operation != "string") || new Set(keyOps).size !== keyOps.length)
      throw new TypeError('"key_ops" (Key Operations) Parameter must be an array of unique strings');
    normalized.key_ops = keyOps;
  }
  return normalized;
}
async function jwkToKey(entry, jwk, extractable) {
  if (!entry.kty.includes(jwk.kty))
    throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
  const algorithm = entry.resolve?.({ kty: jwk.kty, crv: jwk.crv }) ?? entry.subtle, isPrivate = !!(jwk.d || jwk.priv), keyData = { ...jwk, ext: extractable ?? jwk.ext };
  return keyData.kty !== "AKP" && delete keyData.alg, delete keyData.use, crypto.subtle.importKey("jwk", keyData, algorithm, keyData.ext ?? !isPrivate, jwk.key_ops ?? entry.usages[isPrivate ? 1 : 0]);
}
async function rawKey(key, expected, usage, extractable = false) {
  return key instanceof Uint8Array && (key = await crypto.subtle.importKey("raw", key, expected, extractable, [usage])), checkCryptoKey(key, expected, usage), key;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/key_descriptor.js
function table(entries) {
  const out = { __proto__: null };
  for (const alg in entries)
    out[alg] = { ...entries[alg], alg };
  return out;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/jws_algorithms.js
var sig = [["verify"], ["sign"]];
function hmac(bits) {
  const subtle = { name: "HMAC", hash: `SHA-${bits}` };
  return { kty: ["oct"], secret: true, subtle, signing: subtle, usages: sig };
}
function rsa(bits, saltLength) {
  const subtle = { name: saltLength ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: `SHA-${bits}` };
  return {
    kty: ["RSA"],
    subtle,
    signing: saltLength ? { ...subtle, saltLength } : subtle,
    usages: sig,
    minRsaBits: 2048
  };
}
function ecdsa(crv, bits) {
  return {
    kty: ["EC"],
    crv,
    rawKeyFormats: ["raw"],
    subtle: { name: "ECDSA", namedCurve: crv },
    signing: { name: "ECDSA", hash: `SHA-${bits}` },
    usages: sig
  };
}
function eddsa() {
  const subtle = { name: "Ed25519" };
  return {
    kty: ["OKP"],
    crv: "Ed25519",
    rawKeyFormats: ["raw"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
function mldsa(parameterSet) {
  const subtle = { name: `ML-DSA-${parameterSet}` };
  return {
    kty: ["AKP"],
    rawKeyFormats: ["raw-public", "raw-seed"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
var JWS = table({
  HS256: hmac(256),
  HS384: hmac(384),
  HS512: hmac(512),
  RS256: rsa(256),
  RS384: rsa(384),
  RS512: rsa(512),
  PS256: rsa(256, 32),
  PS384: rsa(384, 48),
  PS512: rsa(512, 64),
  ES256: ecdsa("P-256", 256),
  ES384: ecdsa("P-384", 384),
  ES512: ecdsa("P-521", 512),
  EdDSA: eddsa(),
  Ed25519: eddsa(),
  "ML-DSA-44": mldsa(44),
  "ML-DSA-65": mldsa(65),
  "ML-DSA-87": mldsa(87)
});
function jwsAlgorithm(alg) {
  const entry = typeof alg == "string" ? JWS[alg] : undefined;
  if (!entry)
    throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
  return entry;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/jws_verify.js
function prepareVerify(options) {
  return [options && validateAlgorithms("algorithms", options.algorithms), options?.crit];
}
function parseProtectedHeader(encodedProtectedHeader) {
  return encodedProtectedHeader === undefined ? {} : parseJoseHeader(encodedProtectedHeader, JWSInvalid, "JWS Protected Header is invalid");
}
function encodeCompactUnencodedPayload(payload) {
  try {
    return encode(payload);
  } catch (cause) {
    throw new JWSInvalid("JWS Compact Serialization payload must use only ASCII characters", {
      cause
    });
  }
}
async function verifySignature(jws, shared, key, encodeUnencodedPayload, parsedProtected) {
  const { protected: encodedProtectedHeader, header, payload: inputPayload } = jws, protectedHeader = parsedProtected ?? parseProtectedHeader(encodedProtectedHeader);
  if (!isDisjoint(protectedHeader, header))
    throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
  const joseHeader = { ...protectedHeader, ...header }, b64 = validateB64(protectedHeader, validateCrit(JWSInvalid, JWS_RECOGNIZED, shared[1], protectedHeader, joseHeader)), { alg } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
  if (shared[0] && !shared[0].has(alg))
    throw new JOSEAlgNotAllowed('"alg" (Algorithm) Header Parameter value not allowed');
  if (b64) {
    if (typeof inputPayload != "string")
      throw new JWSInvalid("JWS Payload must be a string");
  } else if (typeof inputPayload != "string" && !(inputPayload instanceof Uint8Array))
    throw new JWSInvalid("JWS Payload must be a string or an Uint8Array instance");
  const signingPayload = b64 || typeof inputPayload != "string" ? inputPayload : encodeUnencodedPayload(inputPayload);
  let resolvedKey = false;
  typeof key == "function" && (key = await key(structuredClone(protectedHeader), structuredClone(jws)), resolvedKey = true);
  const entry = jwsAlgorithm(alg), signingInput = concat(encodedProtectedHeader !== undefined ? encode(encodedProtectedHeader) : new Uint8Array, encode("."), typeof signingPayload == "string" ? shared[2] ??= encodeAsciiMember(signingPayload, "payload", JWSInvalid) : signingPayload), signature = decodeBase64url(jws.signature, "signature", JWSInvalid), verificationKey = await prepareKey(entry, key, "verify"), cryptoKey = await rawKey(verificationKey, entry.subtle, "verify");
  entry.minRsaBits && checkModulusLength(entry.alg, cryptoKey);
  let verified = false;
  try {
    verified = await crypto.subtle.verify(entry.signing, cryptoKey, signature, signingInput);
  } catch (cause) {
    throw new JWSSignatureVerificationFailed(undefined, { cause });
  }
  if (!verified)
    throw new JWSSignatureVerificationFailed;
  const result = { payload: typeof signingPayload == "string" ? decodeBase64url(signingPayload, "payload", JWSInvalid) : signingPayload };
  return encodedProtectedHeader !== undefined && (result.protectedHeader = protectedHeader), header !== undefined && (result.unprotectedHeader = header), resolvedKey ? [{ ...result, key: verificationKey }, b64] : [result, b64];
}
async function verifyCompact(jws, shared, key) {
  if (jws instanceof Uint8Array && (jws = decoder.decode(jws)), typeof jws != "string")
    throw new JWSInvalid("Compact JWS must be a string or Uint8Array");
  const { 0: protectedHeader, 1: payload, 2: signature, length } = jws.split(".");
  if (length !== 3)
    throw new JWSInvalid("Invalid Compact JWS");
  return verifySignature({ payload, protected: protectedHeader, signature }, shared, key, encodeCompactUnencodedPayload);
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/lib/jwt_claims_set.js
var epoch = (date) => Math.floor(date.getTime() / 1000);
var multipliers = {
  s: 1,
  m: 60,
  h: 3600,
  d: 86400,
  w: 604800,
  y: 31557600
};
var REGEX = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
var checkFailed = "check_failed";
function invalidDuration() {
  throw new TypeError("Invalid time period format");
}
function secs(str) {
  typeof str != "string" && invalidDuration();
  const matched = REGEX.exec(str);
  (!matched || matched[4] && matched[1]) && invalidDuration();
  const value = parseFloat(matched[2]), durationSeconds = Math.round(value * multipliers[matched[3][0].toLowerCase()]);
  return Number.isFinite(durationSeconds) || invalidDuration(), matched[1] === "-" || matched[4]?.toLowerCase() === "ago" ? -durationSeconds : durationSeconds;
}
function validateInput(label, input) {
  if (!Number.isFinite(input))
    throw new TypeError(`Invalid ${label} input`);
  return input;
}
var normalizeTyp = (value) => {
  const normalized = value.toLowerCase();
  return value.includes("/") ? normalized : `application/${normalized}`;
};
var checkAudiencePresence = (audPayload, audOption) => {
  if (typeof audOption == "string")
    audOption = [audOption];
  else if (!Array.isArray(audOption))
    return false;
  return typeof audPayload == "string" ? audOption.includes(audPayload) : Array.isArray(audPayload) ? audOption.some((aud) => typeof aud == "string" && audPayload.includes(aud)) : false;
};
function validateNumericDate(claimsSet, claim, required = false) {
  const value = claimsSet[claim];
  if (!(value === undefined && !required)) {
    if (typeof value != "number")
      throw new JWTClaimValidationFailed(`"${claim}" claim must be a number`, claimsSet, claim, "invalid");
    return value;
  }
}
function unexpectedClaim(claimsSet, claim) {
  throw new JWTClaimValidationFailed(`unexpected "${claim}" claim value`, claimsSet, claim, checkFailed);
}
function validateClaimsSet(protectedHeader, claimsSetBytes, options = {}) {
  let claimsSet;
  try {
    claimsSet = JSON.parse(strictDecoder.decode(claimsSetBytes));
  } catch (cause) {
    throw new JWTInvalid("JWT Claims Set must be a top-level JSON object", { cause });
  }
  if (!isObject(claimsSet))
    throw new JWTInvalid("JWT Claims Set must be a top-level JSON object");
  const { typ } = options;
  if (typ !== undefined && (typeof protectedHeader.typ != "string" || normalizeTyp(protectedHeader.typ) !== normalizeTyp(typ)))
    throw new JWTClaimValidationFailed('unexpected "typ" JWT header value', claimsSet, "typ", checkFailed);
  const { requiredClaims = [], issuer, subject, audience, maxTokenAge } = options, presenceCheck = [...requiredClaims];
  maxTokenAge !== undefined && presenceCheck.push("iat"), audience !== undefined && presenceCheck.push("aud"), subject !== undefined && presenceCheck.push("sub"), issuer !== undefined && presenceCheck.push("iss");
  for (const claim of new Set(presenceCheck.reverse()))
    if (!Object.hasOwn(claimsSet, claim))
      throw new JWTClaimValidationFailed(`missing required "${claim}" claim`, claimsSet, claim, "missing");
  issuer !== undefined && !(Array.isArray(issuer) ? issuer : [issuer]).includes(claimsSet.iss) && unexpectedClaim(claimsSet, "iss"), subject !== undefined && claimsSet.sub !== subject && unexpectedClaim(claimsSet, "sub"), audience !== undefined && !checkAudiencePresence(claimsSet.aud, audience) && unexpectedClaim(claimsSet, "aud");
  const { clockTolerance } = options;
  let tolerance = 0;
  if (typeof clockTolerance == "string")
    tolerance = secs(clockTolerance);
  else if (clockTolerance !== undefined) {
    if (typeof clockTolerance != "number")
      throw new TypeError("Invalid clockTolerance option type");
    tolerance = clockTolerance;
  }
  if (validateInput("clockTolerance option", tolerance), tolerance < 0)
    throw new TypeError("Invalid clockTolerance option input");
  const { currentDate } = options, now = validateInput("currentDate option", epoch(currentDate === undefined ? /* @__PURE__ */ new Date : currentDate)), iat = validateNumericDate(claimsSet, "iat", maxTokenAge !== undefined), nbf = validateNumericDate(claimsSet, "nbf");
  if (nbf !== undefined && nbf > now + tolerance)
    throw new JWTClaimValidationFailed('"nbf" claim timestamp check failed', claimsSet, "nbf", checkFailed);
  const exp = validateNumericDate(claimsSet, "exp");
  if (exp !== undefined && exp <= now - tolerance)
    throw new JWTExpired('"exp" claim timestamp check failed', claimsSet, "exp", checkFailed);
  if (maxTokenAge !== undefined) {
    const age = now - iat, max = validateInput("maxTokenAge option", typeof maxTokenAge == "number" ? maxTokenAge : secs(maxTokenAge));
    if (max < 0)
      throw new TypeError("Invalid maxTokenAge option input");
    if (age - tolerance > max)
      throw new JWTExpired('"iat" claim timestamp check failed (too far in the past)', claimsSet, "iat", checkFailed);
    if (age < -tolerance)
      throw new JWTClaimValidationFailed('"iat" claim timestamp check failed (it should be in the past)', claimsSet, "iat", checkFailed);
  }
  return claimsSet;
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/jwt/verify.js
async function jwtVerify(jwt, key, options) {
  const [verified, b64] = await verifyCompact(jwt, prepareVerify(options), key);
  if (!b64)
    throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
  const payload = validateClaimsSet(verified.protectedHeader, verified.payload, options);
  return { ...verified, payload };
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/jwks/local.js
function isUsableJWK(jwk, entry, alg, kid) {
  const { kty, key_ops: keyOps, ext, kid: jwkKid, alg: jwkAlg, use, crv } = jwk;
  return (ext === undefined || typeof ext == "boolean") && (keyOps === undefined || Array.isArray(keyOps) && keyOps.every((operation, index) => typeof operation == "string" && keyOps.indexOf(operation) === index) && keyOps.includes("verify")) && entry.kty.includes(kty) && (kid === undefined || typeof kid == "string" && kid === jwkKid) && (jwkAlg === undefined ? kty !== "AKP" : alg === jwkAlg) && (use === undefined || use === "sig") && (!entry.crv || crv === entry.crv);
}
async function importWithAlgCache(cache, jwk, entry) {
  const cached = cache.get(jwk) || cache.set(jwk, {}).get(jwk), { alg } = entry;
  if (cached[alg] === undefined) {
    const pending = jwkToKey(entry, jwk, true).then((key) => {
      if (key.type !== "public")
        throw new JWKSInvalid("JSON Web Key Set members must be public keys");
      return cached[alg] = key, key;
    }).catch((error) => {
      throw cached[alg] === pending && delete cached[alg], error;
    });
    cached[alg] = pending;
  }
  return cached[alg];
}
function createLocalJWKSet(jwks) {
  let snapshot;
  try {
    snapshot = structuredClone(jwks);
  } catch (cause) {
    throw new JWKSInvalid("JSON Web Key Set malformed", { cause });
  }
  if (!isJwkSet(snapshot))
    throw new JWKSInvalid("JSON Web Key Set malformed");
  const metadata = snapshot.keys.map((jwk) => {
    const normalized = snapshotJwk(jwk);
    return Array.isArray(normalized.key_ops) && (normalized.key_ops = [...normalized.key_ops]), normalized;
  }), cached = /* @__PURE__ */ new WeakMap;
  return Object.defineProperty(async (protectedHeader, token) => {
    const { alg, kid } = { ...protectedHeader, ...token?.header }, entry = typeof alg == "string" ? JWS[alg] : undefined;
    if (!entry || entry.secret)
      throw new JOSENotSupported('Unsupported "alg" value for a JSON Web Key Set');
    const candidates = snapshot.keys.filter((_, index) => isUsableJWK(metadata[index], entry, alg, kid)), { 0: jwk, length } = candidates;
    if (!length)
      throw new JWKSNoMatchingKey;
    if (length !== 1) {
      const error = new JWKSMultipleMatchingKeys;
      throw error[Symbol.asyncIterator] = async function* () {
        for (const jwk2 of candidates)
          try {
            yield await importWithAlgCache(cached, jwk2, entry);
          } catch {}
      }, error;
    }
    return importWithAlgCache(cached, jwk, entry);
  }, "jwks", {
    value: () => structuredClone(snapshot)
  });
}

// ../../node_modules/.bun/jose@6.3.1/node_modules/jose/dist/webapi/jwks/remote.js
function isCloudflareWorkers() {
  return typeof WebSocketPair < "u" || typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers" || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel";
}
var USER_AGENT;
(typeof navigator > "u" || !navigator.userAgent?.startsWith?.("Mozilla/5.0 ")) && (USER_AGENT = "jose/v6.3.1");
var customFetch = /* @__PURE__ */ Symbol();
async function fetchJwks(url, headers, signal, fetchImpl = fetch) {
  const response = await fetchImpl(url, {
    method: "GET",
    signal,
    redirect: "manual",
    headers
  }).catch((err) => {
    throw err.name === "TimeoutError" ? new JWKSTimeout(undefined, { cause: err }) : err;
  });
  if (response.status !== 200)
    throw new JOSEError("Expected 200 OK from the JSON Web Key Set HTTP response");
  try {
    return await response.json();
  } catch (cause) {
    throw signal.aborted ? new JWKSTimeout(undefined, { cause }) : new JOSEError("Failed to parse the JSON Web Key Set HTTP response as JSON", { cause });
  }
}
var jwksCache = /* @__PURE__ */ Symbol();
function isFreshFor(timestamp, duration) {
  return Number.isFinite(timestamp) && Date.now() < timestamp + duration;
}
function validateDuration(value, fallback, option) {
  if (Number.isNaN(value))
    throw new TypeError(`"${option}" option must not be NaN`);
  if (typeof value == "number" && value < 0)
    throw new TypeError(`"${option}" option must not be negative`);
  return typeof value == "number" ? value : fallback;
}
function createRemoteJWKSet(url, options) {
  if (!(url instanceof URL))
    throw new TypeError("url must be an instance of URL");
  const href = new URL(url.href).href, opts = options ?? {}, timeoutOption = opts.timeoutDuration;
  if (typeof timeoutOption == "number" && (!Number.isInteger(timeoutOption) || timeoutOption < 0))
    throw new TypeError('"timeoutDuration" option must be a non-negative integer');
  const timeoutDuration = typeof timeoutOption == "number" ? timeoutOption : 5000, cooldownDuration = validateDuration(opts.cooldownDuration, 30000, "cooldownDuration"), cacheMaxAge = validateDuration(opts.cacheMaxAge, 600000, "cacheMaxAge"), headers = new Headers(opts.headers);
  USER_AGENT && !headers.has("User-Agent") && headers.set("User-Agent", USER_AGENT), headers.has("accept") || headers.set("accept", "application/json, application/jwk-set+json");
  const fetchImpl = opts[customFetch], cache = opts[jwksCache];
  let jwksTimestamp, pendingFetch, reloadSequence = 0, appliedSequence = 0, local;
  if (cache && typeof cache == "object") {
    const { uat, jwks } = cache;
    isFreshFor(uat, cacheMaxAge) && isJwkSet(jwks) && (jwksTimestamp = uat, local = createLocalJWKSet(jwks));
  }
  const reload = async () => {
    if (pendingFetch && isCloudflareWorkers() && (pendingFetch = undefined), !pendingFetch) {
      const sequence = ++reloadSequence, current = pendingFetch = fetchJwks(href, headers, AbortSignal.timeout(timeoutDuration), fetchImpl).then((json) => {
        const next = createLocalJWKSet(json);
        if (sequence <= appliedSequence)
          return;
        local = next;
        const updatedAt = Date.now();
        cache && (cache.uat = updatedAt, cache.jwks = json), jwksTimestamp = updatedAt, appliedSequence = sequence;
      }).finally(() => {
        pendingFetch === current && (pendingFetch = undefined);
      });
    }
    await pendingFetch;
  };
  return Object.defineProperties(async (protectedHeader, token) => {
    (!local || !isFreshFor(jwksTimestamp, cacheMaxAge)) && await reload();
    try {
      return await local(protectedHeader, token);
    } catch (err) {
      if (err instanceof JWKSNoMatchingKey && !isFreshFor(jwksTimestamp, cooldownDuration))
        return await reload(), local(protectedHeader, token);
      throw err;
    }
  }, {
    coolingDown: {
      get: () => isFreshFor(jwksTimestamp, cooldownDuration),
      enumerable: true
    },
    fresh: {
      get: () => isFreshFor(jwksTimestamp, cacheMaxAge),
      enumerable: true
    },
    reload: {
      value: reload,
      enumerable: true
    },
    reloading: {
      get: () => !!pendingFetch,
      enumerable: true
    },
    jwks: {
      value: () => local?.jwks(),
      enumerable: true
    }
  });
}

// src/failure.ts
class AutoforkError extends Error {
  name = "AutoforkError";
}

class WaitError extends AutoforkError {
  name = "WaitError";
}

class NoRoomError extends WaitError {
  name = "NoRoomError";
  why;
  constructor(message, why = message) {
    super(message);
    this.why = why;
  }
}
var messageOf = (cause) => cause instanceof Error ? cause.message : String(cause);

// src/platform/json.ts
var isObject2 = (value) => typeof value === "object" && value !== null;
var isText = (value) => typeof value === "string";
var isFilled = (value) => isText(value) && value !== "";
var isNumber = (value) => typeof value === "number";
var isBoolean = (value) => typeof value === "boolean";
var isTextList = (value) => Array.isArray(value) && value.every(isText);
var has = (value, key, is) => isObject2(value) && is(Object.getOwnPropertyDescriptor(value, key)?.value);
var parseJson = (text, is) => {
  try {
    const value = JSON.parse(text);
    return is(value) ? value : undefined;
  } catch {
    return;
  }
};
var readBody = async (response, is) => parseJson(await response.text(), is);

// src/chatgpt/oauth.ts
var issuer = "https://auth.openai.com";
var resource = "https://api.openai.com/v1";
var usage = "https://chatgpt.com/settings/usage";
var keys = createRemoteJWKSet(new URL("/.well-known/jwks.json", issuer));
var register = "dynamic_agent_client";
var permission = "chatgpt.tokens.use.direct";
var random = () => randomBytes(32).toString("base64url");
var isAccount = (value) => has(value, "client_id", isFilled) && value.client_id !== register && has(value, "subject", isFilled);
var authorize = (redirect, host, account) => {
  const state = random();
  const nonce = random();
  const verifier = random();
  const url = new URL("/api/accounts/authorize", issuer);
  url.search = new URLSearchParams({
    ...account ? { client_id: account.client_id } : { client_id: register, agent_name_hint: "autofork" },
    ext_agent_host_id: host,
    response_type: "code",
    redirect_uri: redirect,
    scope: `openid profile email offline_access resource.invoke ${permission}`,
    resource,
    state,
    nonce,
    code_challenge_method: "S256",
    code_challenge: createHash("sha256").update(verifier).digest("base64url")
  }).toString();
  return { url, state, nonce, verifier, redirect, account };
};
var isSession = (value) => has(value, "client_id", isFilled) && value.client_id !== register && has(value, "access_token", isFilled) && has(value, "refresh_token", isFilled) && has(value, "expires_at", isNumber);
var tokens = async (client, grant) => {
  const response = await fetch(`${issuer}/api/accounts/oauth/token`, {
    method: "POST",
    body: new URLSearchParams({ client_id: client, resource, ...grant }),
    redirect: "error",
    signal: AbortSignal.timeout(15000)
  }).catch(() => null);
  if (!response || response.status >= 500 || response.status === 429) {
    throw new AutoforkError("ChatGPT sign-in is unavailable. Try again later.");
  }
  const data = await readBody(response, (value) => has(value, "access_token", isFilled));
  if (!response.ok || !data || !has(data, "refresh_token", isFilled) || !has(data, "expires_in", isNumber) || data.expires_in <= 0) {
    throw new AutoforkError("ChatGPT couldn't renew access. Run npx autofork chatgpt again.");
  }
  if ((grant.grant_type === "authorization_code" || Object.hasOwn(data, "scope")) && (!has(data, "scope", isFilled) || !data.scope.split(/\s+/u).includes(permission))) {
    throw new AutoforkError(`Allow autofork to use your ChatGPT plan, then sign in again. Manage usage at ${usage}`);
  }
  return {
    session: {
      client_id: client,
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + data.expires_in * 1000
    },
    identity: has(data, "id_token", isFilled) ? data.id_token : undefined
  };
};
var exchange = async (attempt, params) => {
  const { account, redirect, state, verifier, nonce } = attempt;
  const code = params.get("code");
  const client = params.get("client_id") ?? account?.client_id;
  if (params.get("state") !== state || params.has("error") || !isFilled(code) || !isFilled(client) || client === register || account && account.client_id !== client) {
    throw new AutoforkError("ChatGPT sign-in was cancelled or didn't match this request.");
  }
  const { session, identity } = await tokens(client, {
    grant_type: "authorization_code",
    code,
    code_verifier: verifier,
    redirect_uri: redirect
  });
  const verified = await jwtVerify(identity ?? "", keys, {
    issuer,
    audience: client,
    algorithms: ["RS256"],
    requiredClaims: ["exp", "sub", "nonce"]
  }).catch(() => null);
  if (!verified || verified.payload.nonce !== nonce || !isFilled(verified.payload.sub) || account && verified.payload.sub !== account.subject) {
    throw new AutoforkError("Couldn't verify this ChatGPT account. To add a different one, use --account <name>.");
  }
  return { session, account: { client_id: client, subject: verified.payload.sub } };
};
var refresh = async (session) => {
  const result = await tokens(session.client_id, {
    grant_type: "refresh_token",
    refresh_token: session.refresh_token
  });
  return result.session;
};

// src/platform/action.ts
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";

// src/platform/env.ts
var { env } = process;
var filled = (value) => value === "" ? undefined : value;
var withheld = (name) => {
  const value = env[name];
  Reflect.deleteProperty(env, name);
  return value;
};
var oidcUrl = filled(withheld("ACTIONS_ID_TOKEN_REQUEST_URL"));
var oidcToken = filled(withheld("ACTIONS_ID_TOKEN_REQUEST_TOKEN"));
var oidc = oidcUrl === undefined || oidcToken === undefined ? undefined : { url: oidcUrl, token: oidcToken };
var chatgptAuth = filled(withheld("AUTOFORK_CHATGPT"));
var chatgptUrl = filled(withheld("CODEX_AUTH_URL"));
var ledgerPath = withheld("AUTOFORK_LEDGER");
var site = env.AUTOFORK_URL ?? "https://autofork.com";
var githubOutput = filled(env.GITHUB_OUTPUT);
var githubToken = filled(env.GH_TOKEN ?? env.GITHUB_TOKEN);
var gitConfigCount = Number(env.GIT_CONFIG_COUNT ?? 0);
var scratchParent = env.RUNNER_TEMP;
var onGithubRunner = env.RUNNER_ENVIRONMENT === "github-hosted";
var claudeToken = filled(env.CLAUDE_CODE_OAUTH_TOKEN);
var anthropicKey = filled(env.ANTHROPIC_API_KEY);
var codexHome = env.CODEX_HOME;
var insideClaudeCode = filled(env.CLAUDECODE) !== undefined;
var claudeEntrypoint = filled(env.CLAUDE_CODE_ENTRYPOINT);

// src/platform/action.ts
var say = (line) => {
  console.error(line);
};
var output = (values) => {
  if (githubOutput === undefined) {
    return;
  }
  const end = `autofork-${randomUUID()}`;
  writeFileSync(githubOutput, Object.entries(values).map(([key, value]) => value.includes(`
`) ? `${key}<<${end}
${value}
${end}
` : `${key}=${value}
`).join(""), { flag: "a" });
};

// src/platform/process.ts
import { spawn, spawnSync } from "node:child_process";
var MAX_OUTPUT = 2 ** 30;
var run = (command, args, cwd, env) => {
  const result = spawnSync(command, args, { cwd, env, maxBuffer: MAX_OUTPUT });
  const stderr = result.stderr;
  return {
    ok: result.status === 0,
    out: result.stdout,
    err: stderr?.toString().trim() ?? ""
  };
};
var installed = (bin) => run("sh", ["-c", `command -v ${bin}`], ".").ok;
var OPENERS = new Map([
  ["darwin", "open"],
  ["win32", "explorer"]
]);
var openInBrowser = (page) => {
  spawn(OPENERS.get(process.platform) ?? "xdg-open", [page], { detached: true, stdio: "ignore" }).on("error", () => {}).unref();
};

// src/platform/github.ts
var githubApi = async (route) => await fetch(`https://api.github.com/${route}`, {
  headers: {
    accept: "application/vnd.github+json",
    ...githubToken === undefined ? undefined : { authorization: `Bearer ${githubToken}` }
  }
});
var githubRepo = (upstream) => /^(?:https:\/\/github\.com\/)?(?<repo>[\w.-]+\/[\w.-]+?)(?:\.git)?$/u.exec(upstream)?.groups?.repo;
var ORIGIN = /(?:^|[@/.])github\.com(?::\d+)?[/:](?<repo>[\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/u;
var origin = (root) => {
  for (const args of [
    ["remote", "get-url", "origin"],
    ["config", "--get", "remote.origin.url"]
  ]) {
    const repo = ORIGIN.exec(run("git", args, root).out.toString().trim())?.groups?.repo;
    if (repo !== undefined) {
      return repo;
    }
  }
  return "";
};

// src/cli/args.ts
var flag = (args, name) => args.includes(name) ? args[args.indexOf(name) + 1] : undefined;

// src/cli/chatgpt.ts
var save = (file, contents) => {
  const temporary = `${file}.${randomUUID2()}`;
  writeFileSync2(temporary, contents, { mode: 384, flag: "wx" });
  renameSync(temporary, file);
};
var signIn = async (host, account) => {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const address = server.address();
    if (!isObject2(address)) {
      throw new AutoforkError("Couldn't open the local ChatGPT callback.");
    }
    const local = `127.0.0.1:${address.port}`;
    const redirect = `http://${local}/auth/callback`;
    const attempt = authorize(redirect, host, account);
    const signal = AbortSignal.timeout(600000);
    server.on("request", (request, response) => {
      response.setHeader("cache-control", "no-store");
      response.setHeader("referrer-policy", "no-referrer");
      if (request.method !== "GET" || request.headers.host !== local || request.url?.startsWith("/auth/callback?") !== true) {
        response.writeHead(400).end("Invalid callback.");
        return;
      }
      const params = new URL(request.url, redirect).searchParams;
      if (params.get("state") !== attempt.state) {
        response.writeHead(400).end("Invalid state.");
        return;
      }
      response.end("Return to your terminal to finish signing in. You can close this tab.");
      server.emit("authorized", params);
    });
    const received = once(server, "authorized", { signal });
    say(`Continue with ChatGPT in your browser:
${attempt.url.href}`);
    openInBrowser(attempt.url.href);
    const args = await received;
    const [params] = args;
    if (params instanceof URLSearchParams) {
      return await exchange(attempt, params);
    }
  } catch (error) {
    if (!(error instanceof Error && error.name === "AbortError")) {
      throw error;
    }
  } finally {
    server.close();
  }
  throw new AutoforkError("ChatGPT sign-in timed out. Run the command again.");
};
var chatgpt = async (cwd, args) => {
  const repo = args.includes("--repo") ? flag(args, "--repo") : origin(cwd);
  const label = args.includes("--account") ? flag(args, "--account") : "default";
  if (!isFilled(repo) || !/^[\w.-]+\/[\w.-]+$/u.test(repo) || !isFilled(label) || !/^[\w-]+$/u.test(label)) {
    throw new AutoforkError("usage: autofork chatgpt --repo owner/repo [--account name]");
  }
  const info = run("gh", ["api", `repos/${repo}`, "--jq", "select(.permissions.admin) | .id"], cwd);
  const id = info.out?.toString().trim();
  if (!info.ok || !id || !/^\d+$/u.test(id)) {
    throw new AutoforkError(`Sign in to gh with admin access to ${repo} first.`);
  }
  const dir = path.join(homedir(), ".config", "autofork");
  mkdirSync(dir, { recursive: true, mode: 448 });
  const file = path.join(dir, `chatgpt-${label}.json`);
  const account = existsSync(file) ? parseJson(readFileSync(file, "utf-8"), isAccount) : undefined;
  if (!account && existsSync(file)) {
    throw new AutoforkError(`Can't read the saved ChatGPT registration in ${file}.`);
  }
  const hostFile = path.join(dir, `host-${id}`);
  if (!existsSync(hostFile)) {
    writeFileSync2(hostFile, `urn:uuid:${randomUUID2()}`, { flag: "wx", mode: 384 });
  }
  say(`Connecting ${repo}'s GitHub Actions to your ChatGPT plan (${label}). Only continue if you trust this fork and its workflows.`);
  const result = await signIn(readFileSync(hostFile, "utf-8"), account);
  save(file, JSON.stringify(result.account));
  const saved = spawnSync2("gh", ["secret", "set", "CODEX_AUTH", "--repo", repo], {
    cwd,
    input: JSON.stringify(result.session)
  });
  if (saved.status !== 0) {
    throw new AutoforkError(`gh couldn't save CODEX_AUTH for ${repo}. Check access and sign in again.`);
  }
  say(`${repo} can now use your ChatGPT plan. Manage autofork's usage at ${usage}`);
};

// src/cli/fork.ts
import path13 from "node:path";

// src/layout.ts
import path2 from "node:path";
var DIR = ".autofork";
var WORKFLOWS = ".github/workflows";
var OWN_WORKFLOW = `${WORKFLOWS}/autofork.yml`;
var CONTROL = [DIR, WORKFLOWS];
var sourcePaths = ({ generated }) => [
  ".",
  ...CONTROL.map((control) => `:(exclude)${control}`),
  ...(generated ?? []).map((file) => `:(exclude)${file}`)
];
var skipGenerated = ({ generated }) => (generated ?? []).map((file) => `--exclude=${file}`);
var configFile = (dir) => path2.join(dir, DIR, "config.json");
var patchFile = (dir, id) => path2.join(dir, DIR, id, `${id}.patch`);
var patchDoc = (dir, id) => path2.join(dir, DIR, id, "PATCH.md");

// src/platform/git.ts
import { cpSync, rmSync } from "node:fs";
import path3 from "node:path";
var botSettings = [
  ["commit.gpgsign", "false"],
  ["rebase.autoStash", "true"]
];
var bot = {
  ...process.env,
  GIT_AUTHOR_NAME: "autofork",
  GIT_AUTHOR_EMAIL: "autofork@users.noreply.github.com",
  GIT_COMMITTER_NAME: "autofork",
  GIT_COMMITTER_EMAIL: "autofork@users.noreply.github.com",
  GIT_EDITOR: "true",
  GIT_SEQUENCE_EDITOR: "true",
  GIT_CONFIG_COUNT: String(gitConfigCount + botSettings.length),
  ...Object.fromEntries(botSettings.flatMap(([key, value], index) => [
    [`GIT_CONFIG_KEY_${gitConfigCount + index}`, key],
    [`GIT_CONFIG_VALUE_${gitConfigCount + index}`, value]
  ]))
};
var gitBytes = (cwd, ...args) => {
  const result = run("git", args, cwd);
  if (!result.ok) {
    throw new AutoforkError(`git ${args.join(" ")}
${result.err}`);
  }
  return result.out;
};
var gitWith = (cwd, env, ...args) => {
  const result = run("git", args, cwd, env);
  if (!result.ok) {
    throw new AutoforkError(`git ${args.join(" ")}
${result.err}`);
  }
  return result.out.toString().trim();
};
var git = (cwd, ...args) => gitWith(cwd, undefined, ...args);
var short = (sha) => sha.slice(0, 12);
var reset = (dir, to = "HEAD") => {
  git(dir, "reset", "--hard", "--quiet", to);
  git(dir, "clean", "-fdq");
};
var gitDir = (dir) => git(dir, "rev-parse", "--path-format=absolute", "--git-dir");
var workingTree = (root, skip = []) => {
  const dir = gitDir(root);
  const index = path3.join(dir, "autofork-index");
  const env = { ...process.env, GIT_INDEX_FILE: index };
  cpSync(path3.join(dir, "index"), index, { preserveTimestamps: true });
  gitWith(root, env, "add", "-A", "--", ".", ...skip.map((file) => `:(exclude,literal)${file}`));
  const tree = gitWith(root, env, "write-tree");
  rmSync(index, { force: true });
  return tree;
};

// src/cli/messages.ts
var signIn2 = (repo) => `An agent builds new patches and the ones upstream breaks. Give it a Claude sign-in:
  claude setup-token
  gh secret set CLAUDE_CODE_OAUTH_TOKEN${repo}
or sign in with ChatGPT:
  npx autofork chatgpt${repo}`;
var LINK_HINT = "To sync on time and renew ChatGPT access automatically: npx autofork link";
var FORK_OPTIONS = "[--follow <releases | channel | branch>] [--setup <command>] [--generated <files>] [--verify <command>] [--every <5m | 15m | 1h | 1d>]";
var USAGE = `autofork: Customized forks that maintain themselves.
Personal forks of open-source apps that auto-track upstream.

Usage:
  autofork fork <owner/repo>    fork it on GitHub, set it up and push
  autofork init [owner/repo]    set up a fork you already have, from inside it
  autofork save <id>            save your changes as the patch in .autofork/<id>
  autofork status               your patches, and changes no patch holds yet
  autofork sync                 rebuild on upstream; an agent heals what breaks
  autofork chatgpt [--repo owner/repo] [--account name]
                               connect this fork to your ChatGPT plan
  autofork link                 have autofork.com start its syncs on time

Options for fork and init:
  --follow <what>               releases (upstream's Latest), a channel of them
                                by tag, like 'v*-nightly.*', or a branch.
                                Default: releases, or the default branch if
                                upstream has none
  --setup <command>             the command that installs dependencies
  --generated <files>           files setup writes, like lockfiles, comma
                                separated: rebuilt by setup, never patched
  --verify <command>            the command that checks a build
  --every <5m|15m|1h|1d>        how often GitHub's timer checks upstream.
                                Default: 15m, or 1h when the repo is private

A patch is .autofork/<id>/PATCH.md, saying the intent — what you want and why — next
to <id>.patch, the diff. https://github.com/AVGVSTVS96/autofork
`;

// src/cli/setup.ts
import { existsSync as existsSync11, mkdirSync as mkdirSync4, readFileSync as readFileSync8, rmSync as rmSync5, writeFileSync as writeFileSync7 } from "node:fs";
import path12 from "node:path";

// ../contract/src/schedule.ts
var EVERY = {
  "5m": "2-59/5 * * * *",
  "15m": "7-59/15 * * * *",
  "1h": "17 * * * *",
  "1d": "17 6 * * *"
};
var isEvery = (value) => Object.hasOwn(EVERY, value);
var LIMITS = { runs: 10, minutes: 30 };
var validLimit = (key, value) => typeof value === "number" && Number.isSafeInteger(value) && (key === "runs" && value >= 0 || key === "minutes" && value >= 1 && value <= Math.floor(2147483647 / 60000));
// ../contract/src/workflow.ts
var workflow = ({ branch, cron, site, workflowTokens }) => `name: autofork

on:
  schedule:
    - cron: "${cron}"
  workflow_dispatch:
  push:
    branches: [${branch}]
    paths: [".autofork/**"]

permissions:
  contents: write
  issues: write
  id-token: write

concurrency: autofork

jobs:
  sync:
    runs-on: ubuntu-latest
    timeout-minutes: 60
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
          persist-credentials: false
      # Set up the tools your setup and verify commands need here (node, bun, rust, ...).
      - id: autofork
        uses: AVGVSTVS96/autofork@v1
        with:
${workflowTokens ? `          workflow-token-url: ${site}/api/github/token
` : ""}          codex-auth-url: ${site}/api/chatgpt/auth
        env:
          CLAUDE_CODE_OAUTH_TOKEN: \${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
          CODEX_AUTH: \${{ secrets.CODEX_AUTH }}
`;
// ../contract/src/ledger.ts
var OIDC_AUDIENCE = "autofork";
// src/upstream/follow.ts
var isRelease = (value) => has(value, "tag_name", isText) && has(value, "draft", isBoolean) && has(value, "published_at", isText);
var isReleases = (value) => Array.isArray(value);
var isTagged = (value) => has(value, "tag_name", isText);
var NO_FOLLOW_HINT = `Follow a branch or another channel instead: set "follow" in ${DIR}/config.json`;
var upstreamUrl = (upstream) => /^[\w.-]+\/[\w.-]+$/u.test(upstream) ? `https://github.com/${upstream}.git` : upstream;
var parseFollow = (follow) => {
  if (follow === "releases") {
    return {};
  }
  if (!follow.includes("*")) {
    return { branch: follow };
  }
  const escaped = follow.split("*").map((part) => part.replaceAll(/[.+?^${}()|[\]\\]/gu, "\\$&"));
  return { channel: new RegExp(`^${escaped.join(".*")}$`, "u") };
};
var readReleases = async (repo, route) => {
  let body;
  try {
    const response = await githubApi(`repos/${repo}/${route}`);
    body = response.ok ? await readBody(response, isObject2) : undefined;
    if (!response.ok && response.status !== 404) {
      say(`can't read ${repo}'s releases (${response.status}), using its newest version tag`);
    }
  } catch {
    say(`can't reach GitHub for ${repo}'s releases, using its newest version tag`);
  }
  return body;
};
var releases = async (upstream, route) => {
  const repo = githubRepo(upstream);
  return repo === undefined ? undefined : await readReleases(repo, route);
};
var publishedOn = async (upstream, channel) => {
  const listed = await releases(upstream, "releases?per_page=100");
  return (isReleases(listed) ? listed : []).filter((release) => isRelease(release)).filter((release) => !release.draft && channel.test(release.tag_name)).toSorted((a, b) => b.published_at.localeCompare(a.published_at))[0]?.tag_name;
};
var newestTag = (root, upstream, channel) => git(root, "ls-remote", "--tags", "--refs", "--sort=-v:refname", upstreamUrl(upstream)).split(`
`).map((line) => line.split("\t")[1]?.replace("refs/tags/", "")).find((tag) => tag !== undefined && tag !== "" && (channel ? channel.test(tag) : !tag.includes("-")));
var latestPublished = async (upstream) => {
  const latest = await releases(upstream, "releases/latest");
  return isTagged(latest) ? latest.tag_name : undefined;
};
var latestRelease = async (root, upstream, channel) => {
  const published = channel ? await publishedOn(upstream, channel) : await latestPublished(upstream);
  return published !== undefined && published !== "" ? published : newestTag(root, upstream, channel);
};
var defaultBranch = (root, upstream) => {
  const head = run("git", ["ls-remote", "--symref", upstreamUrl(upstream), "HEAD"], root).out.toString();
  return /^ref: refs\/heads\/(?<branch>\S+)\s+HEAD/mu.exec(head)?.groups?.branch ?? "main";
};
var defaultFollow = async (root, upstream) => await latestRelease(root, upstream) === undefined ? defaultBranch(root, upstream) : "releases";

// src/upstream/fetch.ts
var SYNC_SUBJECT = /^auto(?:fork|patch): sync .+ to (?<sha>[0-9a-f]{7,40})$/u;
var fetchUpstream = async (root, { upstream, follow }) => {
  const url = upstreamUrl(upstream);
  const followed = parseFollow(follow);
  const tag = "branch" in followed ? undefined : await latestRelease(root, upstream, followed.channel);
  if (!("branch" in followed) && tag === undefined) {
    throw new AutoforkError(`${url} has no releases${followed.channel ? ` matching ${follow}` : ""}. ${NO_FOLLOW_HINT}`);
  }
  const ref = "branch" in followed ? `refs/heads/${followed.branch}` : `refs/tags/${tag}`;
  git(root, "fetch", "--quiet", "--no-tags", url, `+${ref}:refs/autofork/upstream`, "+HEAD:refs/autofork/branch");
  return { tip: git(root, "rev-parse", "refs/autofork/upstream^{commit}"), tag };
};
var lastSync = (root) => {
  const subjects = git(root, "log", "--first-parent", "--format=%s", "-E", "--grep=^auto(fork|patch): sync ", "HEAD").split(`
`);
  let last;
  for (const subject of subjects) {
    const synced = SYNC_SUBJECT.exec(subject)?.groups?.sha;
    last = synced === undefined ? undefined : run("git", ["rev-parse", "--verify", "--quiet", `${synced}^{commit}`], root);
    if (last?.ok === true) {
      break;
    }
  }
  return last?.ok === true ? last : undefined;
};
var baseline = (root) => {
  const base = lastSync(root) ?? run("git", ["merge-base", "HEAD", "refs/autofork/branch"], root);
  if (!base.ok) {
    throw new AutoforkError("this branch shares no history with upstream");
  }
  return base.out.toString().trim();
};
var syncTarget = (root, config, base, candidate) => {
  const candidateIsBehind = candidate !== base && run("git", ["merge-base", "--is-ancestor", candidate, base], root).ok;
  const forkHasHistory = lastSync(root) !== undefined || !run("git", ["diff", "--quiet", base, "HEAD", "--", ...sourcePaths(config)], root).ok;
  return candidateIsBehind && forkHasHistory ? base : candidate;
};

// src/ledger/ledger.ts
import { existsSync as existsSync2, readFileSync as readFileSync2, renameSync as renameSync2, writeFileSync as writeFileSync3 } from "node:fs";
var tally = (dir) => {
  const file = ledgerPath ?? `${dir}-ledger.json`;
  const month = new Date().toISOString().slice(0, 7);
  if (!existsSync2(file)) {
    return { file, month, runs: 0 };
  }
  const saved = parseJson(readFileSync2(file, "utf-8"), isObject2);
  if (has(saved, "month", isText)) {
    if (saved.month !== month) {
      return { file, month, runs: 0 };
    }
    if (has(saved, "runs", isNumber) && Number.isSafeInteger(saved.runs) && saved.runs >= 0) {
      return { file, month, runs: saved.runs };
    }
    if (has(saved, "rebuilds", Array.isArray)) {
      return { file, month, runs: saved.rebuilds.length };
    }
  }
  throw new AutoforkError(`Cannot read the agent run count in ${file}`);
};
var startRun = (dir) => {
  const { file, month, runs } = tally(dir);
  writeFileSync3(`${file}.tmp`, JSON.stringify({ month, runs: runs + 1 }));
  renameSync2(`${file}.tmp`, file);
  output({ ledger: "changed" });
};
var nextMonth = () => {
  const next = new Date;
  next.setUTCMonth(next.getUTCMonth() + 1, 1);
  return next.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
};
var shortfall = (dir, limits, count = 1) => {
  const { runs } = tally(dir);
  if (runs + count <= limits.runs) {
    return;
  }
  const some = count === 1 ? "an agent run" : `${count} agent runs`;
  const why = `${some} won't fit in this month's ${limits.runs} (${runs} used)`;
  const raise = `raise "runs" in "limits" in ${DIR}/config.json`;
  const when = count > limits.runs ? `It needs you to ${raise}.` : `It runs ${nextMonth()} 1 (UTC), or ${raise}.`;
  return { why, full: `${why}. ${when}` };
};

// src/patches/apply.ts
import { existsSync as existsSync3 } from "node:fs";
import path4 from "node:path";
var touched = (dir, file, config) => run("git", ["apply", "--numstat", "-z", ...skipGenerated(config), file], dir).out.toString().split("\x00").filter(Boolean).map((line) => line.split("\t")[2] ?? "");
var apply = (dir, file, config) => {
  if (run("git", ["apply", "--3way", "--whitespace=nowarn", ...skipGenerated(config), file], dir).ok) {
    return true;
  }
  reset(dir);
  return false;
};
var alreadyDeleted = (dir, file, only) => !existsSync3(path4.join(dir, file)) && run("git", ["apply", "--reverse", "--check", ...only], dir).ok;
var merge = (dir, patch, config) => {
  const left = { conflicted: [], rejected: [], missed: [], gone: [] };
  for (const file of touched(dir, patch, config)) {
    const only = [
      `--include=${file.replaceAll(/[*?[\\]/gu, "\\$&")}`,
      "--whitespace=nowarn",
      patch
    ];
    if (run("git", ["apply", "--3way", ...only], dir).ok) {
      continue;
    }
    if (git(dir, "ls-files", "--unmerged", "--", `:(literal)${file}`)) {
      left.conflicted.push(file);
    } else if (run("git", ["apply", "--reject", ...only], dir).ok) {
      continue;
    } else if (existsSync3(path4.join(dir, `${file}.rej`))) {
      left.rejected.push(file);
    } else if (alreadyDeleted(dir, file, only)) {
      left.gone.push(file);
    } else {
      left.missed.push(file);
    }
  }
  git(dir, "reset", "--quiet");
  return left;
};
var unfinished = ({ conflicted, rejected, missed, gone }, to, from) => {
  const files = [...conflicted, ...rejected, ...missed, ...gone];
  if (files.length === 0) {
    return "";
  }
  const left = [
    conflicted.length > 0 ? `the conflict markers in ${conflicted.join(", ")}` : "",
    rejected.length > 0 ? `the hunks that didn't fit, in ${rejected.map((file) => `${file}.rej`).join(", ")}` : "",
    missed.length > 0 ? `the changes to ${missed.join(", ")}, which didn't apply at all` : "",
    gone.length > 0 ? `the deletion of ${gone.join(", ")}, which upstream deleted too` : ""
  ].filter(Boolean);
  const changes = from !== undefined && from !== to ? ` Upstream's changes: git diff --stat ${from} ${to}` : "";
  return ` Git applied what still fit from the old patch, leaving ${left.join("; ")}.${changes}`;
};

// src/patches/files.ts
import { existsSync as existsSync4, readFileSync as readFileSync4 } from "node:fs";

// src/platform/files.ts
import { readFileSync as readFileSync3 } from "node:fs";
var readText = (file) => {
  try {
    return readFileSync3(file, "utf-8");
  } catch {
    return "";
  }
};

// src/patches/files.ts
var PATCH_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
var unbuilt = (dir, id) => {
  const file = patchFile(dir, id);
  return !existsSync4(file) || readFileSync4(file).length === 0;
};
var requireIntent = (root, id) => {
  if (readText(patchDoc(root, id)).trim() === "") {
    throw new AutoforkError(`${DIR}/${id}/PATCH.md is empty: write the intent (what you want and why). It's what the agent rebuilds it from.`);
  }
};

// src/build/heal.ts
import { existsSync as existsSync7, readFileSync as readFileSync6, rmSync as rmSync4 } from "node:fs";
import path8 from "node:path";

// src/agent/run.ts
import { spawn as spawn2 } from "node:child_process";
import { once as once2 } from "node:events";
import { closeSync, openSync, readFileSync as readFileSync5, rmSync as rmSync2 } from "node:fs";

// ../../node_modules/.bun/@noble+hashes@2.4.0/node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === undefined || value.length === length))
    return value;
  if (length !== undefined)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== undefined ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes(bytes));
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
var aopts = (value, label) => {
  aobject(value, label);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    throw new TypeError(`"${label}" expected plain object`);
  if (Object.hasOwn(value, "__proto__"))
    throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, undefined, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function u32(arr) {
  return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function clean(...arrays) {
  for (let i = 0;i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
function byteSwap(word) {
  return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
}
var swap8IfBE = isLE ? (n) => n : (n) => byteSwap(n) >>> 0;
function byteSwap32(arr) {
  for (let i = 0;i < arr.length; i++) {
    arr[i] = byteSwap(arr[i]);
  }
  return arr;
}
var swap32IfBE = isLE ? (u) => u : byteSwap32;
function checkOpts(defaults, opts, title = "opts") {
  aopts(defaults, "defaults");
  if (opts !== undefined)
    aopts(opts, title);
  const merged = Object.assign(Object.create(null), defaults, opts);
  return merged;
}
function createHasher(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(undefined);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}

// ../../node_modules/.bun/@noble+hashes@2.4.0/node_modules/@noble/hashes/_blake.js
var BSIGMA = /* @__PURE__ */ Uint8Array.from([
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  14,
  10,
  4,
  8,
  9,
  15,
  13,
  6,
  1,
  12,
  0,
  2,
  11,
  7,
  5,
  3,
  11,
  8,
  12,
  0,
  5,
  2,
  15,
  13,
  10,
  14,
  3,
  6,
  7,
  1,
  9,
  4,
  7,
  9,
  3,
  1,
  13,
  12,
  11,
  14,
  2,
  6,
  5,
  10,
  4,
  0,
  15,
  8,
  9,
  0,
  5,
  7,
  2,
  4,
  10,
  15,
  14,
  1,
  11,
  12,
  6,
  8,
  3,
  13,
  2,
  12,
  6,
  10,
  0,
  11,
  8,
  3,
  4,
  13,
  7,
  5,
  15,
  14,
  1,
  9,
  12,
  5,
  1,
  15,
  14,
  13,
  4,
  10,
  0,
  7,
  6,
  3,
  9,
  2,
  8,
  11,
  13,
  11,
  7,
  14,
  12,
  1,
  3,
  9,
  5,
  0,
  15,
  4,
  8,
  6,
  2,
  10,
  6,
  15,
  14,
  9,
  11,
  3,
  0,
  8,
  12,
  2,
  13,
  7,
  1,
  4,
  10,
  5,
  10,
  2,
  8,
  4,
  7,
  6,
  1,
  5,
  15,
  11,
  9,
  14,
  3,
  12,
  13,
  0,
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  14,
  10,
  4,
  8,
  9,
  15,
  13,
  6,
  1,
  12,
  0,
  2,
  11,
  7,
  5,
  3,
  11,
  8,
  12,
  0,
  5,
  2,
  15,
  13,
  10,
  14,
  3,
  6,
  7,
  1,
  9,
  4,
  7,
  9,
  3,
  1,
  13,
  12,
  11,
  14,
  2,
  6,
  5,
  10,
  4,
  0,
  15,
  8,
  9,
  0,
  5,
  7,
  2,
  4,
  10,
  15,
  14,
  1,
  11,
  12,
  6,
  8,
  3,
  13,
  2,
  12,
  6,
  10,
  0,
  11,
  8,
  3,
  4,
  13,
  7,
  5,
  15,
  14,
  1,
  9
]);

// ../../node_modules/.bun/@noble+hashes@2.4.0/node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
var rotrSH = (h, l, s) => h >>> s | l << 32 - s;
var rotrSL = (h, l, s) => h << 32 - s | l >>> s;
var rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
var rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
var rotr32H = (_h, l) => l;
var rotr32L = (h, _l) => h;
function add(Ah, Al, Bh, Bl) {
  const l = (Al >>> 0) + (Bl >>> 0);
  return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
}
var add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
var add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;

// ../../node_modules/.bun/@noble+hashes@2.4.0/node_modules/@noble/hashes/blake2.js
var B2B_IV = /* @__PURE__ */ Uint32Array.from([
  4089235720,
  1779033703,
  2227873595,
  3144134277,
  4271175723,
  1013904242,
  1595750129,
  2773480762,
  2917565137,
  1359893119,
  725511199,
  2600822924,
  4215389547,
  528734635,
  327033209,
  1541459225
]);
var BBUF = /* @__PURE__ */ new Uint32Array(32);
function G1b(a, b, c, d, msg, x) {
  const Xl = msg[x], Xh = msg[x + 1];
  let Al = BBUF[2 * a], Ah = BBUF[2 * a + 1];
  let Bl = BBUF[2 * b], Bh = BBUF[2 * b + 1];
  let Cl = BBUF[2 * c], Ch = BBUF[2 * c + 1];
  let Dl = BBUF[2 * d], Dh = BBUF[2 * d + 1];
  const ll = add3L(Al, Bl, Xl);
  Ah = add3H(ll, Ah, Bh, Xh);
  Al = ll | 0;
  let xh = Dh ^ Ah, xl = Dl ^ Al;
  Dh = rotr32H(xh, xl);
  Dl = rotr32L(xh, xl);
  ({ h: Ch, l: Cl } = add(Ch, Cl, Dh, Dl));
  xh = Bh ^ Ch;
  xl = Bl ^ Cl;
  Bh = rotrSH(xh, xl, 24);
  Bl = rotrSL(xh, xl, 24);
  BBUF[2 * a] = Al;
  BBUF[2 * a + 1] = Ah;
  BBUF[2 * b] = Bl;
  BBUF[2 * b + 1] = Bh;
  BBUF[2 * c] = Cl;
  BBUF[2 * c + 1] = Ch;
  BBUF[2 * d] = Dl;
  BBUF[2 * d + 1] = Dh;
}
function G2b(a, b, c, d, msg, x) {
  const Xl = msg[x], Xh = msg[x + 1];
  let Al = BBUF[2 * a], Ah = BBUF[2 * a + 1];
  let Bl = BBUF[2 * b], Bh = BBUF[2 * b + 1];
  let Cl = BBUF[2 * c], Ch = BBUF[2 * c + 1];
  let Dl = BBUF[2 * d], Dh = BBUF[2 * d + 1];
  const ll = add3L(Al, Bl, Xl);
  Ah = add3H(ll, Ah, Bh, Xh);
  Al = ll | 0;
  let xh = Dh ^ Ah, xl = Dl ^ Al;
  Dh = rotrSH(xh, xl, 16);
  Dl = rotrSL(xh, xl, 16);
  ({ h: Ch, l: Cl } = add(Ch, Cl, Dh, Dl));
  xh = Bh ^ Ch;
  xl = Bl ^ Cl;
  Bh = rotrBH(xh, xl, 63);
  Bl = rotrBL(xh, xl, 63);
  BBUF[2 * a] = Al;
  BBUF[2 * a + 1] = Ah;
  BBUF[2 * b] = Bl;
  BBUF[2 * b + 1] = Bh;
  BBUF[2 * c] = Cl;
  BBUF[2 * c + 1] = Ch;
  BBUF[2 * d] = Dl;
  BBUF[2 * d + 1] = Dh;
}
function checkBlake2Opts(outputLen, opts = {}, keyLen, saltLen, persLen) {
  anumber(keyLen);
  if (outputLen <= 0 || outputLen > keyLen)
    throw new Error('"dkLen" must be 1..' + keyLen + ", got " + outputLen);
  const { key, salt, personalization } = opts;
  if (key !== undefined && (key.length < 1 || key.length > keyLen))
    throw new Error('"key" expected to be undefined or of length=1..' + keyLen);
  if (salt !== undefined)
    abytes(salt, saltLen, "salt");
  if (personalization !== undefined)
    abytes(personalization, persLen, "personalization");
}

class _BLAKE2 {
  buffer;
  buffer32;
  finished = false;
  destroyed = false;
  length = 0;
  pos = 0;
  blockLen;
  outputLen;
  canXOF = false;
  constructor(blockLen, outputLen) {
    anumber(blockLen);
    anumber(outputLen);
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.buffer = new Uint8Array(blockLen);
    this.buffer32 = u32(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { blockLen, buffer, buffer32 } = this;
    const len = data.length;
    const offset = data.byteOffset;
    const buf = data.buffer;
    for (let pos = 0;pos < len; ) {
      if (this.pos === blockLen) {
        swap32IfBE(buffer32);
        this.compress(buffer32, 0, false);
        swap32IfBE(buffer32);
        this.pos = 0;
      }
      const take = Math.min(blockLen - this.pos, len - pos);
      const dataOffset = offset + pos;
      if (take === blockLen && !(dataOffset % 4) && pos + take < len) {
        const data32 = new Uint32Array(buf, dataOffset, Math.floor((len - pos) / 4));
        swap32IfBE(data32);
        for (let pos32 = 0;pos + blockLen < len; pos32 += buffer32.length, pos += blockLen) {
          this.length += blockLen;
          this.compress(data32, pos32, false);
        }
        swap32IfBE(data32);
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      this.length += take;
      pos += take;
    }
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    if (out.byteOffset & 3)
      throw new RangeError('"output" expected 4-byte aligned byteOffset, got ' + out.byteOffset);
    const { pos, buffer32 } = this;
    this.finished = true;
    this.buffer.fill(0, pos);
    swap32IfBE(buffer32);
    this.compress(buffer32, 0, true);
    swap32IfBE(buffer32);
    const state = this.get();
    const out32 = out === this.buffer ? buffer32 : u32(out);
    const full = Math.floor(this.outputLen / 4);
    for (let i = 0;i < full; i++)
      out32[i] = swap8IfBE(state[i]);
    const tail = this.outputLen % 4;
    if (!tail)
      return;
    const off = full * 4;
    const word = state[full];
    for (let i = 0;i < tail; i++)
      out[off + i] = word >>> 8 * i;
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneInto(to) {
    const { buffer, length, finished, destroyed, outputLen, pos } = this;
    to ||= new this.constructor({ dkLen: outputLen });
    to.set(...this.get());
    to.buffer.set(buffer);
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    to.outputLen = outputLen;
    return to;
  }
  clone() {
    return this._cloneInto();
  }
}

class _BLAKE2b extends _BLAKE2 {
  v0l = B2B_IV[0] | 0;
  v0h = B2B_IV[1] | 0;
  v1l = B2B_IV[2] | 0;
  v1h = B2B_IV[3] | 0;
  v2l = B2B_IV[4] | 0;
  v2h = B2B_IV[5] | 0;
  v3l = B2B_IV[6] | 0;
  v3h = B2B_IV[7] | 0;
  v4l = B2B_IV[8] | 0;
  v4h = B2B_IV[9] | 0;
  v5l = B2B_IV[10] | 0;
  v5h = B2B_IV[11] | 0;
  v6l = B2B_IV[12] | 0;
  v6h = B2B_IV[13] | 0;
  v7l = B2B_IV[14] | 0;
  v7h = B2B_IV[15] | 0;
  constructor(opts = {}) {
    opts = checkOpts({}, opts);
    const olen = opts.dkLen === undefined ? 64 : opts.dkLen;
    super(128, olen);
    checkBlake2Opts(olen, opts, 64, 16, 16);
    let { key, personalization, salt } = opts;
    let keyLength = 0;
    if (key !== undefined) {
      abytes(key, undefined, "key");
      keyLength = key.length;
    }
    this.v0l ^= this.outputLen | keyLength << 8 | 1 << 16 | 1 << 24;
    if (salt !== undefined) {
      abytes(salt, undefined, "salt");
      const slt = u32(copyBytes(salt));
      this.v4l ^= swap8IfBE(slt[0]);
      this.v4h ^= swap8IfBE(slt[1]);
      this.v5l ^= swap8IfBE(slt[2]);
      this.v5h ^= swap8IfBE(slt[3]);
    }
    if (personalization !== undefined) {
      abytes(personalization, undefined, "personalization");
      const pers = u32(copyBytes(personalization));
      this.v6l ^= swap8IfBE(pers[0]);
      this.v6h ^= swap8IfBE(pers[1]);
      this.v7l ^= swap8IfBE(pers[2]);
      this.v7h ^= swap8IfBE(pers[3]);
    }
    if (key !== undefined) {
      const tmp = new Uint8Array(this.blockLen);
      tmp.set(key);
      this.update(tmp);
      clean(tmp);
    }
  }
  get() {
    let { v0l, v0h, v1l, v1h, v2l, v2h, v3l, v3h, v4l, v4h, v5l, v5h, v6l, v6h, v7l, v7h } = this;
    return [v0l, v0h, v1l, v1h, v2l, v2h, v3l, v3h, v4l, v4h, v5l, v5h, v6l, v6h, v7l, v7h];
  }
  set(v0l, v0h, v1l, v1h, v2l, v2h, v3l, v3h, v4l, v4h, v5l, v5h, v6l, v6h, v7l, v7h) {
    this.v0l = v0l | 0;
    this.v0h = v0h | 0;
    this.v1l = v1l | 0;
    this.v1h = v1h | 0;
    this.v2l = v2l | 0;
    this.v2h = v2h | 0;
    this.v3l = v3l | 0;
    this.v3h = v3h | 0;
    this.v4l = v4l | 0;
    this.v4h = v4h | 0;
    this.v5l = v5l | 0;
    this.v5h = v5h | 0;
    this.v6l = v6l | 0;
    this.v6h = v6h | 0;
    this.v7l = v7l | 0;
    this.v7h = v7h | 0;
  }
  compress(msg, offset, isLast) {
    const { v0l, v0h, v1l, v1h, v2l, v2h, v3l, v3h, v4l, v4h, v5l, v5h, v6l, v6h, v7l, v7h } = this;
    {
      BBUF[0] = v0l;
      BBUF[1] = v0h;
      BBUF[2] = v1l;
      BBUF[3] = v1h;
      BBUF[4] = v2l;
      BBUF[5] = v2h;
      BBUF[6] = v3l;
      BBUF[7] = v3h;
      BBUF[8] = v4l;
      BBUF[9] = v4h;
      BBUF[10] = v5l;
      BBUF[11] = v5h;
      BBUF[12] = v6l;
      BBUF[13] = v6h;
      BBUF[14] = v7l;
      BBUF[15] = v7h;
    }
    BBUF.set(B2B_IV, 16);
    const l = fromNumL(this.length);
    const h = fromNumH(this.length);
    BBUF[24] = B2B_IV[8] ^ l;
    BBUF[25] = B2B_IV[9] ^ h;
    if (isLast) {
      BBUF[28] = ~BBUF[28];
      BBUF[29] = ~BBUF[29];
    }
    let j = 0;
    const s = BSIGMA;
    for (let i = 0;i < 12; i++) {
      G1b(0, 4, 8, 12, msg, offset + 2 * s[j++]);
      G2b(0, 4, 8, 12, msg, offset + 2 * s[j++]);
      G1b(1, 5, 9, 13, msg, offset + 2 * s[j++]);
      G2b(1, 5, 9, 13, msg, offset + 2 * s[j++]);
      G1b(2, 6, 10, 14, msg, offset + 2 * s[j++]);
      G2b(2, 6, 10, 14, msg, offset + 2 * s[j++]);
      G1b(3, 7, 11, 15, msg, offset + 2 * s[j++]);
      G2b(3, 7, 11, 15, msg, offset + 2 * s[j++]);
      G1b(0, 5, 10, 15, msg, offset + 2 * s[j++]);
      G2b(0, 5, 10, 15, msg, offset + 2 * s[j++]);
      G1b(1, 6, 11, 12, msg, offset + 2 * s[j++]);
      G2b(1, 6, 11, 12, msg, offset + 2 * s[j++]);
      G1b(2, 7, 8, 13, msg, offset + 2 * s[j++]);
      G2b(2, 7, 8, 13, msg, offset + 2 * s[j++]);
      G1b(3, 4, 9, 14, msg, offset + 2 * s[j++]);
      G2b(3, 4, 9, 14, msg, offset + 2 * s[j++]);
    }
    this.v0l ^= BBUF[0] ^ BBUF[16];
    this.v0h ^= BBUF[1] ^ BBUF[17];
    this.v1l ^= BBUF[2] ^ BBUF[18];
    this.v1h ^= BBUF[3] ^ BBUF[19];
    this.v2l ^= BBUF[4] ^ BBUF[20];
    this.v2h ^= BBUF[5] ^ BBUF[21];
    this.v3l ^= BBUF[6] ^ BBUF[22];
    this.v3h ^= BBUF[7] ^ BBUF[23];
    this.v4l ^= BBUF[8] ^ BBUF[24];
    this.v4h ^= BBUF[9] ^ BBUF[25];
    this.v5l ^= BBUF[10] ^ BBUF[26];
    this.v5h ^= BBUF[11] ^ BBUF[27];
    this.v6l ^= BBUF[12] ^ BBUF[28];
    this.v6h ^= BBUF[13] ^ BBUF[29];
    this.v7l ^= BBUF[14] ^ BBUF[30];
    this.v7h ^= BBUF[15] ^ BBUF[31];
    clean(BBUF);
  }
  destroy() {
    this.destroyed = true;
    clean(this.buffer32);
    this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
var blake2b = /* @__PURE__ */ createHasher((opts) => new _BLAKE2b(opts));

// ../contract/src/secret.ts
var import_tweetnacl = __toESM(require_nacl_fast(), 1);
var seal = (value, { key, key_id }) => {
  const recipient = Buffer.from(key, "base64");
  const ephemeral = import_tweetnacl.default.box.keyPair();
  const nonce = blake2b(Buffer.concat([ephemeral.publicKey, recipient]), { dkLen: 24 });
  const boxed = import_tweetnacl.default.box(new TextEncoder().encode(value), nonce, recipient, ephemeral.secretKey);
  return {
    encrypted_value: Buffer.concat([ephemeral.publicKey, boxed]).toString("base64"),
    key_id
  };
};

// src/ledger/site.ts
var STALE_CONNECTION = Symbol("a connection the server closed while an agent ran");
var TIMEOUT = 1e4;
var isMinted = (value) => has(value, "value", isText);
var send = async ({ url, token }, route, body) => {
  const minted = await fetch(`${url}&audience=${OIDC_AUDIENCE}`, {
    headers: { authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(TIMEOUT)
  });
  const answer = await readBody(minted, isMinted);
  return minted.ok && answer !== undefined ? await fetch(route, {
    redirect: "error",
    method: body ? "POST" : "GET",
    headers: { authorization: `Bearer ${answer.value}`, "content-type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT)
  }) : undefined;
};
var attempt = async (credentials, route, body) => {
  try {
    return await send(credentials, route, body);
  } catch (error) {
    return error instanceof Error && error.name === "TimeoutError" ? undefined : STALE_CONNECTION;
  }
};
var reportsToSite = oidc !== undefined;
var callEndpoint = async (route, body) => {
  const first = oidc === undefined ? undefined : await attempt(oidc, route, body);
  const answer = first === STALE_CONNECTION && oidc !== undefined ? await attempt(oidc, route, body) : first;
  return answer === STALE_CONNECTION ? undefined : answer;
};
var callSite = async (route, body) => await callEndpoint(`${site}/api/${route}`, body);

// src/chatgpt/session.ts
var day = 86400000;
var session = chatgptAuth === undefined ? undefined : parseJson(chatgptAuth, isSession);
var renew = async (previous) => {
  const response = chatgptUrl === undefined ? undefined : await callEndpoint(chatgptUrl);
  const key = response?.ok === true ? await readBody(response, (value) => has(value, "key", isFilled) && has(value, "key_id", isFilled)) : undefined;
  if (chatgptUrl === undefined || !key || Buffer.from(key.key, "base64").length !== 32) {
    throw new AutoforkError("Can't save renewed ChatGPT access. Link the fork with npx autofork link and check codex-auth-url and id-token: write.");
  }
  const next = await refresh(previous);
  const sealed = seal(JSON.stringify(next), key);
  const first = await callEndpoint(chatgptUrl, sealed);
  const saved = !first || first.status >= 500 ? await callEndpoint(chatgptUrl, sealed) : first;
  if (saved?.ok !== true) {
    throw new AutoforkError("Couldn't save renewed ChatGPT access. Run npx autofork chatgpt again.");
  }
  session = next;
};
var idleFailure;
var renewIdleSession = async () => {
  const age = session ? Date.now() - session.expires_at : 0;
  if (session && age > 14 * day && age < 30 * day) {
    try {
      await renew(session);
    } catch (error) {
      idleFailure = error instanceof AutoforkError ? error : new AutoforkError("ChatGPT renewal failed.");
      say(idleFailure.message);
    }
  }
};
var chatgptEnv = async (env, minutes) => {
  if (chatgptAuth === undefined) {
    return env;
  }
  if (idleFailure) {
    throw idleFailure;
  }
  if (!session) {
    throw new AutoforkError("Invalid ChatGPT sign-in. Run npx autofork chatgpt again.");
  }
  if (session.expires_at < Date.now() + Math.min(minutes + 2, 55) * 60000) {
    await renew(session);
  }
  say(`Using ChatGPT plan. Manage usage at ${usage}`);
  if (env.GITHUB_ACTIONS === "true") {
    process.stdout.write(`::add-mask::${session.access_token}
`);
  }
  return { ...env, AUTOFORK_ACCESS_TOKEN: session.access_token };
};

// src/agent/command.ts
import { existsSync as existsSync5 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import path5 from "node:path";
var runLabel = insideClaudeCode ? "autofork" : claudeEntrypoint ?? "autofork";
var codexDir = codexHome ?? path5.join(homedir2(), ".codex");
var REBUILD_TOOLS = "Bash,Read,Edit,Write,Glob,Grep";
var NO_UPSTREAM_MCP_SERVERS = "--strict-mcp-config";
var NO_CODEX_CONNECTORS = "--ignore-user-config --disable apps";
var CHATGPT_PROVIDER = [
  `-c 'model_provider="autofork"'`,
  `-c 'model_providers.autofork={name="ChatGPT plan",base_url="${resource}",env_key="AUTOFORK_ACCESS_TOKEN",wire_api="responses",requires_openai_auth=false,supports_websockets=false,http_headers={originator="autofork"}}'`
].join(" ");
var CLAUDE_SIGNED_OUT = "Claude Code isn't signed in, so no agent can run: give the autofork step CLAUDE_CODE_OAUTH_TOKEN (claude setup-token prints one), or CODEX_AUTH for ChatGPT, from the fork's secrets";
var claudeSignedIn = (dir) => claudeToken !== undefined || anthropicKey !== undefined || !onGithubRunner || installed("claude") && !/"loggedIn":\s*false/u.test(run("claude", ["auth", "status", "--json"], dir).out.toString());
var codexSignedIn = () => claudeToken === undefined && (chatgptAuth !== undefined || existsSync5(path5.join(codexDir, "auth.json")));
var signedIn = (config, dir) => config.agent !== undefined || codexSignedIn() || claudeSignedIn(dir);
var agentCommand = (config, dir) => {
  if (config.agent !== undefined) {
    return { agent: "custom", command: config.agent };
  }
  if (codexSignedIn()) {
    const codex = installed("codex") ? "codex" : "npx -y @openai/codex";
    return {
      agent: "codex",
      command: `${codex} exec --json --dangerously-bypass-approvals-and-sandbox ${NO_CODEX_CONNECTORS} ${chatgptAuth === undefined ? "" : CHATGPT_PROVIDER} -`
    };
  }
  if (!claudeSignedIn(dir)) {
    throw new AutoforkError(CLAUDE_SIGNED_OUT);
  }
  const claude = installed("claude") ? "claude" : "npx -y @anthropic-ai/claude-code";
  return {
    agent: "claude",
    command: `${claude} -p --dangerously-skip-permissions --output-format json --tools ${REBUILD_TOOLS} ${NO_UPSTREAM_MCP_SERVERS}`
  };
};

// src/agent/output.ts
var isList = (value) => Array.isArray(value);
var isResult = (value) => has(value, "type", (type) => type === "result");
var isEvent = (value, type) => has(value, "type", (found) => found === type);
var claudeText = (out) => {
  let parsed;
  try {
    parsed = JSON.parse(out.toString().trim().split(`
`).at(-1) ?? "");
  } catch {
    process.stderr.write(out);
    return;
  }
  const report = isList(parsed) ? parsed.findLast((message) => isResult(message)) : parsed;
  if (!isObject2(report)) {
    return;
  }
  const said = [
    has(report, "result", isText) ? report.result : undefined,
    ...has(report, "errors", isList) ? report.errors : []
  ];
  for (const line of said) {
    if (isText(line)) {
      say(line);
    }
  }
};
var codexText = (out) => {
  for (const line of out.toString().split(`
`)) {
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      if (line.trim()) {
        say(line);
      }
      continue;
    }
    const said = isEvent(event, "item.completed") ? has(event, "item", (item) => has(item, "text", isText)) && event.item.text : has(event, "message", isText) && event.message;
    if (isText(said)) {
      say(said);
    }
    if (isEvent(event, "turn.failed") && has(event, "error", (failure) => has(failure, "message", isFilled))) {
      say(event.error.message);
    }
  }
};

// src/agent/run.ts
var readers = {
  claude: claudeText,
  codex: codexText
};
var openRow = async (row) => {
  const opened = await callSite("ledger", row);
  if (opened?.status === 403) {
    const refused = await readBody(opened, (value) => has(value, "error", isText));
    say(`autofork.com didn't record this rebuild: ${refused?.error ?? "refused"}`);
    return { id: undefined, refused: true };
  }
  const answer = opened?.status === 201 ? await readBody(opened, (value) => has(value, "id", isText)) : undefined;
  return { id: answer?.id, refused: false };
};
var execute = async (dir, agent, command, prompt, env, timeout) => {
  const printed = `${dir}-agent.out`;
  const out = openSync(printed, "w");
  try {
    const child = spawn2("sh", ["-c", command], {
      cwd: dir,
      env: { ...env, CLAUDE_CODE_ENTRYPOINT: runLabel },
      detached: true,
      stdio: ["pipe", agent === "custom" ? "inherit" : out, "inherit"]
    });
    let timedOut = false;
    const stop = () => {
      if (child.pid !== undefined) {
        try {
          process.kill(-child.pid, "SIGKILL");
        } catch (error) {
          if (!has(error, "code", isText) || error.code !== "ESRCH") {
            throw error;
          }
        }
      }
    };
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    const timer = setTimeout(() => {
      timedOut = true;
      stop();
    }, timeout);
    try {
      child.stdin?.on("error", (error) => {
        if (error.code !== "EPIPE") {
          say(error.message);
        }
      });
      child.stdin?.end(prompt);
      await once2(child, "exit");
      const ok = child.exitCode === 0;
      return { ok: ok && !timedOut, stdout: readFileSync5(printed), timedOut };
    } finally {
      clearTimeout(timer);
      process.off("SIGINT", stop);
      process.off("SIGTERM", stop);
    }
  } finally {
    closeSync(out);
    rmSync2(printed, { force: true });
  }
};
var runAgent = async (config, dir, what, prompt, env = process.env) => {
  const { limits } = config;
  const short = shortfall(dir, limits);
  if (short !== undefined) {
    throw new NoRoomError(`${what} waits: ${short.full}`, short.why);
  }
  const { agent, command } = agentCommand(config, dir);
  const environment = agent === "codex" ? await chatgptEnv(env, limits.minutes) : env;
  startRun(dir);
  const { id, refused } = await openRow({ patch: what, agent });
  const { ok, stdout, timedOut } = await execute(dir, agent, command, prompt, environment, limits.minutes * 60000);
  if (timedOut) {
    say(`${what} stopped after ${limits.minutes} minutes`);
  }
  if (agent !== "custom") {
    readers[agent](stdout);
  }
  const status = ok ? "done" : "stopped";
  const answer = id === undefined ? undefined : await callSite("ledger/close", { id, status });
  const closed = answer?.ok === true;
  if (reportsToSite && !refused && !closed) {
    say("couldn't report this agent run to autofork.com");
  }
  if (!ok && agent === "codex" && stdout.includes("subscription_sharing_usage_limit_exceeded")) {
    throw new AutoforkError(`ChatGPT reached a plan or app limit. Manage usage at ${usage} and rerun the workflow when ready.`);
  }
  return ok;
};

// src/config/types.ts
var CHECKS = ["setup", "verify"];

// src/build/checks.ts
import { spawnSync as spawnSync3 } from "node:child_process";
import { writeFileSync as writeFileSync4 } from "node:fs";
import path7 from "node:path";

// src/build/worktree.ts
import { createHash as createHash2 } from "node:crypto";
import { cpSync as cpSync2, existsSync as existsSync6, rmSync as rmSync3 } from "node:fs";
import { homedir as homedir3 } from "node:os";
import path6 from "node:path";
var KEPT_IN_DIR = /\.(?:patch|md|json)$|\/\.gitignore$/u;
var scratch = (root) => {
  const parent = scratchParent ?? path6.join(homedir3(), ".cache");
  const hash = createHash2("sha256").update(root).digest("hex").slice(0, 8);
  return path6.join(parent, "autofork", `${path6.basename(root)}-${hash}`);
};
var worktree = (root, base) => {
  const dir = scratch(root);
  run("git", ["worktree", "remove", "--force", "--force", dir], root);
  rmSync3(dir, { recursive: true, force: true });
  git(root, "worktree", "prune");
  git(root, "worktree", "add", "--detach", "--quiet", dir, base);
  for (const control of CONTROL) {
    rmSync3(path6.join(dir, control), { recursive: true, force: true });
    if (existsSync6(path6.join(root, control))) {
      cpSync2(path6.join(root, control), path6.join(dir, control), { recursive: true });
    }
  }
  return dir;
};
var cleanup = (root, dir) => {
  run("git", ["worktree", "remove", "--force", dir], root);
};
var changed = (dir) => git(dir, "status", "--porcelain").length > 0;
var commit = (dir, message) => {
  git(dir, "add", "-A");
  const hidden = git(dir, "ls-files", "-z", "--others", "--ignored", "--exclude-standard", "--", DIR).split("\x00").filter((file) => KEPT_IN_DIR.test(file));
  if (hidden.length > 0) {
    git(dir, "add", "-f", "--", ...hidden);
  }
  gitWith(dir, bot, "commit", "--quiet", "--no-verify", "--allow-empty", "-m", message);
  return git(dir, "rev-parse", "HEAD");
};
var restoreControl = (dir, base) => {
  git(dir, "rm", "-rq", "--cached", "--ignore-unmatch", "--", ...CONTROL);
  const owned = git(dir, "ls-tree", "--name-only", base, "--", ...CONTROL).split(`
`).filter(Boolean);
  if (owned.length > 0) {
    git(dir, "checkout", base, "--", ...owned);
  }
  git(dir, "clean", "-fdxq", "--", ...CONTROL);
};

// src/build/checks.ts
var runCheck = (build, check, command) => {
  const result = spawnSync3("sh", ["-c", `exec 2>&1
${command}`], {
    cwd: build.dir,
    stdio: ["inherit", "pipe", "inherit"],
    maxBuffer: MAX_OUTPUT
  });
  process.stderr.write(result.stdout);
  if (result.status === 0) {
    return;
  }
  return { check, lines: result.stdout.toString().trimEnd().split(`
`).slice(-100).join(`
`) };
};
var generatedChanges = (config, dir) => {
  const generated = config.generated ?? [];
  if (generated.length === 0) {
    return;
  }
  for (const file of generated) {
    run("git", ["add", "-A", "--", file], dir);
  }
  const diff = gitBytes(dir, "diff-index", "--cached", "-p", "--binary", "HEAD", "--", ...generated);
  if (diff.length === 0) {
    return;
  }
  const file = path7.join(gitDir(dir), "autofork-generated.patch");
  writeFileSync4(file, diff);
  return file;
};
var prepare = (config, build) => {
  if (config.setup === undefined) {
    return;
  }
  const ready = `${git(build.dir, "rev-parse", "HEAD")} ${config.setup}`;
  if (build.ready !== ready) {
    say(`setup: ${config.setup}`);
    const failed = runCheck(build, "setup", config.setup);
    if (failed !== undefined) {
      return failed;
    }
    build.ready = ready;
    build.rebuilt = generatedChanges(config, build.dir);
    reset(build.dir);
  }
  if (build.rebuilt !== undefined && !git(build.dir, "status", "--porcelain", "--", ...config.generated ?? [])) {
    git(build.dir, "apply", "--whitespace=nowarn", build.rebuilt);
  }
  return;
};
var prepared = (config, build) => {
  if (prepare(config, build) !== undefined) {
    throw new AutoforkError(`setup fails on ${short(git(build.dir, "rev-parse", "HEAD"))}: ${config.setup ?? ""}`);
  }
};
var regenerate = (config, build) => {
  if ((config.generated ?? []).length === 0) {
    return;
  }
  prepared(config, build);
  commit(build.dir, "generated");
};
var failureAt = (config, build, step) => {
  reset(build.dir, step);
  return prepare(config, build) ?? (config.verify === undefined ? undefined : runCheck(build, "verify", config.verify));
};

// src/build/prompts.ts
var SYNCING = (upstream) => `You are keeping a patched fork of ${upstream} in sync. The fork is upstream plus a stack of patches, each one described in ${DIR}/<id>/PATCH.md.`;
var pickChecks = ({ setup }, source) => `This fork has no check yet. From upstream's CI (\`git show ${source}:.github/workflows\`), write ${DIR}/config.json's ${setup === undefined ? `"setup", which installs dependencies, and "verify", which checks a build, each one \`sh -c\` command. A sync runs them on a fresh machine and puts the checkout back as git has it after \`setup\`, so \`setup\` installs all \`verify\` needs, outside the checkout or where git ignores it. Both have to pass on upstream alone too, or the sync drops them.` : `"verify", which checks a build, as one \`sh -c\` command. A sync runs it on a fresh machine after \`${setup}\`, so it can use only what that installs. It has to pass on upstream alone too, or the sync drops it.`}`;
var runChecks = ({ setup, verify }, after) => `Run upstream's own checks for the code you touched, and ${verify === undefined ? "your `verify`" : `\`${verify}\``}, which the sync has to pass.${setup === undefined ? "" : ` Dependencies are installed: \`${setup}\` ran here, so run it again if you change them.`} Fix what your change breaks.${after.length > 0 ? ` Patches after this one aren't applied yet: ${after.join(", ")}. Each goes on top of yours, so leave its intent to it.` : ""}`;
var healPrompt = (config, build, id, broken) => {
  const index = config.patches.indexOf(id);
  const before = config.patches.slice(0, index);
  const after = config.patches.slice(index + 1).filter((later) => !build.upstreamHas.has(later));
  const fresh = unbuilt(build.dir, id);
  const generated = config.generated ?? [];
  const steps = [
    `Read ${DIR}/${id}/PATCH.md. Its intent is the contract.`,
    `Check upstream as it is now. If upstream already matches that intent — built in, or via a setting — delete ${DIR}/${id}/ and stop: the sync removes the patch.`,
    `Otherwise, make the smallest change on current upstream that matches the intent, in upstream's style${fresh ? "" : ` (${DIR}/${id}/${id}.patch is how it was built before; discard what git already applied from it if upstream has a better place or a native version to build on)`}. Leave everything else alone.`,
    ...config.verify === undefined ? [pickChecks(config, build.source)] : [],
    runChecks(config, after)
  ];
  return `${SYNCING(config.upstream)}

This checkout is upstream at ${build.source}${before.length > 0 ? `, with ${before.join(", ")} already applied` : ""}. ${fresh ? `Patch "${id}" is new and hasn't been built yet.` : broken}

${steps.map((step, number) => `${number + 1}. ${step}`).join(`
`)}

The sync keeps your source change and puts ${DIR}/ and ${WORKFLOWS}/ back after you, except what this asks you to write there. Remove anything your checks generated that git would pick up${generated.length > 0 ? `, but leave ${generated.join(", ")}, which the sync rebuilds` : ""}.`;
};
var fixPrompt = (config, build, ids, failed, from) => {
  const removed = ids.filter((id) => build.upstreamHas.has(id));
  const later = config.patches.slice(ids.length);
  const generated = config.generated ?? [];
  const changes = from === build.source ? "" : `

To see what upstream changed: git diff --stat ${from} ${build.source}`;
  const base = build.steps[0];
  return `${SYNCING(config.upstream)}

This checkout is upstream at ${build.source} with the patches on top, one commit each, named by its id: ${ids.join(", ")}.${removed.length > 0 ? ` Upstream already has ${removed.join(", ")}: leave ${removed.length === 1 ? "its commit" : "their commits"} empty.` : ""} They all apply, but \`${config[failed.check] ?? ""}\` fails with them. Its last lines:

\`\`\`
${failed.lines}
\`\`\`${changes}

Make it pass. Fold each fix into the commit of the patch it belongs to (git commit --fixup, then an autosquash rebase onto ${base}), matching each patch's PATCH.md intent in upstream's style. If upstream at ${base} has a native version to build on, switch the broken patch to it. When you're done, the commits on ${base} are these patches, one each, named by its id, in this order.${config.setup !== undefined && failed.check === "verify" ? ` Dependencies are installed: \`${config.setup}\` ran here, so run it again if you change them.` : ""}${later.length > 0 ? ` Patches after these aren't applied yet: ${later.join(", ")}. Each goes on top of yours, so leave its intent to it.` : ""}

The sync keeps your commits and puts ${DIR}/ and ${WORKFLOWS}/ back after you, except what this asks you to write there. Leave out of your commits anything your checks generated${generated.length > 0 ? `, and the changes setup made to ${generated.join(", ")}, which the sync rebuilds` : ""}.
If upstream at ${base} already matches a patch's intent (built in, or via a setting), make that patch's commit empty and delete ${DIR}/<id>/ — the sync removes it.`;
};

// src/build/types.ts
var lastStep = ({ steps }) => steps.at(-1) ?? steps[0];
var stepAt = ({ steps }, index) => {
  const step = steps[index];
  if (step === undefined) {
    throw new RangeError(`the build has ${steps.length} steps, not ${index + 1}`);
  }
  return step;
};
var stepPairs = ([first, ...rest]) => {
  let from = first;
  return rest.map((to) => {
    const pair = { from, to };
    from = to;
    return pair;
  });
};

// src/build/heal.ts
var CONFLICT_MARKER = /^(?:<{7} ours|>{7} theirs)\r?$/mu;
var isCommand = (value) => isText(value) && value.trim() !== "";
var checksIn = (dir) => {
  const written = parseJson(readText(configFile(dir)), isObject2);
  if (written === undefined) {
    return;
  }
  const checks = {};
  for (const key of CHECKS) {
    if (has(written, key, isCommand)) {
      checks[key] = written[key];
    }
  }
  return checks;
};
var keepChecks = (config, written) => {
  if (config.verify !== undefined) {
    return;
  }
  if (written === undefined) {
    say(`the agent left ${DIR}/config.json unreadable, so the checks it picked weren't kept`);
    return;
  }
  for (const key of CHECKS) {
    const command = written[key];
    if (config[key] === undefined && command !== undefined) {
      config[key] = command;
      config.picked = { ...config.picked, [key]: command };
    }
  }
};
var nothingLeftButDeletions = (config, build, healing) => healing.left !== undefined && healing.left.conflicted.length === 0 && healing.left.rejected.length === 0 && healing.left.missed.length === 0 && !run("git", ["diff", "--quiet", healing.step, healing.before, "--", ...sourcePaths(config)], build.dir).ok;
var keepHeal = (config, build, healing) => {
  const { id, step, left, rejects, before, fresh } = healing;
  const doing = fresh ? "building" : "healing";
  git(build.dir, "reset", "--soft", "--quiet", step);
  const removed = !existsSync7(patchDoc(build.dir, id));
  const written = checksIn(build.dir);
  restoreControl(build.dir, step);
  if (removed) {
    keepChecks(config, written);
    reset(build.dir, step);
    build.upstreamHas.set(id, "upstream already matches its intent");
    return;
  }
  const marked = (left?.conflicted ?? []).filter((file) => {
    const conflicted = path8.join(build.dir, file);
    return existsSync7(conflicted) && CONFLICT_MARKER.test(readFileSync6(conflicted, "utf8"));
  });
  if (marked.length > 0) {
    throw new AutoforkError(`the agent left conflict markers in ${marked.join(", ")} while ${doing} ${id}`);
  }
  if (workingTree(build.dir, rejects) === before && !nothingLeftButDeletions(config, build, healing)) {
    throw new AutoforkError(`the agent changed nothing while ${doing} ${id}`);
  }
  keepChecks(config, written);
  build.healed.set(id, fresh ? "built" : "healed");
};
var heal = async (config, build, id, broken, patch) => {
  prepared(config, build);
  const left = patch === undefined ? undefined : merge(build.dir, patch.file, config);
  const rejects = left?.rejected.map((file) => `${file}.rej`) ?? [];
  const healing = {
    id,
    step: lastStep(build),
    left,
    rejects,
    before: workingTree(build.dir, rejects),
    fresh: unbuilt(build.dir, id)
  };
  const prompt = healPrompt(config, build, id, broken + (left === undefined ? "" : unfinished(left, build.source, patch?.from)));
  const doing = healing.fresh ? "building" : "healing";
  say(`${doing} ${id}`);
  try {
    if (!await runAgent(config, build.dir, id, prompt, bot)) {
      throw new AutoforkError(`the agent failed while ${doing} ${id}`);
    }
    keepHeal(config, build, healing);
  } finally {
    for (const file of rejects) {
      rmSync4(path8.join(build.dir, file), { force: true });
    }
  }
};

// src/build/fix.ts
import { existsSync as existsSync8 } from "node:fs";
import path9 from "node:path";

// src/patches/id.ts
import { spawnSync as spawnSync4 } from "node:child_process";
var patchId = (config, dir, from, to) => spawnSync4("git", ["patch-id", "--stable"], {
  cwd: dir,
  input: gitBytes(dir, "diff-tree", "-p", "-U0", "--binary", from, to, "--", ...sourcePaths(config))
}).stdout.toString().split(" ")[0] ?? "";

// src/build/fix.ts
var passesAt = (config, build, step) => failureAt(config, build, step) === undefined;
var justRebuiltFails = (config, build, ids, alone) => {
  const last = ids.findLastIndex((id) => build.healed.has(id));
  return last !== -1 && (last === 0 || !alone || passesAt(config, build, stepAt(build, last))) && (last === ids.length - 1 || !passesAt(config, build, stepAt(build, last + 1)));
};
var removeWhatUpstreamHas = (build, ids) => {
  const removing = new Set;
  for (const id of ids) {
    if (!existsSync8(patchDoc(build.dir, id)) && !build.upstreamHas.has(id)) {
      build.upstreamHas.set(id, "upstream already matches its intent");
      build.healed.delete(id);
      removing.add(id);
    }
  }
  return removing;
};
var requireOneCommitPerPatch = (build, ids, check) => {
  const base = build.steps[0];
  const rebasing = ["rebase-merge", "rebase-apply"].some((state) => existsSync8(path9.resolve(build.dir, git(build.dir, "rev-parse", "--git-path", state))));
  if (rebasing) {
    throw new AutoforkError(`the agent left a rebase unfinished while fixing ${check}`);
  }
  const onUpstream = run("git", ["merge-base", "--is-ancestor", base, "HEAD"], build.dir).ok;
  if (!onUpstream || git(build.dir, "log", "--reverse", "--format=%s", `${base}..HEAD`) !== ids.join(`
`)) {
    throw new AutoforkError(`the agent's commits on upstream aren't ${ids.join(", ")}, one per patch in that order, so nothing was pushed`);
  }
};
var readBackPatches = (config, build, ids, removing) => {
  const was = stepPairs(build.steps);
  const base = build.steps[0];
  build.steps = [base, ...git(build.dir, "rev-list", "--reverse", `${base}..HEAD`).split(`
`)];
  const now = stepPairs(build.steps);
  for (const [index, id] of ids.entries()) {
    const before = was[index];
    const after = now[index];
    const wasId = before === undefined ? "" : patchId(config, build.dir, before.from, before.to);
    const nowId = after === undefined ? "" : patchId(config, build.dir, after.from, after.to);
    if (build.upstreamHas.has(id)) {
      if (nowId) {
        throw new AutoforkError(removing.has(id) ? `the agent removed ${id} but left its change in, so nothing was pushed` : `the agent's fix changed ${id}, which upstream already has, so nothing was pushed`);
      }
    } else if (wasId && !nowId) {
      throw new AutoforkError(`the agent's fix left ${id} with nothing to add, so nothing was pushed: say in the PATCH.md files which patch makes which change, or merge them into one`);
    } else if (nowId !== wasId) {
      build.healed.set(id, build.healed.get(id) ?? "healed");
    }
  }
};
var fix = async (config, build, failed, from, alone) => {
  const ids = config.patches.slice(0, build.steps.length - 1);
  const command = config[failed.check] ?? "";
  if (ids.every((id) => build.upstreamHas.has(id))) {
    if (ids.length < config.patches.length) {
      return;
    }
    throw new AutoforkError(`${failed.check} fails on upstream ${short(build.source)}, which has every patch: ${command}`);
  }
  if (justRebuiltFails(config, build, ids, alone)) {
    const last = ids.findLast((id) => build.healed.has(id)) ?? "";
    say(`${failed.check} fails with ${last}, which an agent just built, so run it again`);
    if (passesAt(config, build, lastStep(build))) {
      return;
    }
    throw new AutoforkError(`${failed.check} fails with ${last}, which the agent ${build.healed.get(last) ?? ""}: ${command}`);
  }
  const top = lastStep(build);
  reset(build.dir, top);
  if (failed.check === "verify") {
    prepared(config, build);
  }
  say(`fixing ${failed.check} in the patches`);
  const prompt = fixPrompt(config, build, ids, failed, from);
  if (!await runAgent(config, build.dir, `${failed.check} fix`, prompt, bot)) {
    throw new AutoforkError(`the agent failed while fixing ${failed.check}`);
  }
  const removing = removeWhatUpstreamHas(build, ids);
  requireOneCommitPerPatch(build, ids, failed.check);
  git(build.dir, "reset", "--quiet");
  restoreControl(build.dir, top);
  if (!run("git", ["diff", "--cached", "--quiet"], build.dir).ok) {
    gitWith(build.dir, bot, "commit", "--amend", "--quiet", "--no-verify", "--allow-empty", "--no-edit");
  }
  readBackPatches(config, build, ids, removing);
  build.ready = undefined;
  const still = failureAt(config, build, lastStep(build));
  if (still !== undefined) {
    throw new AutoforkError(`${still.check} still fails after the agent's fix: ${config[still.check] ?? ""}`);
  }
};

// src/build/verify.ts
var guard = (config, build, from, check) => {
  let broke = config.patches.length === 0;
  if (!broke && from !== build.source) {
    say(`verify with upstream ${short(from)} alone, where the fork was`);
    broke = failureAt(config, build, from) === undefined;
  }
  if (broke) {
    throw new AutoforkError(`${check} fails on upstream ${short(build.source)} itself: ${config[check] ?? ""}`);
  }
  say(`${check} fails on upstream alone where the fork was too, so the patches are what make it pass`);
};
var dropPicked = (config, check) => {
  say(`\`${config[check] ?? ""}\` fails on upstream alone, so the checks an agent picked are dropped and the next agent that builds or heals a patch picks new ones`);
  for (const key of Object.keys(config.picked ?? {})) {
    if (key === "setup" || key === "verify") {
      config[key] = undefined;
    }
  }
  config.picked = undefined;
};
var settle = async (config, build, from) => {
  const failed = failureAt(config, build, lastStep(build));
  if (failed === undefined) {
    return;
  }
  const patched = build.steps.length > 1 && (from !== undefined || config.picked !== undefined);
  if (patched) {
    say(`${failed.check} fails, verify with upstream ${short(build.source)} alone`);
  }
  const aloneFailed = patched ? failureAt(config, build, build.steps[0]) : failed;
  if (aloneFailed !== undefined) {
    const { check } = aloneFailed;
    const yours = config.verify !== undefined && config.picked?.verify === undefined;
    if (!yours && config.picked?.[check] !== undefined) {
      dropPicked(config, check);
      await settle(config, build, from);
      return;
    }
    if (from !== undefined) {
      guard(config, build, from, check);
    }
    if (build.steps.length <= config.patches.length) {
      return;
    }
  }
  if (from === undefined) {
    throw new WaitError(`${failed.check} fails, so a patch needs rebuilding`);
  }
  await fix(config, build, failed, from, aloneFailed === undefined);
};
var verify = async (config, build, from) => {
  if (config.setup === undefined && config.verify === undefined) {
    return;
  }
  try {
    await settle(config, build, from);
  } finally {
    reset(build.dir, lastStep(build));
  }
};

// src/build/build.ts
var fitsUpFront = (config, build, buildNew) => {
  const broken = config.patches.filter((id) => {
    if (unbuilt(build.dir, id)) {
      return buildNew;
    }
    const fits = apply(build.dir, patchFile(build.dir, id), config);
    if (fits) {
      commit(build.dir, id);
    }
    return !fits;
  });
  reset(build.dir, build.steps[0]);
  git(build.dir, "clean", "-fdxq");
  const short = broken.length > 0 ? shortfall(build.dir, config.limits, broken.length) : undefined;
  if (short !== undefined) {
    throw new NoRoomError(`${broken.join(", ")} wait${broken.length === 1 ? "s" : ""}: ${short.full}`);
  }
};
var place = async (config, build, id, options, folded) => {
  const { dir } = build;
  const file = patchFile(dir, id);
  const { healFrom } = options;
  if (unbuilt(dir, id) ? options.buildNew === true : !apply(dir, file, config)) {
    if (healFrom === undefined && folded === undefined) {
      throw new WaitError(`${id} doesn't apply to ${short(build.source)}`);
    }
    await verify(config, build, healFrom);
    await heal(config, build, id, folded === undefined ? `Upstream changed, and patch "${id}" no longer applies cleanly.` : `The fork's owner changed patch "${folded}", and patch "${id}" no longer applies cleanly on top of it.`, unbuilt(dir, id) ? undefined : { file, from: healFrom });
  } else if (!unbuilt(dir, id) && !changed(dir)) {
    build.upstreamHas.set(id, "the same change, line for line");
  }
  if (options.fold?.id !== id || apply(dir, options.fold.patch, config)) {
    return folded;
  }
  say(`your changes to ${id} touch lines a later patch changes too, so an agent rebuilds ${id} with them from its PATCH.md`);
  apply(dir, file, config);
  git(dir, "add", "-A");
  await heal(config, build, id, `The fork's owner changed patch "${id}", and their change was made with later patches applied, so git couldn't fit it on "${id}" alone.`, { file: options.fold.patch });
  return id;
};
var build = async (root, config, base, options) => {
  const dir = worktree(root, base);
  const built = {
    dir,
    source: base,
    steps: [commit(dir, `upstream ${short(base)}`)],
    healed: new Map,
    upstreamHas: new Map
  };
  if (options.healFrom !== undefined) {
    fitsUpFront(config, built, options.buildNew === true);
  }
  let folded;
  for (const id of config.patches) {
    folded = await place(config, built, id, options, folded);
    built.steps.push(commit(dir, id));
  }
  return built;
};

// src/build/compare.ts
var compare = async (root, config, against, base = baseline(root)) => {
  const rebuilt = await build(root, config, base, {});
  try {
    const top = lastStep(rebuilt);
    const drift = git(root, "diff-tree", "-r", "--name-only", top, against, "--", ...sourcePaths(config));
    return { base, rebuilt: top, drift: drift.split(`
`).filter(Boolean) };
  } finally {
    cleanup(root, rebuilt.dir);
  }
};

// src/config/write.ts
import { existsSync as existsSync9, mkdirSync as mkdirSync2, readFileSync as readFileSync7, writeFileSync as writeFileSync5 } from "node:fs";
import path10 from "node:path";
var keepPatches = (dir) => {
  const file = path10.join(dir, DIR, ".gitignore");
  if (!existsSync9(file)) {
    writeFileSync5(file, `!*.patch
!*.md
!*.json
`);
  }
};
var writeConfig = (dir, { upstream, follow, setup, generated, verify, agent, green, limits }) => {
  mkdirSync2(path10.join(dir, DIR), { recursive: true });
  writeFileSync5(configFile(dir), `${JSON.stringify({ upstream, follow, setup, generated, verify, agent, green, limits }, null, 2)}
`);
  keepPatches(dir);
};
var saveConfig = (target, { follow, picked }) => {
  const saved = parseJson(readFileSync7(configFile(target), "utf-8"), isObject2);
  if (saved === undefined) {
    throw new AutoforkError(`${DIR}/config.json isn't valid JSON`);
  }
  const config = { ...saved, follow, picked };
  if (JSON.stringify(config) !== JSON.stringify(saved)) {
    writeFileSync5(configFile(target), `${JSON.stringify(config, null, 2)}
`);
  }
};

// src/patches/note.ts
import { existsSync as existsSync10, mkdirSync as mkdirSync3, writeFileSync as writeFileSync6 } from "node:fs";
import path11 from "node:path";
var NOTE = "fork-readme";
var readmeToNote = (root, base, drift) => {
  const readme = git(root, "ls-tree", "--name-only", base).split(`
`).find((file) => /^readme\.md$/iu.test(file));
  const skipped = readme === undefined || drift.includes(readme) || existsSync10(path11.join(root, DIR, NOTE));
  const text = skipped ? "" : git(root, "show", `${base}:${readme}`);
  return text.trim() === "" || text.includes("autofork.com") ? undefined : readme;
};
var addNote = (root, upstream, base, drift) => {
  const readme = readmeToNote(root, base, drift);
  if (readme !== undefined) {
    const name = path11.basename(upstream).replace(/\.git$/u, "");
    mkdirSync3(path11.join(root, DIR, NOTE), { recursive: true });
    writeFileSync6(patchDoc(root, NOTE), `One line under the README's title says this is a personal fork of ${name} that updates itself with autofork, linking ${name}, https://autofork.com and this fork's \`${DIR}/\` folder. The rest of the README stays as upstream wrote it.

To drop the line, delete it from the README and delete this folder, in the same commit.
`);
  }
  return readme;
};

// src/cli/setup.ts
var KEEPS_ID_TOKEN = /^\s*(?:id-token:\s*['"]?write|permissions:\s*['"]?write-all)/mu;
var commandFlag = (args, name) => {
  const command = flag(args, name);
  return command === "" ? undefined : command;
};
var options = (args) => {
  const setup = commandFlag(args, "--setup");
  const generated = flag(args, "--generated")?.split(",");
  if (generated !== undefined && setup === undefined) {
    throw new AutoforkError("--generated files are rebuilt by --setup, so set it too");
  }
  const asked = flag(args, "--every");
  const every = asked !== undefined && isEvery(asked) ? asked : undefined;
  if (args.includes("--every") && every === undefined) {
    throw new AutoforkError(`--every takes ${Object.keys(EVERY).join(", ")}, not ${asked ?? "nothing"}`);
  }
  return {
    follow: flag(args, "--follow"),
    setup,
    generated,
    verify: commandFlag(args, "--verify"),
    every
  };
};
var privacyOf = (root, every) => {
  const repo = every === undefined ? origin(root) : "";
  const asked = repo === "" ? undefined : run("gh", ["api", `repos/${repo}`, "--jq", ".private"], root);
  return {
    asked: asked !== undefined,
    answer: asked?.ok === true ? asked.out.toString().trim() : undefined
  };
};
var writeWorkflow = (root, upstream, every) => {
  const file = path12.join(root, OWN_WORKFLOW);
  mkdirSync4(path12.join(root, WORKFLOWS), { recursive: true });
  if (existsSync11(file)) {
    if (every !== undefined || !KEEPS_ID_TOKEN.test(readFileSync8(file, "utf-8"))) {
      say(`Kept your ${OWN_WORKFLOW} as it is: its cron line is the schedule, and reporting agent runs needs \`id-token: write\` in its permissions.`);
    }
    return;
  }
  const { asked, answer } = privacyOf(root, every);
  const hourly = asked && answer !== "false";
  if (hourly) {
    say(`${answer === "true" ? "This repo is private" : "Couldn't tell whether this repo is private"}, and a private repo's scheduled runs bill Actions minutes, so it checks hourly (--every 1h).`);
  }
  writeFileSync7(file, workflow({
    branch: git(root, "branch", "--show-current") || defaultBranch(root, upstream),
    cron: EVERY[every ?? (hourly ? "1h" : "15m")],
    site,
    workflowTokens: false
  }));
};
var tellWhatItFollows = (upstream, follow, chosen) => {
  if ("branch" in parseFollow(follow)) {
    say(`autofork follows ${upstream}'s ${follow} branch${chosen ? "" : ", since it has no releases"}.`);
  } else {
    say(`autofork follows ${upstream}'s ${follow === "releases" ? "" : `${follow} `}releases.`);
  }
};
var BLOB = /^\d+ blob (?<sha>\w+)\t(?<file>.+)$/u;
var untouchedWorkflows = (root, base) => git(root, "ls-tree", base, `${WORKFLOWS}/`).split(`
`).flatMap((entry) => {
  const { sha, file } = BLOB.exec(entry)?.groups ?? {};
  return sha !== undefined && file !== undefined && file !== OWN_WORKFLOW && existsSync11(path12.join(root, file)) && git(root, "hash-object", "--", file) === sha ? [file] : [];
});
var setup = async (root, upstream, { every, ...chosen }) => {
  if (existsSync11(configFile(root))) {
    throw new AutoforkError(`${DIR}/config.json already exists`);
  }
  const follow = chosen.follow ?? await defaultFollow(root, upstream);
  const config = { ...chosen, upstream, follow, limits: LIMITS };
  await fetchUpstream(root, config);
  const base = baseline(root);
  writeConfig(root, config);
  writeWorkflow(root, upstream, every);
  const { drift } = await compare(root, { ...config, patches: [] }, workingTree(root), base);
  const readme = addNote(root, upstream, base, drift);
  const untouched = untouchedWorkflows(root, base);
  for (const file of untouched) {
    rmSync5(path12.join(root, file));
  }
  tellWhatItFollows(upstream, follow, chosen.follow !== undefined);
  if (untouched.length > 0) {
    say(`Removed the ${untouched.length === 1 ? "workflow" : `${untouched.length} workflows`} the fork copied from upstream and never changed, since they'd run here too.`);
  }
  if (readme !== undefined) {
    say(`The first sync with an agent adds a line to ${readme} saying this is a personal fork kept current by autofork. To skip it, delete ${DIR}/${NOTE}/.`);
  }
  if (drift.length > 0) {
    say(`Your branch already changes ${drift.length} file${drift.length === 1 ? "" : "s"}. Save them as a patch: write ${DIR}/<id>/PATCH.md, then autofork save <id>`);
  }
  return drift;
};
var ghApi = (root, ...args) => {
  const result = run("gh", ["api", ...args], root);
  return result.ok ? parseJson(result.out.toString(), isObject2) : undefined;
};
var forkOn = (root, repo) => {
  const answer = ghApi(root, `repos/${repo}`);
  return has(answer, "fork", (fork) => fork === true) ? {
    parent: has(answer, "parent", (parent) => has(parent, "full_name", isText)) ? answer.parent.full_name : undefined,
    description: has(answer, "description", isText) ? answer.description.trim() : "",
    login: has(answer, "owner", (owner) => has(owner, "login", isText)) ? answer.owner.login : ""
  } : undefined;
};
var ownerName = (root, login) => {
  const owner = ghApi(root, `users/${login}`);
  const name = has(owner, "name", isText) ? owner.name.trim() : undefined;
  const called = has(owner, "type", (type) => type === "User") ? name?.split(/\s+/u)[0] : name;
  return called === undefined || called === "" ? login : called;
};
var parentOf = (root) => {
  const repo = origin(root);
  return repo === "" ? undefined : forkOn(root, repo)?.parent;
};
var claim = (root, upstream) => {
  const repo = origin(root);
  const fork = repo === "" ? undefined : forkOn(root, repo);
  if (fork === undefined) {
    return;
  }
  run("gh", ["api", "-X", "PUT", `repos/${repo}/actions/permissions`, "-F", "enabled=true"], root);
  run("gh", ["repo", "edit", repo, "--enable-issues"], root);
  if (fork.parent?.toLowerCase() !== githubRepo(upstream)?.toLowerCase()) {
    return;
  }
  if (/autofork/iu.test(fork.description)) {
    return;
  }
  const who = ownerName(root, fork.login);
  ghApi(root, "-X", "PATCH", `repos/${repo}`, "-f", `description=${[`${who}'s autofork`, fork.description].filter(Boolean).join(" · ")}`);
};

// src/cli/fork.ts
var OWNER_REPO = /^[\w.-]+\/(?<name>[\w.-]+)$/u;
var secretSet = (root, repo) => claudeToken !== undefined && run("gh", ["secret", "set", "CLAUDE_CODE_OAUTH_TOKEN", "--repo", repo, "--body", claudeToken], root).ok;
var fork = async (cwd, args) => {
  const [upstream = ""] = args;
  const name = OWNER_REPO.exec(upstream)?.groups?.name;
  if (name === undefined) {
    throw new AutoforkError(`usage: autofork fork <owner/repo> ${FORK_OPTIONS}`);
  }
  const chosen = options(args);
  if (!run("gh", ["repo", "fork", upstream, "--clone", "--default-branch-only"], cwd).ok) {
    throw new AutoforkError("gh couldn't fork it. Is the GitHub CLI installed and logged in?");
  }
  const root = path13.join(cwd, name);
  await setup(root, upstream, chosen);
  claim(root, upstream);
  const repo = origin(root);
  const secret = secretSet(root, repo);
  git(root, "add", DIR, WORKFLOWS);
  git(root, "commit", "--quiet", "-m", `autofork: follow ${upstream}`);
  git(root, "push", "--quiet");
  say(`${repo} now keeps itself current with ${upstream}. It's cloned in ./${path13.basename(root)}.`);
  if (!secret) {
    say(signIn2(` --repo ${repo}`));
  }
  say(LINK_HINT.replace("npx", `cd ${path13.basename(root)} && npx`));
};

// src/cli/init.ts
var init = async (root, args) => {
  const [named = ""] = args;
  const upstream = named === "" || named.startsWith("-") ? parentOf(root) : named;
  if (upstream === undefined) {
    throw new AutoforkError(`couldn't tell this fork's upstream from GitHub, so name it: autofork init <owner/repo | git url> ${FORK_OPTIONS}`);
  }
  const drift = await setup(root, upstream, options(args));
  claim(root, upstream);
  const mine = origin(root);
  say(`${drift.length > 0 ? "Then commit" : "Commit"} and push, and the fork follows upstream.`);
  say(signIn2(mine === "" ? "" : ` --repo ${mine}`));
  say(LINK_HINT);
};

// src/cli/link.ts
import { setTimeout as sleep } from "node:timers/promises";
var POLL = 3000;
var WAIT = 600000;
var answerOf = async (response) => {
  if (!response.ok && response.status < 500 && response.status !== 429) {
    throw new AutoforkError(`${site}/api/link answered ${response.status}: ${await response.text()}`);
  }
  const answer = response.ok ? await readBody(response, isObject2) : undefined;
  return answer === undefined ? undefined : has(answer, "linked", (value) => value === true);
};
var linked = async (ask) => {
  let answer;
  try {
    answer = await answerOf(await fetch(`${site}/api/link`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ask),
      signal: AbortSignal.timeout(1e4)
    }));
  } catch (error) {
    if (error instanceof AutoforkError) {
      throw error;
    }
  }
  return answer;
};
var linkedBefore = async (ask, deadline) => {
  if (Date.now() >= deadline) {
    return false;
  }
  await sleep(POLL);
  return await (await linked(ask) === true || linkedBefore(ask, deadline));
};
var link = async (root) => {
  const [owner = "", name] = origin(root).split("/");
  if (name === undefined || name === "") {
    throw new AutoforkError("run autofork link inside a clone of your fork on GitHub");
  }
  const ask = { owner, name };
  const now = await linked(ask);
  if (now === undefined) {
    throw new AutoforkError(`can't reach ${site}, try again in a minute`);
  }
  if (!now) {
    const fetched = run("git", ["fetch", "--quiet", "origin", "HEAD"], root);
    if (!fetched.ok) {
      throw new AutoforkError(`can't fetch ${owner}/${name}: ${fetched.err}`);
    }
    if (!run("git", ["cat-file", "-e", `FETCH_HEAD:${DIR}/config.json`], root).ok) {
      throw new AutoforkError(`push ${DIR}/config.json to ${owner}/${name}'s default branch first`);
    }
    const page = `${site}/link/${owner}/${name}`;
    say(`finish linking in your browser: ${page}`);
    openInBrowser(page);
    if (!await linkedBefore(ask, Date.now() + WAIT)) {
      throw new AutoforkError(`not linked yet: finish at ${page}, then run autofork link again`);
    }
  }
  say("linked: autofork.com starts it within a minute of upstream changing.");
};

// src/cli/save.ts
import { existsSync as existsSync14, rmSync as rmSync7, writeFileSync as writeFileSync9 } from "node:fs";
import path16 from "node:path";

// src/build/refresh.ts
import { existsSync as existsSync12, rmSync as rmSync6, writeFileSync as writeFileSync8 } from "node:fs";
import path14 from "node:path";
var refresh2 = (target, config, build) => {
  keepPatches(target);
  const pairs = stepPairs(build.steps);
  for (const [index, id] of config.patches.entries()) {
    if (build.upstreamHas.has(id)) {
      continue;
    }
    const pair = pairs[index];
    const diff = pair === undefined ? Buffer.alloc(0) : gitBytes(build.dir, "diff-tree", "-p", "--binary", "--full-index", pair.from, pair.to, "--", ...sourcePaths(config));
    if (diff.length > 0 || existsSync12(patchFile(target, id))) {
      writeFileSync8(patchFile(target, id), diff);
    }
  }
  for (const id of build.upstreamHas.keys()) {
    rmSync6(path14.join(target, DIR, id), { recursive: true, force: true });
  }
};

// src/config/read.ts
import { existsSync as existsSync13, readdirSync, readFileSync as readFileSync9 } from "node:fs";
import path15 from "node:path";

// src/config/limits.ts
var LIMITS_TAKE_NUMBERS = `"limits" in ${DIR}/config.json takes whole numbers, like ${JSON.stringify(LIMITS)}. Replace "rebuilds" with "runs" and remove "month" and "rebuild". Dollar limits no longer apply`;
var isLimits = (value) => value === undefined || isObject2(value) && !Array.isArray(value) && Object.entries(value).every(([key, limit]) => validLimit(key, limit));

// src/config/read.ts
var discover = (root) => readdirSync(path15.join(root, DIR), { withFileTypes: true }).filter((entry) => entry.isDirectory() && existsSync13(patchDoc(root, entry.name))).map((entry) => entry.name).toSorted();
var readWritten = (root) => {
  let raw;
  try {
    raw = JSON.parse(readFileSync9(configFile(root), "utf-8"));
  } catch (error) {
    throw new AutoforkError(`${DIR}/config.json isn't valid JSON: ${messageOf(error)}`);
  }
  if (!has(raw, "upstream", isFilled)) {
    throw new AutoforkError(`${DIR}/config.json needs "upstream", like "owner/repo"`);
  }
  return raw;
};
var commandAt = (written, key) => has(written, key, isFilled) ? written[key] : undefined;
var pickedChecks = (written, own) => {
  const saved = has(written, "picked", isObject2) ? written.picked : undefined;
  const picked = {};
  for (const key of CHECKS) {
    const pick = has(saved, key, isFilled) ? saved[key] : undefined;
    if (own[key] === undefined && pick !== undefined) {
      picked[key] = pick;
    }
  }
  return Object.keys(picked).length > 0 ? picked : undefined;
};
var readConfig = async (root) => {
  if (!existsSync13(configFile(root))) {
    throw new AutoforkError("no .autofork/config.json here. Start with: autofork init <owner/repo>");
  }
  const written = readWritten(root);
  const setup = commandAt(written, "setup");
  const verify = commandAt(written, "verify");
  const generated = has(written, "generated", isTextList) ? written.generated : undefined;
  if (generated !== undefined && generated.length > 0 && setup === undefined) {
    throw new AutoforkError(`"generated" files are rebuilt by "setup", so set your own in ${DIR}/config.json`);
  }
  if (!has(written, "limits", isLimits)) {
    throw new AutoforkError(LIMITS_TAKE_NUMBERS);
  }
  const follow = has(written, "follow", isText) ? written.follow : await defaultFollow(root, written.upstream);
  const picked = pickedChecks(written, { setup, verify });
  return {
    upstream: written.upstream,
    follow,
    setup: setup ?? picked?.setup,
    generated,
    verify: verify ?? picked?.verify,
    agent: commandAt(written, "agent"),
    green: has(written, "green", isBoolean) ? written.green : undefined,
    limits: { ...LIMITS, ...written.limits },
    picked,
    patches: discover(root)
  };
};

// src/cli/save.ts
var save2 = async (root, args) => {
  const [id] = args;
  if (id === undefined || !PATCH_ID.test(id)) {
    throw new AutoforkError("usage: autofork save <id>   (id like fix-login)");
  }
  if (!existsSync14(patchDoc(root, id))) {
    throw new AutoforkError(`write ${DIR}/${id}/PATCH.md first: the intent (what you want and why)`);
  }
  requireIntent(root, id);
  const config = await readConfig(root);
  await fetchUpstream(root, config);
  const files = workingTree(root);
  const { base, rebuilt, drift } = await compare(root, config, files);
  if (drift.length === 0) {
    say(`nothing to save: your code matches what the patches build. Push ${DIR}/${id}/PATCH.md as it is and the next sync has an agent build it.`);
    return;
  }
  const fold = path16.join(gitDir(root), "autofork-fold.patch");
  writeFileSync9(fold, gitBytes(root, "diff-tree", "-p", "--binary", "--full-index", rebuilt, files, "--", ...sourcePaths(config)));
  const result = await build(root, config, base, { fold: { id, patch: fold } });
  try {
    refresh2(root, config, result);
    say(`saved ${drift.length} file${drift.length === 1 ? "" : "s"} to ${DIR}/${id}. Commit and push.`);
  } finally {
    rmSync7(fold, { force: true });
    cleanup(root, result.dir);
  }
};

// src/cli/status.ts
var noteOn = (root, id) => unbuilt(root, id) ? "  (not built yet)" : "";
var status = async (root) => {
  const config = await readConfig(root);
  await fetchUpstream(root, config);
  const { base, drift } = await compare(root, config, workingTree(root));
  const behind = git(root, "rev-list", "--count", "--first-parent", `${base}..refs/autofork/upstream`);
  say(`${config.upstream} at ${short(base)}, ${behind} commit${behind === "1" ? "" : "s"} behind upstream`);
  for (const id of discover(root)) {
    say(`  ${id}${noteOn(root, id)}`);
  }
  if (drift.length > 0) {
    say(`not in any patch yet:
  ${drift.join(`
  `)}`);
  }
};

// src/upstream/green.ts
var RED = new Set(["failure", "timed_out", "action_required", "startup_failure"]);
var isConclusion = (value) => value === null || isText(value);
var isCheckRun = (value) => has(value, "conclusion", isConclusion);
var isCheckRunList = (value) => Array.isArray(value) && value.every(isCheckRun);
var isCheckRuns = (value) => has(value, "total_count", isNumber) && has(value, "check_runs", isCheckRunList);
var passedFrom = async (repo, sha, page, read) => {
  const response = await githubApi(`repos/${repo}/commits/${sha}/check-runs?per_page=100&page=${page}`);
  const runs = response.ok ? await readBody(response, isCheckRuns) : undefined;
  if (runs === undefined) {
    say(`can't read upstream checks (${response.status}), using upstream's tip`);
    return;
  }
  if (runs.check_runs.some(({ conclusion }) => conclusion === null || conclusion === "" || RED.has(conclusion))) {
    return false;
  }
  const total = read + runs.check_runs.length;
  return runs.check_runs.length === 0 || total >= runs.total_count ? true : await passedFrom(repo, sha, page + 1, total);
};
var firstGreen = async (repo, [sha, ...older]) => {
  if (sha === undefined) {
    return false;
  }
  const passed = await passedFrom(repo, sha, 1, 0);
  if (passed === undefined) {
    return;
  }
  return passed ? sha : await firstGreen(repo, older);
};
var newestGreen = async (root, config, base, tip) => {
  const repo = githubRepo(config.upstream);
  if (config.green === false || !("branch" in parseFollow(config.follow)) || repo === undefined) {
    return tip;
  }
  const commits = git(root, "rev-list", "--first-parent", "--max-count=30", `${base}..${tip}`).split(`
`).filter(Boolean);
  if (commits.length === 0) {
    return tip;
  }
  const green = await firstGreen(repo, commits);
  if (green === undefined) {
    return tip;
  }
  if (green === false) {
    say(`no newer upstream commit has passed its checks yet, staying on ${short(base)}`);
    return base;
  }
  if (green !== tip) {
    say(`upstream's tip isn't green yet, using ${short(green)}`);
  }
  return green;
};

// src/workflows/update.ts
var workflowsBehind = (root, since, source) => {
  const files = (...args) => git(root, "diff", "--name-only", "--no-renames", ...args, "--", WORKFLOWS).split(`
`);
  const upstreamChanged = new Set(files(since, source));
  return files("--diff-filter=MD", "HEAD", source).filter((file) => file !== "" && upstreamChanged.has(file));
};
var updatePrompt = (upstream, files, range) => `You are keeping a patched fork of ${upstream} in sync. The workflows in ${WORKFLOWS}/ are the fork's own copies, and upstream changed ${files.join(", ")}: git diff ${range} -- ${WORKFLOWS}

Bring into this fork's copies what it needs from those changes, and keep what the fork does differently. Add a workflow only where upstream split or renamed one the fork keeps. Only what you change in ${WORKFLOWS}/ is kept, except autofork.yml, and the sync commits it.`;
var workflowAgent = async (config, build, prompt) => {
  let ran;
  try {
    ran = await runAgent(config, build.dir, "workflow update", prompt);
  } catch (error) {
    if (!(error instanceof AutoforkError)) {
      throw error;
    }
    say(`workflow update ${error instanceof NoRoomError ? `has no room: ${error.why}` : `can't run: ${error.message}`}. The workflows stay as they were, and later syncs won't bring them over.`);
  }
  return ran;
};
var keepWorkflowChanges = (dir, head) => {
  const rest = [".", `:(exclude)${WORKFLOWS}`];
  git(dir, "checkout", "--", ...rest);
  git(dir, "clean", "-fdq", "--", ...rest);
  run("git", ["checkout", "--", OWN_WORKFLOW], dir);
  git(dir, "clean", "-fq", "--", OWN_WORKFLOW);
  git(dir, "add", "-A", "--", WORKFLOWS);
  return git(dir, "diff", "--cached", "--name-only", "--no-renames", head, "--", WORKFLOWS).split(`
`).filter(Boolean);
};
var updateWorkflows = async (config, build, files, range) => {
  const head = git(build.dir, "rev-parse", "HEAD");
  say(`bringing upstream's changes into ${files.join(", ")}`);
  const ran = await workflowAgent(config, build, updatePrompt(config.upstream, files, range));
  git(build.dir, "reset", "--quiet", head);
  if (ran === false) {
    say("the agent failed while updating workflows, so they stay as they were");
  }
  if (ran !== true) {
    reset(build.dir);
  }
  return ran === true ? keepWorkflowChanges(build.dir, head) : undefined;
};

// src/cli/sync.ts
var keepsUntracked = (base, drift) => `these files differ from what your patches build, so a sync would drop them:
  ${drift.join(`
  `)}
Where one is just an old copy of upstream's, take upstream's first: git checkout ${short(base)} -- <file>, or git rm <file> if upstream had it and deleted it. Then save the fork's own changes, on top of upstream's copies, as a patch: write ${DIR}/<id>/PATCH.md, then run autofork save <id>`;
var rebuild = async (sync) => {
  const { root, config, args, source, healFrom, buildNew, behind, range } = sync;
  try {
    const result = await build(root, config, source, { healFrom, buildNew });
    await verify(config, result, healFrom);
    regenerate(config, result);
    if (behind.length === 0 || args.includes("--no-workflows")) {
      return { result, updated: undefined };
    }
    if (healFrom === undefined) {
      throw new WaitError("upstream changed workflows this fork keeps");
    }
    return { result, updated: await updateWorkflows(config, result, behind, range) };
  } catch (error) {
    if (!(error instanceof WaitError)) {
      throw error;
    }
    if (error instanceof NoRoomError) {
      say(`autofork: ${error.message}`);
      output({ result: "waiting", limits: error.message });
    } else {
      say(`autofork: ${error.message}. The next run that heals rebuilds it.`);
      output({ result: "waiting" });
    }
    return;
  }
};
var syncMessage = ({ config, source, behind, range }, { result, updated }) => {
  const lines = [
    ...[...result.healed].map(([id, done]) => `${done} ${id}`),
    ...[...result.upstreamHas].map(([id, reason]) => `removed ${id}: ${reason}`),
    ...updated === undefined ? behind.map((file) => `upstream changed ${file} in ${range}`) : updated.map((file) => `brought upstream's changes to ${file} in ${range}`)
  ];
  return [`autofork: sync ${config.upstream} to ${short(source)}`, lines.join(`
`)].filter(Boolean).join(`

`);
};
var land = (sync, built) => {
  const { root, config, source, tip, tag, behind } = sync;
  const { result } = built;
  saveConfig(result.dir, config);
  refresh2(result.dir, config, result);
  const tree = git(result.dir, "rev-parse", `${commit(result.dir, "refresh")}^{tree}`);
  if (tree === git(root, "rev-parse", "HEAD^{tree}") && behind.length === 0) {
    say("autofork: already up to date");
    output({ result: "current" });
    return;
  }
  const head = git(root, "rev-parse", "HEAD");
  const parents = ["-p", head];
  if (!run("git", ["merge-base", "--is-ancestor", source, head], root).ok) {
    parents.push("-p", source);
  }
  const message = syncMessage(sync, built);
  git(root, "merge", "--ff-only", "--quiet", git(root, "commit-tree", tree, ...parents, "-m", message));
  say(message);
  output(tag !== undefined && source === tip ? { result: "synced", tag } : { result: "synced" });
};
var sync = async (root, args) => {
  const config = await readConfig(root);
  if (config.agent === undefined && claudeToken === undefined && config.limits.runs > 0) {
    await renewIdleSession();
  }
  for (const id of config.patches) {
    requireIntent(root, id);
  }
  if (git(root, "status", "--porcelain")) {
    throw new AutoforkError("commit or stash your changes first");
  }
  const { tip, tag } = await fetchUpstream(root, config);
  const base = baseline(root);
  const source = syncTarget(root, config, base, await newestGreen(root, config, base, tip));
  const key = `${short(source)}-${short(git(root, "rev-parse", "HEAD"))}`;
  output({ key });
  if (flag(args, "--skip") === key) {
    say(`autofork: already failed on upstream ${short(source)} with this fork, skipping until either changes`);
    output({ result: "skipped" });
    return;
  }
  const healFrom = args.includes("--no-heal") ? undefined : base;
  const fresh = config.patches.filter((id) => unbuilt(root, id));
  const buildNew = fresh.length > 0 && healFrom !== undefined && signedIn(config, root);
  if (fresh.length > 0 && !buildNew) {
    say(`autofork: the fork follows upstream without ${fresh.join(", ")} until a sync with an agent builds ${fresh.length === 1 ? "it" : "them"}`);
  }
  if (base === source && !buildNew) {
    say(`autofork: already up to date with ${config.upstream} at ${short(source)}`);
    output({ result: "current" });
    return;
  }
  const { drift } = await compare(root, config, "HEAD", base);
  if (drift.length > 0) {
    throw new AutoforkError(keepsUntracked(base, drift));
  }
  const moved = base === source ? short(source) : `${short(base)} → ${short(source)}`;
  say(`upstream ${moved}, ${config.patches.length} patch${config.patches.length === 1 ? "" : "es"}`);
  const since = run("git", ["merge-base", "HEAD", source], root).out.toString().trim() || base;
  const plan = {
    root,
    config,
    args,
    source,
    tip,
    tag,
    healFrom,
    buildNew,
    behind: workflowsBehind(root, since, source),
    range: `${short(since)}..${short(source)}`
  };
  try {
    const built = await rebuild(plan);
    if (built !== undefined) {
      land(plan, built);
    }
  } finally {
    cleanup(root, scratch(root));
  }
};

// src/autofork.ts
var commands = { init, link, save: save2, status, sync };
var isCommand2 = (name) => name !== undefined && Object.hasOwn(commands, name);
var main = async ([name, ...args]) => {
  if (name === "chatgpt") {
    await chatgpt(process.cwd(), args);
    return;
  }
  if (name === "fork") {
    await fork(process.cwd(), args);
    return;
  }
  if (!isCommand2(name)) {
    process.stdout.write(USAGE);
    return;
  }
  const top = run("git", ["rev-parse", "--show-toplevel"], process.cwd());
  if (!top.ok) {
    throw new AutoforkError("run autofork inside your fork's git checkout");
  }
  await commands[name](top.out.toString().trim(), args);
};
try {
  await main(process.argv.slice(2));
} catch (error) {
  output({ error: (error instanceof Error ? error.message : String(error)).slice(0, 50000) });
  if (!(error instanceof AutoforkError)) {
    throw error;
  }
  say(`autofork: ${error.message}`);
  process.exitCode = 1;
}
