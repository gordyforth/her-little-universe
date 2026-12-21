import {useState,useEffect} from 'react';import {Phone,Video,PhoneOff,Mic,MicOff,Sun,CloudRain,Cloud} from 'lucide-react';
import {Page,Row,Toggle,useNow} from '../components/ui';import notes from '../data/notes';import events from '../data/calendar';
export function Notes(){const [n,set]=useState(null);return n?<Page title={n.title} back="Notes" onBack={()=>set(null)}><p className="note">{n.body}</p></Page>:
<Page title="Notes">{notes.map(x=><Row key={x.title} onClick={()=>set(x)}>{x.title}<small>{x.body.slice(0,34)}…</small></Row>)}</Page>}
export function Calendar({cfg}){const today=new Date(),[m,setM]=useState(new Date(today.getFullYear(),today.getMonth(),1)),[sel,setSel]=useState(null);
const y=m.getFullYear(),mo=m.getMonth(),key=d=>String(mo+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
const days=Math.floor((today-new Date(cfg.anniversary+'T00:00'))/864e5);
return <Page title={m.toLocaleDateString('en',{month:'long',year:'numeric'})}><div className="split"><button onClick={()=>{setM(new Date(y,mo-1));setSel(null)}}>Previous</button><button onClick={()=>{setM(new Date(y,mo+1));setSel(null)}}>Next</button></div>
<div className="cal">{'SMTWTFS'.split('').map((d,i)=><b key={i}>{d}</b>)}{Array(m.getDay()).fill().map((_,i)=><i key={i}/>)}
{Array.from({length:new Date(y,mo+1,0).getDate()},(_,i)=>i+1).map(d=><button key={d} onClick={()=>setSel(key(d))} className={(events.some(e=>e.date===key(d))?'ev ':'')+(sel===key(d)?'on ':'')+(new Date(y,mo,d).toDateString()===today.toDateString()?'today':'')}>{d}</button>)}</div>
<p className="love">{days} days of us</p>{events.filter(e=>sel?e.date===sel:true).map(e=><Row key={e.title} right={e.date}>{e.title}<small>{e.note}</small></Row>)}{sel&&!events.some(e=>e.date===sel)&&<p className="mute">Nothing planned. Yet.</p>}</Page>}
export function FaceTime({cfg}){const [call,setCall]=useState(null),[mute,setMute]=useState(false),[s,setS]=useState(0);
useEffect(()=>{if(!call)return;setS(0);const t=setInterval(()=>setS(x=>x+1),1000);return()=>clearInterval(t)},[call]);
if(call)return <div className={'call '+call}><div className="avatar">{cfg.her[0]}</div><h1>{cfg.her}</h1><p>{s<3?'Ringing…':`${Math.floor((s-3)/60)}:${String((s-3)%60).padStart(2,'0')}`}</p><p className="mute">Pretend {call} call</p>
{call==='video'&&<div className="self">{cfg.you}</div>}<div className="controls"><button aria-label="Mute" onClick={()=>setMute(!mute)}>{mute?<MicOff/>:<Mic/>}</button><button className="end" aria-label="End call" onClick={()=>{setCall(null);setMute(false)}}><PhoneOff/></button></div></div>;
return <Page title="FaceTime"><div className="avatar">{cfg.her[0]}</div><h2>{cfg.her}</h2><p className="mute">my favourite person</p><div className="controls"><button aria-label="Video call" onClick={()=>setCall('video')}><Video/></button><button aria-label="Audio call" onClick={()=>setCall('audio')}><Phone/></button></div></Page>}
export function Health({cfg}){return <Page title="Summary"><p className="mute">Playful, made-up numbers. Not health data.</p>{cfg.health.map(([l,v,u])=><div className="card" key={l}><span>{l}</span><strong>{v}{u}</strong>{u==='%'&&<meter min="0" max="100" value={v}/>}</div>)}</Page>}
export function Weather(){const icons=[Sun,Cloud,CloudRain];return <Page title="Our city"><div className="temp">24°</div><p className="love">Soft rain later. Good cuddling conditions.</p><p className="mute">Sample data, not a live forecast</p>
{['Now','Tonight','Tue','Wed','Thu','Fri'].map((d,i)=>{const I=icons[[0,2,1,0,2,1][i]];return <Row key={d} right={`${24-i%3}° / ${18-i%2}°`}><I size={16}/> {d}</Row>})}</Page>}
export function Settings({cfg,s,set,reset}){return <Page title="Settings"><h2>Wallpaper</h2><div className="shelf">{Object.entries(cfg.wallpapers).map(([n,bg])=><button key={n} className={'swatch'+(s.wall===n?' on':'')} style={{background:bg}} onClick={()=>set({wall:n})}>{n}</button>)}</div>
<h2>Appearance</h2><Toggle label="Larger text" on={s.big} set={big=>set({big})}/><h2>Notifications</h2><Toggle label="Allow notifications" on={s.notify} set={notify=>set({notify})}/>
<h2>Device name</h2><input className="field" aria-label="Device name" value={s.name} onChange={e=>set({name:e.target.value})}/>
<h2>About this phone</h2><Row right={s.name}>Name</Row><Row right={cfg.her}>Belongs to</Row><p className="mute">{cfg.about}</p><p className="mute">Names, dates and wallpapers can be personalised in src/data/config.js.</p><Row onClick={reset}>Reset this phone</Row></Page>}
