import {useState,useEffect,useRef} from 'react';
import {MessageCircle,Image,Music,StickyNote,CalendarDays,Video,HeartPulse,Clock3,CloudSun,Settings as Gear,Wifi,Signal,Plane,Moon,Flashlight,Camera,Delete,Lock,Sun,Volume2,ChevronLeft} from 'lucide-react';
import config from './data/config';import {useStored,useNow} from './components/ui';import usePlayer from './components/usePlayer';
import Messages from './apps/Messages';import Photos from './apps/Photos';import MusicApp from './apps/Music';import Clock from './apps/Clock';
import {Notes,Calendar,FaceTime,Health,Weather,Settings} from './apps/Simple';
// Clear the one-time chat reply only when the whole phone website is restarted/reloaded.
localStorage.removeItem('issy-reply-sent');
const APPS={messages:['Messages',MessageCircle,'#761D32',Messages],photos:['Photos',Image,'#8d5360',Photos],music:['Music',Music,'#A8324D',MusicApp],notes:['Notes',StickyNote,'#8a7452',Notes],calendar:['Calendar',CalendarDays,'#4A101E',Calendar],facetime:['FaceTime',Video,'#3f5c4c',FaceTime],health:['Health',HeartPulse,'#96364f',Health],clock:['Clock',Clock3,'#222',Clock],weather:['Weather',CloudSun,'#3b4a68',Weather],settings:['Settings',Gear,'#55545a',Settings]};
const DOCK=['messages','facetime','photos','music'],PAGES=[['notes','calendar','health','clock','weather','settings']];
const DEF={wall:'Velvet',name:config.deviceName,big:false,notify:true,wifi:true,plane:false,focus:false,bright:100,vol:70};
function Cam({close}){const v=useRef(),[err,setErr]=useState(false);useEffect(()=>{let s,dead;navigator.mediaDevices?.getUserMedia({video:true}).then(x=>{s=x;if(dead)x.getTracks().forEach(t=>t.stop());else v.current.srcObject=x}).catch(()=>setErr(true))??setErr(true);return()=>{dead=true;s?.getTracks().forEach(t=>t.stop())}},[]);
return <div className="viewer">{err?<p>Camera unavailable. Allow access in your browser to use it.</p>:<video ref={v} autoPlay playsInline muted/>}<button onClick={close}>Close camera</button></div>}
export default function App(){const [st,setSt]=useStored('settings',DEF),s={...DEF,...st},set=o=>setSt({...s,...o});
const [locked,setLocked]=useState(true),[pad,setPad]=useState(false),[pin,setPin]=useState(''),[bad,setBad]=useState(false),[app,setApp]=useState(null),[recents,setRecents]=useState([]),[panel,setPanel]=useState(null),[torch,setTorch]=useState(false),[cam,setCam]=useState(false),[batt,setBatt]=useState(100),[alert,setAlert]=useState(null),[dismissed,setDismissed]=useState([]),[unlockNotif,setUnlockNotif]=useState(false);
const [alarms,setAlarms]=useStored('alarms',[]),[timer,setTimer]=useStored('timer',0),now=useNow(),date=new Date(now),player=usePlayer(s.vol),drag=useRef(0),rang=useRef('');
const time=date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
useEffect(()=>{navigator.getBattery?.().then(b=>{const u=()=>setBatt(Math.round(b.level*100));u();b.onlevelchange=u})},[]);
useEffect(()=>{const a=alarms.find(x=>x.on&&x.at===time);if(a&&rang.current!==time){rang.current=time;setAlert('Alarm '+a.at)}if(timer&&now>=timer){setTimer(0);setAlert('Timer finished')}},[now]);
const open=id=>{setApp(id);setPanel(null);setRecents(r=>[id,...r.filter(x=>x!==id)])};
const lock=()=>{setLocked(true);setPad(false);setPin('');setPanel(null);setApp(null)};
const press=n=>{if(pin.length>3)return;const p=pin+n;setPin(p);setBad(false);if(p.length===4)setTimeout(()=>{if(p===config.pin){setLocked(false);setPad(false);setUnlockNotif(true)}else setBad(true);setPin('')},200)};
const down=e=>drag.current=e.clientY,moved=e=>drag.current-e.clientY;
const notes=s.notify&&!s.focus?config.notifications.filter((_,i)=>!dismissed.includes(i)):[];
const Icon=id=>{const [name,I,c]=APPS[id];return <button className="app" key={id} onClick={()=>open(id)}><span style={{background:c}}><I/></span>{name}</button>};
const Notes_=()=>notes.map(n=><button className="notif" key={n.title} onClick={()=>{if(locked)setPad(true);else{setDismissed(d=>[...d,config.notifications.indexOf(n)]);open(n.app)}}}><b>{n.title}</b><span>{n.body}</span></button>);
const A=app&&APPS[app][3];
return <main><div className={'phone'+(s.big?' big-text':'')} style={{background:config.wallpapers[s.wall]||config.wallpapers.Velvet}}>
<header><button onClick={()=>setPanel(panel==='nc'?null:'nc')} aria-label="Notification Center">{time}</button><div className="island">{player.playing&&'♪'}</div>
<button onClick={()=>setPanel(panel==='cc'?null:'cc')} aria-label="Control Center">{s.plane?<Plane size={14}/>:<><Signal size={14}/>{s.wifi&&<Wifi size={14}/>}</>}<span className="batt">{batt}</span></button></header>
{locked?<section className={"lock "+(pad?"pin-stage":"screen-stage")} onPointerDown={down} onPointerUp={e=>moved(e)>60&&setPad(true)}>
{!pad?<><div className="lock-photo"/><div className="lock-shade"/><div className="lock-content"><Lock size={18}/><p>{date.toLocaleDateString('en',{weekday:'long',day:'numeric',month:'long'})}</p><div className="clock">{time}</div><a className="lock-song" href="https://www.youtube.com/watch?v=tGv7CUutzqU" target="_blank" rel="noreferrer"><span>♫ MUSIC · NOW PLAYING</span><b>About You</b><small>The 1975</small><strong>▶</strong></a><Notes_/><button className="unlock" onClick={()=>setPad(true)}>Swipe up to unlock</button></div>
<div className="split shortcuts"><button aria-label="Flashlight" className={torch?'on':''} onClick={()=>setTorch(!torch)}><Flashlight/></button><button aria-label="Camera" onClick={()=>setCam(true)}><Camera/></button></div></>:
<><p>{bad?'Wrong passcode. Try again.':'Enter passcode'}</p><div className={'dots'+(bad?' shake':'')}>{[0,1,2,3].map(i=><i key={i} className={i<pin.length?'on':''}/>)}</div>
<div className="keys">{[1,2,3,4,5,6,7,8,9,'',0].map((n,i)=><button key={i} disabled={n===''} onClick={()=>press(n)}>{n}</button>)}<button aria-label="Delete" onClick={()=>setPin(pin.slice(0,-1))}><Delete/></button></div><button onClick={()=>{setPad(false);setPin('')}}>Cancel</button></>}</section>:
app?<section className="window" key={app}><button className="phone-back" onClick={()=>setApp(null)}><ChevronLeft size={19}/> Back</button><A cfg={{...config}} player={player} s={s} set={set} alarms={alarms} setAlarms={setAlarms} timer={timer} setTimer={setTimer} reset={()=>{localStorage.clear();location.reload()}}/></section>:
<section className="home"><div className="pages">{PAGES.map((p,i)=><div key={i}><p className="love">{s.name}</p><div className="icons">{p.map(Icon)}</div></div>)}<div><p className="love">{config.you} & {config.her}</p><button className="notif" onClick={()=>open('notes')}><b>For you</b><span>Open when you miss me.</span></button></div></div><div className="dotsrow">Swipe for more</div><div className="dock">{DOCK.map(Icon)}</div></section>}
{panel==='cc'&&<div className="panel"><div className="tiles">{[['Airplane',Plane,s.plane,()=>set({plane:!s.plane})],['Wi-Fi',Wifi,s.wifi,()=>set({wifi:!s.wifi})],['Focus',Moon,s.focus,()=>set({focus:!s.focus})],['Torch',Flashlight,torch,()=>setTorch(!torch)],['Lock',Lock,false,lock]].map(([n,I,on,fn])=><button key={n} className={on?'on':''} onClick={fn}><I/>{n}</button>)}</div>
<label><Sun/><input type="range" min="40" max="100" value={s.bright} onChange={e=>set({bright:+e.target.value})} aria-label="Brightness"/></label><label><Volume2/><input type="range" value={s.vol} onChange={e=>set({vol:+e.target.value})} aria-label="Volume"/></label><button onClick={()=>setPanel(null)}>Close</button></div>}
{panel==='nc'&&<div className="panel"><h1>{time}</h1><Notes_/>{!notes.length&&<p>No new notifications</p>}<button onClick={()=>setPanel(null)}>Close</button></div>}
{panel==='sw'&&<div className="panel"><h2>Open apps</h2>{recents.map(id=><div className="split" key={id}><button className="notif" onClick={()=>open(id)}>{APPS[id][0]}</button><button onClick={()=>{setRecents(recents.filter(x=>x!==id));if(app===id)setApp(null);if(id==='music')player.stop()}}>Quit</button></div>)}{!recents.length&&<p>No open apps</p>}<button onClick={()=>setPanel(null)}>Close</button></div>}
{alert&&<button className="notif toast" onClick={()=>setAlert(null)}><b>{alert}</b><span>Tap to dismiss</span></button>}{!locked&&unlockNotif&&<button className="notif toast issy-toast" onClick={()=>{setUnlockNotif(false);open('messages')}}><b>Issy &lt;3 · now</b><span>i miss youuu so much</span></button>}
{cam&&<Cam close={()=>setCam(false)}/>}
{!locked&&<button className="homebar" aria-label="Home. Swipe up higher for app switcher" onPointerDown={e=>{down(e);e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={e=>{if(moved(e)>70)setPanel('sw');else{setApp(null);setPanel(null)}}} onKeyDown={e=>e.key==='Enter'&&setApp(null)}/>}
{torch&&<div className="torch"/>}<div className="dim" style={{opacity:(100-s.bright)/100}}/></div></main>}
