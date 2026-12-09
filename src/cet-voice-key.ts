export const cetVoiceWord=(word:string)=>word.normalize('NFKC').toLowerCase().trim().replace(/[\s_]+/g,' ');
// AAPT2 does not reliably mark UTF-8 ZIP asset names. Preserve the spelling
// for lookup, and use a reversible ASCII name accepted by Android's media URL filter.
export const cetVoiceFileWord=(word:string)=>cetVoiceWord(word).replace(/[^a-z0-9-]/gu,
 c=>'_'+c.codePointAt(0)!.toString(16)+'_');
