import React,{useState,useRef,useEffect} from 'react';import {ArrowUp} from 'lucide-react';
import {Page,Row,useStored} from '../components/ui';import chat from '../data/messages';
const people=[
{name:'Maya',preview:'are we still on for coffee tomorrow?',time:'10:42',badge:'2'},
{name:'Daniel',preview:'sent you the photos from yesterday',time:'09:16'},
{name:'Sophie',preview:'STOPPP that is actually so funny 😭',time:'Yesterday'},
{name:'Mom',preview:'dont forget to pick up the parcel',time:'Yesterday'},
{name:'Group Project',preview:'Alex: i uploaded the slides',time:'Yesterday'},
{name:'Unknown',preview:'Hey, is this still your number?',time:'Monday'}
];
export default function Messages({cfg}){const [open,setOpen]=useState(false),[sent,setSent]=useStored('sent',[]),[t,setT]=useState(''),[autoStarted,setAutoStarted]=useState(false),[typing,setTyping]=useState(false),[typedCount,setTypedCount]=useState(0),[sentOnce,setSentOnce]=useState(false),end=useRef();
const autoText='i miss you more, wait for me okay';
useEffect(()=>end.current?.scrollIntoView(),[open,sent]);
useEffect(()=>{if(!typing)return;const timer=setInterval(()=>setTypedCount(n=>{if(n+1>=autoText.length){setTyping(false);return autoText.length}return n+1}),68);return()=>clearInterval(timer)},[typing]);
const startTyping=()=>{if(!autoStarted&&!sentOnce){setAutoStarted(true);setTyping(true)}};
if(!open)return <Page title="Messages">
<div className="message-list">
<button className="message-person featured" onClick={()=>setOpen(true)}><span className="message-avatar issy-avatar">I</span><span className="message-copy"><b>Issy &lt;3</b><small>i miss youuu so much.</small></span><span className="message-meta">now <i>›</i></span></button>
{people.map(p=><div className="message-person unavailable" key={p.name} aria-disabled="true"><span className="message-avatar">{p.name==='Mom'?'M':p.name==='Unknown'?'?':p.name==='Group Project'?'G':p.name[0]}</span><span className="message-copy"><b>{p.name}</b><small>{p.preview}</small></span><span className="message-meta">{p.time}{p.badge&&<i className="message-badge">{p.badge}</i>}</span></div>)}
</div></Page>;
return <Page title="Issy <3" back="Messages" onBack={()=>setOpen(false)}><div className="chat">
{[...chat,...sent].map((m,i)=>{const unread=i>=chat.length-2&&i<chat.length&&Array.isArray(m)&&m[0]==='her';return <React.Fragment key={i}>{i===chat.length-2&&<div className="unread-divider"><span>2 unread messages</span></div>}{typeof m==='string'?<time>{m}</time>:<p className={m[0]+(unread?' unread-message':'')}>{m[1]}</p>}</React.Fragment>})}<div ref={end}/></div>
<form className={'compose'+(typing?' is-typing':'')+(sentOnce?' is-sent':'')} onSubmit={e=>{e.preventDefault();if(!sentOnce&&typedCount===autoText.length){setSent([...sent,['me',autoText]]);setSentOnce(true);setT('')}}}><input value={autoStarted?autoText.slice(0,typedCount):''} onFocus={startTyping} onClick={startTyping} readOnly placeholder={sentOnce?'Sent':'iMessage'} aria-label="Message" disabled={sentOnce}/><button type="submit" aria-label="Send" disabled={!autoStarted||typing||typedCount!==autoText.length||sentOnce}><ArrowUp size={18}/></button></form></Page>}