import {useState,useRef,useEffect} from 'react';import {ArrowUp} from 'lucide-react';
import {Page,Row,useStored} from '../components/ui';import chat from '../data/messages';
export default function Messages({cfg}){const [open,setOpen]=useState(false),[sent,setSent]=useStored('sent',[]),[t,setT]=useState(''),end=useRef();
useEffect(()=>end.current?.scrollIntoView(),[open,sent]);
if(!open)return <Page title="Messages"><Row onClick={()=>setOpen(true)} right="now">Issy &lt;3<small>i miss youuu so much</small></Row></Page>;
return <Page title="Issy <3" back="Messages" onBack={()=>setOpen(false)}><div className="chat">
{[...chat,...sent].map((m,i)=>typeof m==='string'?<time key={i}>{m}</time>:<p key={i} className={m[0]}>{m[1]}</p>)}<div ref={end}/></div>
<form className="compose" onSubmit={e=>{e.preventDefault();if(t.trim()){setSent([...sent,['me',t.trim()]]);setT('')}}}><input value={t} onChange={e=>setT(e.target.value)} placeholder="iMessage" aria-label="Message"/><button aria-label="Send"><ArrowUp size={18}/></button></form></Page>}
