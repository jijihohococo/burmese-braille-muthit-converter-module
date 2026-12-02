'use strict';

const assert = require('node:assert/strict');
const converter = require('../lib');

const legacyCases = [
  [
    'ပွင့် ဖူး ကြ ချိန် အ မှန် ၊ ဝ ဿန္တ လေ ချို ဖျန်း ။',
    '⠏⠜⠌⠄⠂ ⠘⠥⠆ ⠅⠢ ⠨⠔⠊⠝⠄ ⠣ ⠍⠭⠝⠄ ⠒ ⠺ ⠰⠹⠝⠤⠞ ⠱⠇ ⠨⠔⠊⠑ ⠘⠔⠝⠄⠆ ⠲'
  ],
  [
    '၁၉၂၀ ပြည့် ကျောင်း သား သ ပိတ် ကြီး တွင် ဦး ဖိုး ကျား သည် ထင် ရှား သော ခေါင်း ‌ဆောင် တစ် ဦး ဖြစ် သည် ။',
    '⠼⠁⠊⠃⠚ ⠏⠢⠷⠄⠂ ⠱⠅⠔⠁⠌⠄⠆ ⠹⠁⠆ ⠹ ⠏⠊⠞⠄ ⠅⠢⠪⠆ ⠞⠜⠌⠄ ⠰⠑⠪⠆ ⠘⠊⠑⠆ ⠅⠔⠁⠆ ⠹⠷⠄ ⠚⠌⠄ ⠗⠭⠁⠆ ⠱⠹⠁ ⠱⠨⠰⠁⠌⠄⠆  ⠱⠖⠁⠌⠄ ⠞⠎⠄ ⠰⠑⠪⠆ ⠘⠢⠎⠄ ⠹⠷⠄ ⠲'
  ],
  ['အမြွှာ', '⠣⠍⠢⠜⠭⠁'],
  ['ကြွေ', '⠱⠅⠢⠜'],
  ['ရွှေမြန်မာများရွှေ့ပြောင်းကြခြင်း', '⠱⠗⠜⠭⠍⠢⠝⠄⠍⠁⠍⠔⠁⠆⠱⠗⠜⠭⠂⠱⠏⠢⠁⠌⠄⠆⠅⠢⠨⠢⠌⠄⠆']
];

for (const [input, expected] of legacyCases) {
  assert.equal(converter(input), expected, `legacy output changed for ${input}`);
}

// The paper specifies the same Mu-Thit cell for opening and closing parentheses.
assert.equal(converter('('), '⠶');
assert.equal(converter(')'), '⠶');
assert.equal(converter('()'), '⠶⠶');
assert.equal(converter('က🙂ခ'), '⠅ ⠨');
assert.equal(converter('က🙂ခ', { unknown: 'preserve' }), '⠅🙂⠨');
assert.throws(() => converter('က🙂ခ', { unknown: 'error' }), /Unsupported character U\+1F642/);
assert.equal(converter('က\nခ', { unknown: 'preserve' }), '⠅\n⠨');
assert.throws(() => converter(123), TypeError);
assert.throws(() => converter('က', null), TypeError);
assert.throws(() => converter('က', { unknown: 'ignore' }), RangeError);

console.log(`All ${legacyCases.length + 10} tests passed.`);
