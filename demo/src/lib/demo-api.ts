import {CURATED_DAILY_LESSONS,CURATED_TOPICS} from './curated-content';
import {fetchCommentary} from './tafsir-source';
import {ASBAB_AL_NUZUL_SLUG,BISMILLAH_ARABIC,TAFSIR_SOURCES,TRANSLATION_EDITIONS,getSurahIntroduction,stripBismillahPrefix,normalizeArabic} from './quran-meta';
type Any=any;
const api='https://api.alquran.cloud/v1';
const memorized=new Map<string,Promise<Any>>();
async function request(path:string){
 if(memorized.has(path))return memorized.get(path)!;
 const promise=fetch(api+path,{signal:AbortSignal.timeout(18000)}).then(async r=>{if(!r.ok)throw new Error('Quran source returned '+r.status);const j=await r.json();if(j.code!==200||j.data==null)throw new Error('Quran data unavailable');return j.data}).catch(e=>{memorized.delete(path);throw e});
 memorized.set(path,promise);return promise
}
function metadata(s:Any){let n=s.numberOfAyahs??s.ayahs?.length??0;return {id:s.number,nameArabic:s.name,nameEnglish:s.englishName,nameTranslation:s.englishNameTranslation,revelationType:s.revelationType,ayahCount:n,introduction:getSurahIntroduction(s.number,s.englishName,s.englishNameTranslation,s.revelationType,n)}}
export async function getSurahs(){return (await request('/surah')).map(metadata)}
const one=(id:number,edition:string)=>request('/surah/'+id+'/editions/quran-uthmani,en.sahih,en.transliteration'+(edition==='en.sahih'?'':','+encodeURIComponent(edition)));
function verseShape(ar:Any,en:Any,tr:Any,s:Any,edition= en){const textArabic=ar.numberInSurah===1?stripBismillahPrefix(s.id,ar.text):ar.text.replace(/^\ufeff/,'');return {id:ar.number,surahId:s.id,numberInSurah:ar.numberInSurah,verseKey:s.id+':'+ar.numberInSurah,textArabic,textSearch:normalizeArabic(textArabic),transliteration:tr?.text??'',textSaheeh:en?.text??'',translation:edition?.text??'',juz:ar.juz,page:ar.page,hizbQuarter:ar.hizbQuarter,sajda:Boolean(ar.sajda),surahNameEnglish:s.nameEnglish,surahNameArabic:s.nameArabic,surahTranslation:s.nameTranslation}}
export async function getSurah(id:number,edition='en.sahih'){
 const meta=TRANSLATION_EDITIONS.find(e=>e.id===edition)??TRANSLATION_EDITIONS[0];
 const editions=await one(id,meta.id);
 const surah=metadata(editions[0]);const [arabic,english,translit,alt]=editions;
 const ayahs=arabic.ayahs.map((a:Any,i:number)=>verseShape(a,english.ayahs[i],translit.ayahs[i],surah,alt?.ayahs[i]??english.ayahs[i]));
 return {surah,ayahs,bismillah:id!==1&&id!==9?BISMILLAH_ARABIC:null,edition:meta}
}
export async function getVerse(key:string,edition='en.sahih'){const match=/^(\d{1,3}):(\d{1,3})$/.exec(key);if(!match)return null;const sid=Number(match[1]),aid=Number(match[2]);if(sid<1||sid>114||aid<1)return null;try{
 const meta=TRANSLATION_EDITIONS.find(e=>e.id===edition)??TRANSLATION_EDITIONS[0];const eds=await request('/ayah/'+sid+':'+aid+'/editions/quran-uthmani,en.sahih,en.transliteration'+(meta.id==='en.sahih'?'':','+encodeURIComponent(meta.id)));
 // Match edition and requested ayah explicitly; do not associate by array position.
 const find=(id:string)=>Array.isArray(eds)?eds.find((v:Any)=>v?.edition?.identifier===id&&v?.surah?.number===sid&&v?.numberInSurah===aid&&typeof v.text==='string'&&v.text.trim()):null;
 const ar=find('quran-uthmani'),en=find('en.sahih'),tr=find('en.transliteration'),translation=find(meta.id);
 if(!ar||!en||!tr||!translation)return null;
 const s=metadata(ar.surah);return {...verseShape(ar,en,tr,s,translation),translator:meta.translator,languageLabel:meta.languageLabel,surah:s};}catch{return null}}
