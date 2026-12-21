import {useState} from 'react';import {Heart,ChevronLeft,ChevronRight,X} from 'lucide-react';
import {Page,Tabs,Row,Empty,useStored} from '../components/ui';import photos from '../data/photos';
export default function Photos(){const [tab,setTab]=useState('Recents'),[album,setAlbum]=useState(null),[at,setAt]=useState(null),[fav,setFav]=useStored('fav',photos.filter(p=>p.favorite).map(p=>p.src));
const list=tab==='Favorites'?photos.filter(p=>fav.includes(p.src)):album?photos.filter(p=>p.album===album):photos, p=list[at];
const albums=[...new Set(['Us',...photos.map(p=>p.album).filter(Boolean)])];
return <><Page title={album||tab} back={album&&'Albums'} onBack={()=>setAlbum(null)}>
{tab==='Albums'&&!album?albums.map(a=><Row key={a} onClick={()=>setAlbum(a)} right={photos.filter(p=>p.album===a).length}>{a}</Row>):
list.length?<div className="grid">{list.map((p,i)=><button key={p.src} onClick={()=>setAt(i)}><img src={p.src} alt={p.caption||'Photo'}/></button>)}</div>:
<Empty title="Our memories go here" text="No photos yet. The first one we add will live right here."/>}</Page>
<Tabs items={['Recents','Favorites','Albums']} value={tab} set={v=>{setTab(v);setAlbum(null);setAt(null)}}/>
{p&&<div className="viewer"><button onClick={()=>setAt(null)} aria-label="Close"><X/></button><img src={p.src} alt={p.caption||''}/><p>{p.caption}</p><div>
<button aria-label="Previous" onClick={()=>setAt((at+list.length-1)%list.length)}><ChevronLeft/></button>
<button aria-label="Favorite" onClick={()=>setFav(fav.includes(p.src)?fav.filter(s=>s!==p.src):[...fav,p.src])}><Heart fill={fav.includes(p.src)?'#A8324D':'none'}/></button>
<button aria-label="Next" onClick={()=>setAt((at+1)%list.length)}><ChevronRight/></button></div></div>}</>}
