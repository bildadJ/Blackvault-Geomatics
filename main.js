(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.card,.steps li,.svc,.timeline li,.note').forEach(function(e){e.classList.add('reveal');io.observe(e)});}
var f=document.getElementById('quote');
if(f){
function build(){var d=new FormData(f);var g=function(k){return (d.get(k)||'').toString().trim()};
return 'Hello BlackVault Geomatics,\n\nService: '+g('service')+'\nParcel / location: '+(g('parcel')||'-')+'\n\n'+(g('message')||'')+'\n\nName: '+g('name')+'\nPhone: '+g('phone')+(g('email')?'\nEmail: '+g('email'):'');}
function ok(){var good=true;['name','phone'].forEach(function(k){var i=f.elements[k];var v=!!i.value.trim();i.classList.toggle('bad',!v);if(!v)good=false});
document.getElementById('form-msg').textContent=good?'Opening your app. If nothing opens, write to land@blackvault.co.ke or call 0732 821 612.':'Please add your name and phone number.';return good}
f.addEventListener('submit',function(e){e.preventDefault();if(!ok())return;location.href='mailto:land@blackvault.co.ke?subject='+encodeURIComponent('Survey enquiry: '+f.elements.service.value)+'&body='+encodeURIComponent(build())});
f.querySelector('[data-mode=whatsapp]').addEventListener('click',function(){if(!ok())return;window.open('https://wa.me/254732821612?text='+encodeURIComponent(build()),'_blank','noopener')});
}})();