export const topics=CURATED_TOPICS.map((t,i)=>({id:i+1,...t,verseCount:t.verses.length,displayOrder:i+1}));
export function todayIndex(){const now=new Date(),start=Date.UTC(now.getUTCFullYear(),0,0);return ((Math.floor((Date.now()-start)/864e5)-1)%CURATED_DAILY_LESSONS.length)+1}
export async function getLessons(){const today=todayIndex();return Promise.all(CURATED_DAILY_LESSONS.map(async(l,i)=>({...l,id:i+1,isToday:l.dayIndex===today,verse:await getVerse(l.verseKey)})))}
export async function todayLesson(){const i=todayIndex();const l=CURATED_DAILY_LESSONS.find(x=>x.dayIndex===i)!;return {...l,id:i,isToday:true,verse:await getVerse(l.verseKey)}}
const local='albayan_guest_demo_v1';
const init=()=>({profile:{id:1,username:'Local reader',email:null,preferredLanguage:'en.sahih',displayMode:'arabic_translation',fontSize:30,lineSpacing:'relaxed',theme:'light',lastReadSurah:1,lastReadAyah:1},bookmarks:[],completed:[]});
export function readLocal():Any{try{return {...init(),...JSON.parse(localStorage.getItem(local)||'{}')}}catch{return init()}}
function saveLocal(data:Any){localStorage.setItem(local,JSON.stringify(data))}
function response(j:Any,status=200){return new Response(JSON.stringify(j),{status,headers:{'Content-Type':'application/json'}})}
async function tafsir(p:URLSearchParams){
 const key=p.get('verse')||'1:1';
 const source=TAFSIR_SOURCES.find(t=>t.slug===p.get('source'))??TAFSIR_SOURCES[0];
 const v=await getVerse(key,p.get('edition')||'en.sahih');
 if(!v)return response({error:'Could not load or verify verse '+key+'. Please check the reference or try again.'},404);
 const [t,c]=await Promise.all([fetchCommentary(source.slug,v.surahId,v.numberInSurah),fetchCommentary(ASBAB_AL_NUZUL_SLUG,v.surahId,v.numberInSurah)]);
 const relevant=topics.flatMap(t=>t.verses).filter((x:Any)=>x.verseKey===v.verseKey);
 const lessons=CURATED_DAILY_LESSONS.filter(x=>x.verseKey===v.verseKey);
 return response({verse:v,surah:v.surah,context:{hasHistoricalReport:c.status==='available',source:"Asbab al-Nuzul by Imam 'Ali ibn Ahmad al-Wahidi (d. 468 AH)",text:c.text,note:c.status==='unavailable'?'The historical-report source could not be retrieved or verified. Please try again later.':c.status==='available'?'Historical revelation report from Al-Wahidi.':'No report was returned by this edition. Absence here does not establish that no report exists.'},tafsir:{source,text:t.text,status:t.status,availableSources:TAFSIR_SOURCES},educational:{label:'Educational Synthesis & Practical Guidance (Distinct from Classical Tafsir)',keyLessons:[...new Set([...relevant.map(x=>x.keyLesson),...lessons.map(x=>x.keyLesson)])],practicalApplications:[...new Set([...relevant.map(x=>x.practicalApplication),...lessons.map(x=>x.practicalExample)])],reflectionQuestion:lessons[0]?.reflectionQuestion??null,relatedVerseKeys:[...new Set(relevant.flatMap(x=>x.relatedVerseKeys))]}});
}
async function search(p:URLSearchParams){const q=(p.get('q')||'').trim(),type=p.get('type')||'all';if(!q)return response({query:q,surahs:[],topics:[],ayahs:[]});let lower=q.toLowerCase();const include=(...types:string[])=>type==='all'||types.includes(type);const list=include('surah')?(await getSurahs()).filter((s:Any)=>String(s.id)===q||[s.nameArabic,s.nameEnglish,s.nameTranslation].some(x=>x.toLowerCase().includes(lower))).slice(0,12):[];const topicList=include('topic')?topics.filter(t=>[t.title,t.summary,t.titleArabic].some(x=>x.toLowerCase().includes(lower))).slice(0,8):[];let matches:Any[]=[];const ref=q.match(/^(\d{1,3})\s*[:\-/\s]\s*(\d{1,3})$/);if(ref&&include('reference')){const v=await getVerse(Number(ref[1])+':'+Number(ref[2]));if(v)matches=[v]}else if(q.length>=2&&include('arabic','translation')){
 const ar=/[\u0600-\u06ff]/.test(q);try{const found=await request('/search/'+encodeURIComponent(q)+'/all/'+(ar?'quran-simple':'en.sahih'));matches=(await Promise.all((found.matches||[]).slice(0,12).map((m:Any)=>getVerse(m.surah.number+':'+m.numberInSurah)))).filter(Boolean)}catch{}
}return response({query:q,surahs:list,topics:topicList,ayahs:matches})}
export async function demoFetch(url:RequestInfo|URL,init?:RequestInit):Promise<Response>{
 const u=new URL(String(url),window.location.origin),p=u.searchParams,method=init?.method??'GET';if(!u.pathname.startsWith('/api/'))return fetch(url,init);
 try{
 if(u.pathname==='/api/auth/me'){const d=readLocal();if(method==='PATCH'){Object.assign(d.profile,JSON.parse(String(init?.body||'{}')));saveLocal(d)}return response({user:d.profile})}
 if(u.pathname==='/api/auth/logout')return response({ok:true});
 if(u.pathname.startsWith('/api/surahs/'))return response(await getSurah(Number(u.pathname.split('/').pop()),p.get('edition')||'en.sahih'));
 if(u.pathname==='/api/tafsir')return await tafsir(p);
 if(u.pathname==='/api/search')return await search(p);
 if(u.pathname==='/api/topics'){const topic=topics.find(t=>t.slug===p.get('slug'));if(!p.has('slug'))return response({topics});if(!topic)return response({error:'Topic not found'},404);const verses=await Promise.all(topic.verses.map(async(v,i)=>({...v,id:i+1,verse:await getVerse(v.verseKey),relatedVerses:(await Promise.all(v.relatedVerseKeys.map(k=>getVerse(k)))).filter(Boolean)})));return response({topic,verses})}
 if(u.pathname==='/api/daily-lessons'){const lessons=await getLessons(),idx=todayIndex();return response({lessons,todayDayIndex:idx,selectedLesson:lessons.find(l=>l.dayIndex===Number(p.get('day')||idx))})}
 if(u.pathname==='/api/bookmarks'){const d=readLocal(),body=JSON.parse(String(init?.body||'{}'));if(method==='POST'){if(!d.bookmarks.some((b:Any)=>b.type===body.type&&b.verseKey===body.verseKey&&b.tafsirSource===body.tafsirSource))d.bookmarks.push({...body,id:Date.now()});saveLocal(d);return response({ok:true},201)}if(method==='DELETE'){d.bookmarks=d.bookmarks.filter((b:Any)=>!(b.type===p.get('type')&&b.verseKey===p.get('verseKey')));saveLocal(d);return response({ok:true})}return response({bookmarks:d.bookmarks})}
 if(u.pathname==='/api/progress'){const d=readLocal(),b=JSON.parse(String(init?.body||'{}'));if(b.action==='update_last_read'){d.profile.lastReadSurah=b.surahId;d.profile.lastReadAyah=b.ayahNumber}if(b.action==='toggle_complete_surah'){const idx=d.completed.indexOf(b.surahId);if(idx>=0)d.completed.splice(idx,1);else d.completed.push(b.surahId)}saveLocal(d);return response({completed:d.completed.includes(b.surahId),ok:true})}
 return response({error:'Unavailable in guest edition'},404);
 }catch(e){return response({error:e instanceof Error?e.message:'Source unavailable. Please try again.'},503)}
}
