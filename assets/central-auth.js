// Session centrale facultative du site Guérisseur de l’Âme.
// Le site reste public ; la session sert aux fonctions connectées et à la déconnexion centralisée.
(()=>{
 if(!window.supabase?.createClient)return;
 const client=window.supabase.createClient('https://lsvfgknxxbhpsgptfxwt.supabase.co','sb_publishable_EOu9Iteyr3zDCkWOMGzSUA_-6SM04ZM',{auth:{storage:window.sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 let signoutTask=null;
 const clearSession=()=>{if(!signoutTask)signoutTask=client.auth.signOut({scope:'local'}).catch(error=>console.warn('Déconnexion centrale Guérisseur de l’Âme',error)).finally(()=>{signoutTask=null;});return signoutTask;};
 const channel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('mu-central-signout-v1'):null;
 channel?.addEventListener('message',event=>{if(event.data?.type==='MU_CENTRAL_SIGNOUT')clearSession();});
 window.addEventListener('message',event=>{
  let host='';try{host=new URL(event.origin).hostname.replace(/^www\./,'')}catch{return;}
  if(host!=='mon-univers.rodolphetorrestirado.com'||event.source!==window.parent||event.data?.type!=='MU_CENTRAL_SIGNOUT')return;
  channel?.postMessage({type:'MU_CENTRAL_SIGNOUT'});clearSession();
 });
 (async()=>{
  const params=new URLSearchParams(location.hash.slice(1)),tokenHash=params.get('token_hash');
  if(tokenHash&&params.get('type')==='magiclink'){
   history.replaceState(null,'',location.pathname+location.search);
   const {error}=await client.auth.verifyOtp({token_hash:tokenHash,type:'magiclink'});if(error)throw error;
  }
  const {data,error}=await client.auth.getUser();if(error)throw error;
  if(!data?.user)return;
  const {data:access,error:accessError}=await client.from('app_access').select('access_level').eq('user_id',data.user.id).eq('app_id','aac90047-a067-44df-8926-dfce963faf75').maybeSingle();
  if(accessError)throw accessError;
  window.dispatchEvent(new CustomEvent('mon-univers-ready',{detail:{user:data.user,access:access?.access_level||null}}));
 })().catch(error=>console.warn('Session Mon Univers facultative indisponible :',error));
})();