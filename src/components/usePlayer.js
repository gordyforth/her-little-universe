import {useState,useRef,useEffect} from 'react';import {useStored} from './ui';
export default function usePlayer(volume){const audio=useRef(new Audio()),queue=useRef([]),[track,setTrack]=useState(null),[playing,setPlaying]=useState(false),[pos,setPos]=useState(0),[dur,setDur]=useState(0),[shuffle,setShuffle]=useState(false),[repeat,setRepeat]=useState(false),[recent,setRecent]=useStored('recent',[]);
const a=audio.current,start=()=>a.play().catch(()=>{});
const play=(t,q=queue.current)=>{queue.current=q;setTrack(t);a.src=t.src;start();setRecent(r=>[t.id,...r.filter(i=>i!==t.id)].slice(0,4))};
const skip=d=>{const q=queue.current;if(!q.length)return;const i=q.findIndex(x=>x.id===track?.id);play(q[shuffle?Math.floor(Math.random()*q.length):(i+d+q.length)%q.length])};
useEffect(()=>{a.volume=volume/100},[volume]);
useEffect(()=>{a.ontimeupdate=()=>setPos(a.currentTime);a.onloadedmetadata=()=>setDur(a.duration);a.onplay=()=>setPlaying(true);a.onpause=()=>setPlaying(false);a.onended=()=>repeat?start():skip(1)});
return {track,playing,pos,dur,shuffle,setShuffle,repeat,setRepeat,recent,play,skip,toggle:()=>a.paused?start():a.pause(),seek:v=>{a.currentTime=v},stop:()=>a.pause()}}
