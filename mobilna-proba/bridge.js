'use strict';
// Compatibility surface for the existing application's authenticated RPC entry only.
(() => {
 const run=(success,failure)=>Object.freeze({
  withSuccessHandler:handler=>run(handler,failure),
  withFailureHandler:handler=>run(success,handler),
  poziv16:(token,name,args)=>{
   Promise.resolve().then(()=>parent.mobileRpc396(token,name,args)).then(
    value=>{if(typeof success==='function')success(value)},
    error=>{if(typeof failure==='function')failure(new Error(String(error?.message||'Zahtev nije uspeo.')))}
   );
  }
 });
 window.google=Object.freeze({script:Object.freeze({get run(){return run()}})});
})();
