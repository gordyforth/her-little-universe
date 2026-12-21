import {useState} from 'react';import {Play,Pause,SkipBack,SkipForward,Shuffle,Repeat,Music2} from 'lucide-react';
import {Page,Tabs,Row,Empty} from '../components/ui';import {tracks,playlists} from '../data/music';
const mm=s=>`${Math.floor(s/60)||0}:${String(Math.floor(s%60)||0).padStart(2,'0')}`;
export default function Music({player:p}){const [tab,setTab]=useState('Home'),[list,setList]=useState(null),t=p.track;
const Songs=({items})=>items.map(s=><Row key={s.id} onClick={()=>{p.play(s,items);setTab('Playing')}} right={<Play size={14}/>}>{s.title}<small>{s.artist}</small></Row>);
const art=<div className="art">{t?.cover?<img src={t.cover} alt=""/>:<Music2 size={56}/>}</div>;
return <>{tab==='Home'&&<Page title="Listen now"><h2>Recently played</h2>{p.recent.length?<Songs items={p.recent.map(id=>tracks.find(x=>x.id===id)).filter(Boolean)}/>:<div className="shelf"><div className="art"><Music2/></div><div className="art"><Music2/></div></div>}
<h2>Songs</h2>{tracks.length?<Songs items={tracks}/>:<Empty title="Our soundtrack starts soon" text="No songs added yet."/>}</Page>}
{tab==='Playlists'&&<Page title={list?list.name:'Playlists'} back={list&&'Playlists'} onBack={()=>setList(null)}>{list?<Songs items={tracks.filter(x=>list.trackIds.includes(x.id))}/>:playlists.length?playlists.map(l=><Row key={l.name} onClick={()=>setList(l)}>{l.name}</Row>):<Empty title="No playlists yet" text="Our playlists will appear here."/>}</Page>}
{tab==='Playing'&&<Page title="Now playing">{art}<h2>{t?.title||'Nothing playing'}</h2><p className="mute">{t?.artist||'Add a song to begin'}</p>
<input type="range" aria-label="Progress" max={p.dur||1} value={p.pos} disabled={!t} onChange={e=>p.seek(+e.target.value)}/><div className="split"><span>{mm(p.pos)}</span><span>{mm(p.dur)}</span></div>
<div className="controls"><button aria-label="Shuffle" className={p.shuffle?'on':''} onClick={()=>p.setShuffle(!p.shuffle)}><Shuffle/></button><button aria-label="Previous" disabled={!t} onClick={()=>p.skip(-1)}><SkipBack/></button>
<button aria-label="Play or pause" disabled={!t} onClick={p.toggle}>{p.playing?<Pause size={38}/>:<Play size={38}/>}</button><button aria-label="Next" disabled={!t} onClick={()=>p.skip(1)}><SkipForward/></button><button aria-label="Repeat" className={p.repeat?'on':''} onClick={()=>p.setRepeat(!p.repeat)}><Repeat/></button></div></Page>}
<Tabs items={['Home','Playlists','Playing']} value={tab} set={setTab}/></>}
