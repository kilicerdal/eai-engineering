"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { accountConfigured, studyAccountClient } from "@/lib/study-account";
import { bindCloud, captureStudy, cloudBinding, pauseCloud, writeCloud } from "@/lib/study-cloud";
import { snapshotSignature } from "@/lib/study-cloud-snapshot";
export default function StudyCloudBridge() {
  const [message,setMessage]=useState("");
  useEffect(()=>{
    if(!accountConfigured)return;
    function saved(){
      if(cloudBinding())setMessage("Account copy may have newer changes waiting to save.");
    }
    function bindingChanged(){setMessage(cloudBinding()?"Account saving enabled · checking for changes every 30 seconds.":"");}
    window.addEventListener("dai-browser-save",saved);window.addEventListener("dai-cloud-change",bindingChanged);
    queueMicrotask(bindingChanged);
    return()=>{window.removeEventListener("dai-browser-save",saved);window.removeEventListener("dai-cloud-change",bindingChanged);};
  },[]);
  useEffect(()=>{
    const client=studyAccountClient(); if(!client)return;
    let stopped=false, busy=false;
    async function save() {
      const binding=cloudBinding(); if(!binding || busy || document.visibilityState!=="visible")return;
      busy=true;
      try {
        const snapshot=await captureStudy();
        if(snapshotSignature(snapshot)===binding!.signature)return;
        const current=cloudBinding(); if(!current || current.userId!==binding!.userId || current.revision!==binding!.revision)return;
        const record=await writeCloud(binding!.userId,snapshot,binding!.revision);
        // Never re-enable a session that was paused while its request was in flight.
        const after=cloudBinding();
        if(!stopped && after?.userId===binding!.userId && after.revision===binding!.revision) {bindCloud(binding!.userId,record);setMessage("Account copy saved at "+new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})+".");}
      }catch(error){const current=cloudBinding();if(!stopped && current?.userId===binding!.userId && current.revision===binding!.revision){pauseCloud();setMessage(error instanceof Error?error.message:"Account saving paused. Your browser work is still here.");}}
      finally{busy=false;}
    }
    const timer=setInterval(()=>void save(),30000);
    const {data:{subscription}}=client.auth.onAuthStateChange((event,session)=>{
      const binding=cloudBinding();
      if(binding && (!session || binding.userId!==session.user.id)) {pauseCloud();setMessage("Account saving paused. Browser work remains on this device.");}
      if(event==="SIGNED_OUT")setMessage("Signed out. Saved browser work remains on this device.");
    });
    return()=>{stopped=true;clearInterval(timer);subscription.unsubscribe();};
  },[]);
  if(!message)return null;
  return <aside className="studio-saving-panel" aria-label="Account copy">
    <p role="status">{message}</p>
    <Link href="/study/account">Manage account copies and download a saved backup →</Link>
  </aside>;
}
