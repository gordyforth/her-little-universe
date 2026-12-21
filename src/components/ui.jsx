import {useState,useEffect} from 'react';import {ChevronLeft} from 'lucide-react';
export function useStored(k,init){const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??init}catch{return init}});
useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return [v,set]}
export function useNow(ms=1000){const [n,set]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>set(Date.now()),ms);return()=>clearInterval(t)},[ms]);return n}
export const Page=({title,back,onBack,children})=><div className="page">{back&&<button className="back" onClick={onBack}><ChevronLeft size={20}/>{back}</button>}<h1>{title}</h1>{children}</div>;
export const Tabs=({items,value,set})=><nav className="tabs">{items.map(i=><button key={i} className={i===value?'on':''} onClick={()=>set(i)}>{i}</button>)}</nav>;
export const Row=({onClick,children,right})=><button className="row" onClick={onClick}><span>{children}</span><em>{right}</em></button>;
export const Toggle=({label,on,set})=><Row onClick={()=>set(!on)} right={<i className={'sw'+(on?' on':'')}/>}>{label}</Row>;
export const Empty=({title,text})=><div className="empty"><b>{title}</b><p>{text}</p></div>;
