import { useCallback, useRef, useEffect } from "react"
type Api = {render:(el:HTMLElement,options:Record<string,unknown>)=>string;remove:(id:string)=>void;reset:(id:string)=>void}
const api=()=> (window as unknown as {turnstile?:Api}).turnstile;
export function useLeadCaptcha(){
 const element=useRef<HTMLDivElement|null>(null), widget=useRef<string|null>(null), cached=useRef<{token:string;at:number}|null>(null);
 const waiting=useRef<{resolve:(token:string)=>void;reject:(error:Error)=>void}|null>(null);
 const mountCaptcha=useCallback(()=>{
   const ts=api(); if(!ts||!element.current||widget.current!==null)return;
   widget.current=ts.render(element.current,{sitekey:"0x4AAAAAAHDf8_FQRpfL444j",execution:"render",appearance:"interaction-only","refresh-expired":"auto",callback:(token:string)=>{if(waiting.current)waiting.current.resolve(token);else cached.current={token,at:Date.now()}}, "expired-callback":()=>{cached.current=null}, "error-callback":()=>{cached.current=null;waiting.current?.reject(new Error("Verification failed"))}});
 },[]);
 useEffect(()=>{
   let script=document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile/"]');
   if(!script){script=document.createElement("script");script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;document.head.appendChild(script)}
   script.addEventListener("load",mountCaptcha);mountCaptcha();return()=>script?.removeEventListener("load",mountCaptcha);
 },[mountCaptcha]);
 const challenge=useCallback((node:HTMLDivElement|null)=>{
   if(!node){if(widget.current!==null)api()?.remove(widget.current);widget.current=null;cached.current=null;waiting.current?.reject(new Error("Form closed"))}
   element.current=node;if(node)mountCaptcha();
 },[mountCaptcha]);
 const resetCaptcha=()=>{cached.current=null;try{if(widget.current!==null)api()?.reset(widget.current)}catch{}};
 const getToken=async()=>{
   const value=cached.current;cached.current=null;
   if(value&&Date.now()-value.at<240000)return value.token;
   return new Promise<string>((resolve,reject)=>{
     const timer=setTimeout(()=>{waiting.current=null;reject(new Error("Verification timed out"))},25000);
     waiting.current={resolve:token=>{clearTimeout(timer);waiting.current=null;resolve(token)},reject:error=>{clearTimeout(timer);waiting.current=null;reject(error)}};
     try{mountCaptcha();if(value&&widget.current!==null)api()?.reset(widget.current)}catch(e){waiting.current?.reject(new Error(String(e)))}
   });
 };
 return {challenge,mountCaptcha,getToken,resetCaptcha};
}
