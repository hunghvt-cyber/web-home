(()=>{
 for(const gate of document.querySelectorAll('[data-access-lock]')){
  const workspace=document.getElementById(gate.dataset.accessLock);
  const form=gate.querySelector('form');
  const password=form?.querySelector('input[type="password"]');
  const message=form?.querySelector('[role="status"]');
  const button=form?.querySelector('button[type="submit"],button:not([type])');
  const setAccess=authenticated=>{gate.hidden=authenticated===true;if(workspace)workspace.hidden=authenticated!==true;};
  window.addEventListener('account-change',event=>setAccess(event.detail?.authenticated===true));
  setAccess(window.PortalAccount?.state?.authenticated===true);
  form?.addEventListener('submit',async event=>{
   event.preventDefault();if(!password||!button||button.disabled)return;
   button.disabled=true;if(message)message.textContent='Đang xác thực…';
   try{await window.PortalAccount.api('/api/auth',{action:'login',password:password.value});form.reset();window.location.reload();}
   catch(error){if(message)message.textContent=error.message||'Chưa thể mở khóa. Vui lòng thử lại.';password.focus();password.select();}
   finally{button.disabled=false;}
  });
 }
})();
