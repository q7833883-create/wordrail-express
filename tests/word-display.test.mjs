import assert from 'node:assert/strict';
import {fitLetters} from '../src/world-assets/gate-signs.ts';
import {spellingText,letterGlyph,eachMissionGlyph,quietReel,wordRibbonOpacity} from '../src/world-assets/cinematics.ts';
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

assert.equal(wordRibbonOpacity(0,13),1);
assert.equal(wordRibbonOpacity(.49,13),1);
assert(wordRibbonOpacity(.8,13)>wordRibbonOpacity(1.2,13));
assert(wordRibbonOpacity(1.2,13)>0,'long words remain visible while running');
assert.equal(wordRibbonOpacity(1.2,7),0);
assert.equal(wordRibbonOpacity(1.75,13),0);
assert.match(studyCss,/#letters-party\.is-fading\{background:none;box-shadow:none\}/);
console.log('PASS: long spelling labels retain contrast then fade after play resumes; no full-screen lighting tail');

// Prompt and answer feedback share a location while maintaining a live HUD gap.
assert.match(studyCss,/--question-top:max\(clamp\(78px,calc\(24dvh - 14px\),194px\),var\(--hud-bottom,[^;]+?\) \+ 12px\)/);
assert.match(studyCss,/#wordcard\{position:absolute;left:50%;top:var\(--question-top\)/);
assert.match(studyCss,/#toast:is\(\[data-theme=good\],\[data-theme=fix\]\)\{top:var\(--question-top\)/);
console.log('PASS: prompt and answer feedback share a sightline below the live HUD');
