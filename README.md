# Burmese Braille Muthit Converter Node JS Library
<p>This library is aimed to convert Burmese Letter to Burmese Braille Muthit letters in Node JS. It is aimed to convert the burmese letters which are from internet to burmese braille letters. This library is developed after reading <a href="https://www.researchgate.net/publication/393687442_Myanmar_Text_Burmese_and_Braille_Mu-Thit_Machine_Translation_Applying_IBM_Model_1_and_2">this paper</a>.</p>
<p>Currently, this library is able to convert from unicode only.</p>

## Installing Library Via NPM

```javascript
npm install burmese-braille-muthit-converter-module
```

## Testing

```javascript
node test/index.test.js
```

## Usage

```js
const toMuthit = require('burmese-braille-muthit-converter-module');

console.log(toMuthit('ပွင့် ဖူး ကြ ချိန် အ မှန် ၊ ဝ ဿန္တ လေ ချို ဖျန်း ။'));
```

<p>It will show following Burmese Braille Muthit Letters</p>

```javascript
⠏⠜⠌⠄⠂ ⠘⠥⠆ ⠅⠢ ⠨⠔⠊⠝⠄ ⠣ ⠍⠭⠝⠄ ⠒ ⠺ ⠰⠹⠝⠤⠞ ⠱⠇ ⠨⠔⠊⠑ ⠘⠔⠝⠄⠆ ⠲
```

```js
// Keep unsupported characters in place rather than silently replacing them.
toMuthit('မြန်မာ🙂စာ', { unknown: 'preserve' });

// Fail fast when a character has no mapping.
toMuthit('မြန်မာ🙂စာ', { unknown: 'error' });
```

### Options

| Option | Values | Default | Meaning |
|---|---|---|---|
| `unknown` | `space`, `preserve`, `error` | `space` | Handling of unsupported code points |

Input must be a JavaScript string. The converter iterates Unicode code points,
so supplementary-plane characters are not accidentally split into UTF-16
surrogate halves.

## License

This package is Open Source According to [MIT license](LICENSE.md)

## References

https://www.researchgate.net/publication/393687442_Myanmar_Text_Burmese_and_Braille_Mu-Thit_Machine_Translation_Applying_IBM_Model_1_and_2

https://en.wikipedia.org/wiki/Burmese_Braille

https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/