(()=>{
 const form=document.getElementById('nas-report-login');
 if(!form)return;
 const password=document.getElementById('nas-report-password');
 const message=document.getElementById('nas-report-login-message');
 const submit=document.getElementById('nas-report-login-submit');
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(submit.disabled)return;
  submit.disabled=true;message.textContent='Đang xác thực…';
  try{
   await window.PortalAccount.api('/api/auth',{action:'login',password:password.value});
   form.reset();message.textContent='Đã mở khóa. Đang tải báo cáo…';window.location.reload();
  }catch(error){message.textContent=error.message||'Chưa thể mở khóa. Vui lòng thử lại.';password.focus();password.select();}
  finally{submit.disabled=false;}
 });
})();
