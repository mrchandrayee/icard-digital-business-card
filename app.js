(()=>{
const $=id=>document.getElementById(id);
const toast=(msg)=>{const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2600)};
$('menuToggle').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('mainNav').classList.remove('open')));
$('shareBtn').addEventListener('click',async()=>{
 const url=location.href.split('#')[0]+'#profile';
 try{if(navigator.share)await navigator.share({title:'Pranay Gupta | iCard',text:'Connect with Pranay Gupta on iCard',url});else{await navigator.clipboard.writeText(url);toast('Profile link copied')}}catch(e){if(e.name!=='AbortError')toast('Share is not available in this browser')}
});
$('saveContact').addEventListener('click',()=>{
 const vcard=['BEGIN:VCARD','VERSION:3.0','FN:Pranay Gupta','ORG:I-SOFTZONE','TITLE:Founder & CEO','NOTE:iCard digital business card','END:VCARD'].join('\r\n');
 const blob=new Blob([vcard],{type:'text/vcard;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='pranay-gupta.vcf';a.click();URL.revokeObjectURL(url);toast('Contact card downloaded');
});
$('registerForm').addEventListener('submit',e=>{e.preventDefault();$('formNote').textContent='Thanks! This demo form is not connected to a registration server.';toast('Demo submitted — no data was sent')});
})();