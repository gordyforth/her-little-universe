import React,{useState,useRef,useEffect} from 'react';import {ArrowUp} from 'lucide-react';
import {Page} from '../components/ui';import chat from '../data/messages';
const people=[
{name:'Maya',preview:'are we still on for coffee tomorrow?',time:'10:42',badge:'2'},
{name:'Daniel',preview:'sent you the photos from yesterday',time:'09:16'},
{name:'Sophie',preview:'STOPPP that is actually so funny 😭',time:'Yesterday'},
{name:'Mom',preview:'dont forget to pick up the parcel',time:'Yesterday'},
{name:'Group Project',preview:'Alex: i uploaded the slides',time:'Yesterday'},
{name:'Unknown',preview:'Hey, is this still your number?',time:'Monday'}
];
const autoText='i miss you more, wait for me okay';
const keyboardRows=['qwertyuiop','asdfghjkl','⇧zxcvbnm⌫'];
export default function Messages(){const [open,setOpen]=useState(false),[keyboard,setKeyboard]=useState(false),[typing,setTyping]=useState(false),[typedCount,setTypedCount]=useState(0),[sent,setSent]=useState(()=>localStorage.getItem('issy-reply-sent')==='true'),end=useRef();
useEffect(()=>{if(sent)localStorage.setItem('issy-reply-sent','true')},[sent]);
useEffect(()=>{end.current?.scrollIntoView({behavior:'smooth',block:'end'})},[open,sent]);
useEffect(()=>{if(!typing)return;const timer=setInterval(()=>setTypedCount(n=>{if(n+1>=autoText.length){setTyping(false);return autoText.length}return n+1}),75);return()=>clearInterval(timer)},[typing]);
useEffect(()=>{if(typedCount!==autoText.length||sent)return;const timer=setTimeout(()=>{setSent(true);setKeyboard(false)},850);return()=>clearTimeout(timer)},[typedCount,sent]);
const beginReply=()=>{if(!keyboard&&!sent){setKeyboard(true);setTyping(true)}};
if(!open)return <Page title="Messages"><div className="message-list"><button className="message-person featured" onClick={()=>setOpen(true)}><span className="message-avatar issy-avatar">I</span><span className="message-copy"><b>Issy &lt;3</b><small>i miss youuu so much.</small></span><span className="message-meta">now <i>›</i></span></button>{people.map(p=><div className="message-person unavailable" key={p.name} aria-disabled="true"><span className="message-avatar">{p.name==='Mom'?'M':p.name==='Unknown'?'?':p.name==='Group Project'?'G':p.name[0]}</span><span className="message-copy"><b>{p.name}</b><small>{p.preview}</small></span><span className="message-meta">{p.time}{p.badge&&<i className="message-badge">{p.badge}</i>}</span></div>)}</div></Page>;
return <Page title="Issy <3" back="Messages" onBack={()=>setOpen(false)}><div className="chat">
{chat.map((m,i)=>{const unread=i>=chat.length-2&&Array.isArray(m)&&m[0]==='her';return <React.Fragment key={i}>{i===chat.length-2&&<div className="unread-divider"><span>2 unread messages</span></div>}{typeof m==='string'?<time>{m}</time>:<p className={m[0]+(unread?' unread-message':'')}>{m[1]}</p>}</React.Fragment>})}
{sent&&<div className="sent-reply"><p className="me">{autoText}</p><small>Delivered</small></div>}<div ref={end}/></div>
<div className="chat-composer-area"><button type="button" className={'compose-trigger'+(keyboard?' active':'')+(sent?' locked':'')} onClick={beginReply} disabled={sent} aria-disabled={sent}><span>{(sent?'iMessage':keyboard?autoText.slice(0,typedCount):'iMessage').replace(/[{}]/g,'')}</span><i><ArrowUp size={17}/></i></button>{keyboard&&!sent&&<div className="ios-keyboard"><div className="keyboard-suggestion"><span>　</span><span>　</span><span>　</span></div>{keyboardRows.map((row,i)=><div className="keyboard-row" key={row}>{[...row].map((key,j)=><span className={(key==='⇧'||key==='⌫')?'special':''} key={j}>{key}</span>)}</div>)}<div className="keyboard-row bottom-row"><span className="special">123</span><span className="special">☺</span><span className="space-key">English (US)</span><span className="special">↵</span></div></div>}
</div>
</Page>}
