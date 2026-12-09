import {readFileSync} from 'node:fs';
import ts from 'typescript';
const source=f=>readFileSync(new URL('../src/'+f+'.ts',import.meta.url),'utf8');
const data=s=>'data:text/javascript;base64,'+Buffer.from(ts.transpileModule(s,{compilerOptions:{
 target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022,
}}).outputText).toString('base64');
export function audioModule({mock=false}={}){
 const rec=mock?data("export const recordings=new Set(['maintain','accelerate']);"):data(source('recordings'));
 const index=mock?data("export const SPEECH_SLOTS=24,SPEECH_LINES='accelerate\\təkˈsɛləɹeɪt\\tL\\nlaboratory\\tˈlæbɹətɔɹi\\t\\nmaintain\\tmeɪnˈteɪn\\tL';"):data(source('speech-index'));
 const voice=data(source('pronunciation').replaceAll("'./cet-voice-key.ts'",JSON.stringify(data(source('cet-voice-key')))).replace("'./recordings'",JSON.stringify(rec)).replace("'./speech-index'",JSON.stringify(index)));
 const audio=data(source('audio').replace("'./pronunciation'",JSON.stringify(voice)).replace('import.meta.env.BASE_URL',"'/'"));
 return {audio,voice};
}
