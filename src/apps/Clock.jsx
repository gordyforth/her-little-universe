import {useState} from 'react';import {Page,Tabs,Row,useNow,useStored} from '../components/ui';
const f=ms=>{const s=Math.floor(ms/1000);return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`};
export default function Clock({alarms,setAlarms,timer,setTimer}){const now=useNow(100),[tab,setTab]=useState('World'),[sw,setSw]=useStored('sw',{start:0,acc:0}),[at,setAt]=useState('07:00'),[min,setMin]=useState(5);
const el=sw.acc+(sw.start?now-sw.start:0);
return <><Page title={tab}>
{tab==='World'&&[['Jakarta','Asia/Jakarta'],['Tokyo','Asia/Tokyo'],['Paris','Europe/Paris'],['New York','America/New_York']].map(([c,z])=><Row key={c} right={<span className="big">{new Date(now).toLocaleTimeString('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit'})}</span>}>{c}</Row>)}
{tab==='Alarm'&&<><div className="split"><input type="time" className="field" value={at} onChange={e=>setAt(e.target.value)}/><button onClick={()=>at&&setAlarms([...alarms,{id:Date.now(),at,on:true}])}>Add</button></div>
{alarms.map(a=><div className="split" key={a.id}><span className="big">{a.at}</span><button onClick={()=>setAlarms(alarms.map(x=>x===a?{...a,on:!a.on}:x))}>{a.on?'On':'Off'}</button><button onClick={()=>setAlarms(alarms.filter(x=>x!==a))}>Delete</button></div>)}<p className="mute">Alarms ring while this website is open.</p></>}
{tab==='Stopwatch'&&<><div className="temp">{f(el)}<small>.{Math.floor(el/100)%10}</small></div><div className="split"><button onClick={()=>setSw({start:0,acc:0})}>Reset</button><button onClick={()=>setSw(sw.start?{start:0,acc:el}:{start:Date.now(),acc:sw.acc})}>{sw.start?'Stop':'Start'}</button></div></>}
{tab==='Timer'&&<><div className="temp">{f(timer?Math.max(0,timer-now+999):min*60000)}</div>{!timer&&<input type="range" aria-label="Minutes" min="1" max="60" value={min} onChange={e=>setMin(+e.target.value)}/>}<div className="split"><button onClick={()=>setTimer(0)}>Cancel</button><button onClick={()=>setTimer(Date.now()+min*60000)}>Start</button></div></>}
</Page><Tabs items={['World','Alarm','Stopwatch','Timer']} value={tab} set={setTab}/></>}
