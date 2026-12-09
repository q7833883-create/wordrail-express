import assert from 'node:assert/strict';
import {fitLetters} from '../src/world-assets/gate-signs.ts';
import {spellingText,letterGlyph,eachMissionGlyph,quietReel} from '../src/world-assets/cinematics.ts';
const g={font:'',measureText:s=>({width:[...s].reduce((n,c)=>n+(/\p{Script=Han}/u.test(c)?100:54),0)})};
const plain=fitLetters(g,'维持'),wide=fitLetters(g,'  维护设备；定期检修  ');
const word=fitLetters(g,'  extraordinary '),phrase=fitLetters(g,'come  into effect');
assert.equal(wide.text,'维护设备；定期检修');
assert.equal(word.text,'extraordinary');
assert.equal(phrase.text,'come into effect');
assert(wide.size<plain.size&&phrase.size<fitLetters(g,'red').size);
for(const fit of [plain,wide,word,phrase])assert(g.measureText(fit.text).width*fit.size/100<=476.00001);
assert.equal(spellingText('Magnetic'),'magnetic');
assert.equal(letterGlyph('Magnetic',0),'m');assert.equal(letterGlyph('Magnetic',7),'c');
const letters=[];eachMissionGlyph({...quietReel,party:.44,word:'Magnetic'},{x:0,y:0},false,x=>letters.push(x));
assert.equal(letters.join(''),'magnetic');
console.log('PASS: single-line full choices and lowercase pickup/celebration glyphs');

// The shared wordbook speaker is absolutely positioned. The study-card
// speaker must opt out so it stays next to the phonetic text.
const studyCss=(await import('node:fs')).readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
const cardSpeaker=studyCss.match(/\.study-panel \.stream-sound \.hear\{([^}]+)\}/)?.[1]??'';
assert.match(cardSpeaker,/position:static/);
assert.match(cardSpeaker,/width:44px/);
console.log('PASS: study-card speaker stays inline and retains a 44px touch target');
