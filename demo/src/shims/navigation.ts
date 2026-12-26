import {useMemo,useSyncExternalStore} from 'react';
const event='albayan-route';
function subscribe(fn:()=>void){window.addEventListener('hashchange',fn);window.addEventListener('popstate',fn);window.addEventListener(event,fn);return()=>{window.removeEventListener('hashchange',fn);window.removeEventListener('popstate',fn);window.removeEventListener(event,fn)}}
export function getRoute(){return window.location.hash.slice(1)||'/'}
export function useRoute(){return useSyncExternalStore(subscribe,getRoute,()=>'/')}
export function navigate(href:string,replace=false,scroll=true){if(!href.startsWith('/'))return;const target='#'+href;if(replace){history.replaceState(null,'',target);window.dispatchEvent(new Event(event))}else{history.pushState(null,'',target);window.dispatchEvent(new Event(event))}if(scroll)window.scrollTo({top:0})}
const router={push:(href:string,options?:{scroll?:boolean})=>navigate(href,false,options?.scroll!==false),replace:(href:string,options?:{scroll?:boolean})=>navigate(href,true,options?.scroll!==false),back:()=>history.back(),refresh:()=>window.dispatchEvent(new Event(event))};
export function useRouter(){return router}
export function usePathname(){return useRoute().split('?')[0]}
export function useSearchParams(){const route=useRoute();return useMemo(()=>new URLSearchParams(route.includes('?')?route.slice(route.indexOf('?')+1):''),[route])}
