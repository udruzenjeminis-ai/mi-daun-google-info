'use strict';
const API='https://script.google.com/macros/s/AKfycbxMSwO5aaU7rK4SSDXhCcZHcDPbJ16Xe1Ly--kXx6Ho64bQBYq3zGI-GcDnkhjtCi7E/exec';
const STATE='mobilna-prijava-396';
const login=document.getElementById('login'),workspace=document.getElementById('workspace'),signIn=document.getElementById('signIn'),status=document.getElementById('status'),logout=document.getElementById('logout');
let sessionToken='';

async function post396(payload){
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(API))throw Error('Mobilni pristup još nije podešen.');
 const res=await fetch(API,{method:'POST',mode:'cors',credentials:'omit',redirect:'follow',cache:'no-store',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(payload)});
 if(!res.ok)throw Error('Server trenutno nije dostupan.');
 const reply=await res.json();
 if(reply.ok!==true)throw Error(reply.error||'Zahtev nije uspeo.');
 return reply.value;
}

function clear396(message=''){
 sessionToken='';workspace.hidden=true;workspace.removeAttribute('srcdoc');logout.hidden=true;login.hidden=false;signIn.disabled=false;status.textContent=message;
}

// The authenticated existing app calls this instead of the Apps Script browser bridge.
window.mobileRpc396=async (token,name,args)=>{
 if(!sessionToken||token!==sessionToken)throw Error('Prijava je istekla ili je pristup ukinut.');
 try{return await post396({op:'rpc',token,name,args})}
 catch(e){if(/Mobilna prijava nije potvrđena|Prijava je istekla|pristup ukinut/i.test(e.message))clear396('Prijava je istekla. Prijavi se ponovo.');throw e}
};

function show396(result){
 if(!result||typeof result.html!=='string'||!/^m1\.[0-9a-f]{64}$/.test(result.token)||!result.html.includes('<head>'))throw Error('Server nije potvrdio aplikaciju.');
 sessionToken=result.token;
 const bridge='<meta name="viewport" content="width=device-width, initial-scale=1"><script src="bridge.js"><\/script>';
 workspace.srcdoc=result.html.replace('<head>','<head>'+bridge);
 login.hidden=true;workspace.hidden=false;logout.hidden=false;
}

signIn.addEventListener('click',async()=>{signIn.disabled=true;status.textContent='Učitavam sintetičku kancelariju…';try{show396(await post396({op:'startSynthetic'}))}catch(e){clear396(e.message)}});

logout.addEventListener('click',async()=>{
 const token=sessionToken;clear396('Odjavljeni ste.');sessionStorage.removeItem(STATE);
 if(token)try{await post396({op:'logout',token})}catch{}
});

signIn.click();
