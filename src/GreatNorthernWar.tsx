import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring} from 'remotion';
const C={bg:'#090D14',ink:'#F2EEE5',muted:'#A4B0BD',red:'#D45B54',blue:'#7EA8C9',gold:'#D7B56D',line:'#273545'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const Label:React.FC<{children:React.ReactNode;color?:string;size?:number}> = ({children,color=C.ink,size=20})=><div style={{fontFamily:'Arial',fontSize:size,fontWeight:700,letterSpacing:3,color,textTransform:'uppercase'}}>{children}</div>;
const MapArt:React.FC<{progress:number}>=({progress})=><svg viewBox="0 0 900 820" width="100%" height="100%">
<defs><pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#263445" strokeWidth="1"/></pattern><linearGradient id="sea"><stop stopColor="#132638"/><stop offset="1" stopColor="#0B1724"/></linearGradient></defs>
<rect width="900" height="820" rx="26" fill="url(#sea)"/><rect width="900" height="820" rx="26" fill="url(#grid)"/>
<path d="M80 60L250 40 310 120 270 210 340 270 300 380 360 470 310 590 210 680 80 620 35 460Z" fill="#243342" stroke="#617184" strokeWidth="3"/>
<path d="M420 40L620 30 760 120 840 260 780 390 820 520 720 680 560 740 430 660 390 520 430 400 380 260Z" fill="#26394A" stroke="#718195" strokeWidth="3"/>
<path d="M470 520Q540 450 620 390T760 290" fill="none" stroke="#D7B56D" strokeWidth="5" strokeDasharray="12 10" opacity={progress}/>
<g fill="#F2EEE5" fontFamily="Arial" fontSize="25" fontWeight="700"><text x="90" y="350">EUROPE</text><text x="535" y="170">SWEDEN</text><text x="520" y="610">RUSSIA</text><text x="340" y="455" fontSize="18" fill="#D7B56D">BALTIC SEA</text></g>
<circle cx="570" cy="215" r="15" fill="#7EA8C9"/><circle cx="625" cy="575" r="15" fill="#D45B54"/><circle cx="445" cy="500" r="12" fill="#D7B56D"/>
<path d="M625 575Q560 510 445 500" fill="none" stroke="#D45B54" strokeWidth="7" strokeDasharray="400" strokeDashoffset={400*(1-progress)}/></svg>;
const scenes=[
{a:0,b:150,k:'1700–1721 • THE GREAT NORTHERN WAR',t:'ШВЕЦИЯ\nПРОТИВ РОССИИ',d:'Одна из сильнейших держав Европы бросила вызов молодому царству Петра I.',c:C.gold},
{a:150,b:390,k:'1700 • НАЧАЛО ВОЙНЫ',t:'ШВЕДСКИЙ\nБАЛТИЙСКИЙ ЛЕВ',d:'Карл XII унаследовал сильную армию и державу, контролировавшую значительную часть Балтики.',c:C.blue},
{a:390,b:660,k:'1700 • НАРВА',t:'ПОРАЖЕНИЕ,\nКОТОРОЕ ИЗМЕНИЛО ВСЁ',d:'Русская армия потерпела тяжёлое поражение. Пётр I ускорил военные реформы и создание новой армии.',c:C.red},
{a:660,b:1020,k:'1709 • ПОЛТАВА',t:'ПЕРЕЛОМНЫЙ\nМОМЕНТ',d:'Победа Петра I под Полтавой подорвала военное могущество Швеции и изменила ход войны.',c:C.gold},
{a:1020,b:1410,k:'БАЛТИЙСКОЕ МОРЕ',t:'РОССИЯ ВЫХОДИТ\nК БАЛТИКЕ',d:'Россия закрепилась на побережье. В 1703 году началось строительство Санкт-Петербурга.',c:C.blue},
{a:1410,b:1800,k:'1721 • НИШТАДТСКИЙ МИР',t:'НОВАЯ ЭПОХА',d:'Война завершилась. Россия получила выход к Балтийскому морю и стала империей.',c:C.gold}];
export const GreatNorthernWar:React.FC=()=>{
const f=useCurrentFrame();const {fps}=useVideoConfig();const s=scenes.find(x=>f>=x.a&&f<x.b)??scenes[5];const local=f-s.a;
const p=spring({frame:local,fps,config:{damping:18,stiffness:90}});
const opacity=interpolate(local,[0,12,s.b-s.a-12,s.b-s.a],[0,1,1,0],clamp);
const mapProgress=interpolate(f,[130,1480],[0,1],clamp);
return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 38%,#172536 0%,#090D14 68%)',overflow:'hidden'}}>
<div style={{position:'absolute',left:82,right:82,top:76,display:'flex',justifyContent:'space-between'}}><Label color={C.gold} size={18}>HISTORY / 01</Label><Label color={C.muted} size={16}>1700 — 1721</Label></div>
<div style={{position:'absolute',left:82,right:82,top:135,height:2,background:C.line}}/>
<div style={{position:'absolute',top:205,left:82,right:82,opacity,transform:`translateY(${interpolate(p,[0,1],[35,0])}px)`}}>
<Label color={s.c}>{s.k}</Label><div style={{fontFamily:'Georgia,serif',fontWeight:700,fontSize:84,lineHeight:.98,letterSpacing:-3,color:C.ink,whiteSpace:'pre-line',marginTop:26}}>{s.t}</div></div>
{f>125&&f<1490&&<div style={{position:'absolute',left:40,right:40,top:650,height:850,transform:`scale(${interpolate(f,[130,1480],[.92,1.04],clamp)})`}}><MapArt progress={mapProgress}/></div>}
<div style={{position:'absolute',left:82,right:82,bottom:160,opacity}}><div style={{fontFamily:'Arial',fontSize:30,lineHeight:1.42,color:C.muted}}>{s.d}</div></div>
<div style={{position:'absolute',left:82,right:82,bottom:80,height:4,background:'#253242'}}><div style={{height:4,width:`${f/1799*100}%`,background:C.gold}}/></div>
<div style={{position:'absolute',left:82,bottom:35,fontFamily:'Arial',fontSize:15,letterSpacing:3,color:'#748395'}}>THE GREAT NORTHERN WAR</div><div style={{position:'absolute',right:82,bottom:35,fontFamily:'Arial',fontSize:15,color:'#748395'}}>{String(Math.floor(f/fps)).padStart(2,'0')} / 60</div>
</AbsoluteFill>};