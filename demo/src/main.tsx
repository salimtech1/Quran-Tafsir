import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {AppProvider,useApp} from './components/AppProvider';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomeClient} from './components/HomeClient';
import {QuranDirectoryClient} from './components/QuranDirectoryClient';
import {SurahReaderClient} from './components/SurahReaderClient';
import {TafsirPageClient} from './components/TafsirPageClient';
import {TopicsClient} from './components/TopicsClient';
import {DailyLessonsClient} from './components/DailyLessonsClient';
import {SearchClient} from './components/SearchClient';
import About from './components/About';
import {getSurahs,getSurah,getLessons,todayLesson,todayIndex,topics,readLocal,demoFetch} from './lib/demo-api';
import {useRoute} from './shims/navigation';
import Link from './shims/link';
import './app.css';
const panel='mx-auto max-w-6xl px-4 py-14 sm:px-6';
const card='rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-6 shadow-sm';
function Loading(){return <div className={panel}><div role="status" className={card}>Loading the Quran source…</div></div>}
function Failure({error}:{error:string}){return <div className={panel}><div className={card}><h1 className="font-editorial text-3xl font-bold">Could not load this page</h1><p className="mt-3">{error}</p><p className="mt-2 text-sm">The original Quran or Tafsir data source may be temporarily unavailable. No verse text is generated as a replacement.</p><button onClick={()=>location.reload()} className="mt-4 bg-emerald-900 text-white rounded-xl px-4 py-2">Retry</button></div></div>}
function AsyncPage({load,render}:{load:()=>Promise<any>,render:(data:any)=>React.ReactNode}){const [data,setData]=useState<any>();const [error,setError]=useState('');useEffect(()=>{let active=true;load().then(d=>active&&setData(d)).catch(e=>active&&setError(e.message||'Source unavailable'));return()=>{active=false}},[]);return error?<Failure error={error}/>:data!==undefined?<>{render(data)}</>:<Loading/>}
function LocalBookmarks(){const [bookmarks,setBookmarks]=useState<any[]>(()=>readLocal().bookmarks);const remove=async(b:any)=>{await demoFetch('/api/bookmarks?type='+encodeURIComponent(b.type)+'&verseKey='+encodeURIComponent(b.verseKey),{method:'DELETE'});setBookmarks(readLocal().bookmarks)};return <section className={panel}><div className="text-xs font-semibold uppercase tracking-widest text-amber-700">Private to this browser</div><h1 className="font-editorial text-4xl font-bold mt-2">Saved verses and study notes</h1><p className="text-[var(--text-secondary)] mt-3">Bookmarks are stored only on this device, never sent to an account.</p><div className="grid gap-4 mt-8">{bookmarks.length?bookmarks.map((b,i)=><article className={card} key={i}><span className="text-xs uppercase tracking-widest text-amber-700">{b.type.replaceAll('_',' ')}</span><h2 className="font-editorial font-bold text-2xl mt-1">Ayah {b.verseKey}</h2><div className="mt-4 flex gap-3"><Link className="bg-emerald-900 text-white rounded-xl px-4 py-2" href={b.type==='tafsir'?'/tafsir?verse='+b.verseKey:'/quran/'+b.verseKey.split(':')[0]+'?ayah='+b.verseKey.split(':')[1]}>Open saved verse</Link><button className="border rounded-xl px-4 py-2 border-[var(--border-warm)]" onClick={()=>remove(b)}>Remove</button></div></article>):<div className={card}><p>No bookmarks yet. Browse the Quran or Tafsir and save a verse.</p><Link href="/quran" className="inline-block mt-4 text-emerald-700 font-bold">Browse the Quran</Link></div>}</div></section>}
function LocalProfile(){const d=readLocal();const {prefs,updatePrefs}=useApp();return <section className={panel}><span className="text-xs uppercase tracking-widest font-semibold text-amber-700">Guest edition</span><h1 className="font-editorial font-bold text-4xl mt-2">Your reading progress</h1><p className="mt-3 text-[var(--text-secondary)]">This public edition has no registration or cloud accounts. Your preferences, bookmarks and reading progress stay on this browser only.</p><div className="mt-8 grid sm:grid-cols-3 gap-4">{[[d.completed.length,'Completed Surahs'],[d.bookmarks.length,'Saved bookmarks'],[d.profile.lastReadSurah+':'+d.profile.lastReadAyah,'Last reading position']].map(([n,label])=><div className={card} key={label}><span className="font-editorial font-bold text-4xl">{n}</span><p className="text-sm mt-2">{label}</p></div>)}</div><div className={card+' mt-6'}><h2 className="font-editorial text-2xl font-bold">Reading preferences</h2><label className="block mt-4">Arabic font size <input type="range" min="20" max="48" value={prefs.fontSize} onChange={e=>updatePrefs({fontSize:Number(e.target.value)})} className="block w-full max-w-md"/></label><button className="bg-emerald-900 text-white rounded-xl px-4 py-2 mt-4" onClick={()=>updatePrefs({theme:prefs.theme==='dark'?'light':'dark'})}>Toggle {prefs.theme==='dark'?'light':'dark'} mode</button></div><div className="mt-6 flex flex-wrap gap-4"><Link className="bg-emerald-900 text-white rounded-xl px-4 py-3" href={'/quran/'+d.profile.lastReadSurah+'?ayah='+d.profile.lastReadAyah}>Resume reading</Link><Link className="border border-[var(--border-warm)] px-4 py-3 rounded-xl" href="/bookmarks">View bookmarks</Link></div></section>}
function RoutePage(){
 const route=useRoute(),path=route.split('?')[0];const params=new URLSearchParams(route.split('?')[1]||'');const d=readLocal();const reader=path.match(/^\/quran\/(\d{1,3})$/);
 if(reader){const id=Number(reader[1]);return <AsyncPage key={route} load={()=>getSurah(id)} render={data=><SurahReaderClient initialSurah={data.surah} initialAyahs={data.ayahs} bismillah={data.bismillah} initialAyahFocus={Number(params.get('ayah'))||null} initialCompleted={d.completed.includes(id)} initialBookmarkedKeys={d.bookmarks.filter((b:any)=>b.type==='ayah').map((b:any)=>b.verseKey)}/>}/>}
 if(path==='/quran')return <AsyncPage key={path} load={getSurahs} render={data=><QuranDirectoryClient surahs={data} completedIds={d.completed}/>}/>;
 if(path==='/tafsir')return <AsyncPage key={path} load={getSurahs} render={data=><TafsirPageClient surahs={data}/>}/>;
 if(path==='/topics')return <TopicsClient key={path} topics={topics}/>;
 if(path==='/daily-lessons')return <AsyncPage key={path} load={getLessons} render={data=><DailyLessonsClient todayDayIndex={todayIndex()} lessons={data} initialSavedIds={d.bookmarks.filter((b:any)=>b.type==='daily_lesson').map((b:any)=>b.dailyLessonId)}/>}/>;
 if(path==='/search')return <SearchClient key={path}/>;
 if(path==='/about')return <About/>;
 if(path==='/bookmarks')return <LocalBookmarks/>;
 if(path==='/profile'||path==='/auth')return <LocalProfile/>;
 return <AsyncPage key={path} load={()=>Promise.all([getSurahs(),todayLesson()])} render={([surahs,lesson])=><HomeClient featuredSurahs={surahs.filter((s:any)=>[1,2,12,18,36,55,67,112].includes(s.id))} featuredTopics={topics.slice(0,6)} todayLesson={lesson}/>}/>;
}
function App(){return <AppProvider><div className="min-h-screen flex flex-col antialiased"><Navbar/><div className="bg-emerald-950 text-emerald-100 text-center text-xs sm:text-sm px-3 py-2">Public guest edition · No account required · Reading data stays on your device</div><main className="flex-1"><RoutePage/></main><Footer/></div></AppProvider>}
createRoot(document.getElementById('root')!).render(<App/>);
