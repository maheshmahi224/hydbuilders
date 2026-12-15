'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
const Planet=dynamic(()=>import('./asteroid-belt-planet'),{ssr:false,loading:()=> <div className="asteroid-visual" aria-label="Loading orbital illustration"/>});
export function PlanetSection(){const host=useRef<HTMLDivElement>(null);const [ready,setReady]=useState(false);useEffect(()=>{if(!host.current)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setReady(true);observer.disconnect();}},{rootMargin:'200px'});observer.observe(host.current);return()=>observer.disconnect();},[]);return <div className="planet-section" ref={host}>{ready?<Planet/>:<div className="asteroid-visual"/>}</div>;}
