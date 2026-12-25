"use client";
import {useEffect} from "react";
export default function Observer(){
 useEffect(()=>{
  function report(){
   cleanup();
   void fetch("/api/incident",{method:"POST",keepalive:true}).catch(()=>{});
  }
  function cleanup(){
   window.removeEventListener("error",report);
   window.removeEventListener("unhandledrejection",report);
  }
  window.addEventListener("error",report);
  window.addEventListener("unhandledrejection",report);
  return cleanup;
 },[]);
 return null;
}
