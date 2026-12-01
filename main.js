(function(){
var hd=document.getElementById('hd');
function sc(){hd.classList.toggle('on',scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
var m=document.getElementById('mnav'),bu=document.getElementById('burger');
function mo(o){m.classList.toggle('open',o);m.setAttribute('aria-hidden',!o);bu.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
bu.onclick=function(){mo(true)};document.getElementById('mclose').onclick=function(){mo(false)};
m.querySelectorAll('nav a').forEach(function(a){a.onclick=function(){mo(false)}});
// karuzela pokoi: strzalki + przeciaganie myszą
var t=document.getElementById('track');
function step(d){var c=t.querySelector('.room');t.scrollBy({left:d*(c.offsetWidth+24),behavior:'smooth'})}
document.getElementById('prev').onclick=function(){step(-1)};document.getElementById('next').onclick=function(){step(1)};
var dn=false,sx=0,sl=0,mv=false;
t.addEventListener('mousedown',function(e){dn=true;mv=false;sx=e.pageX;sl=t.scrollLeft;t.classList.add('drag')});
addEventListener('mousemove',function(e){if(!dn)return;var dx=e.pageX-sx;if(Math.abs(dx)>4)mv=true;t.scrollLeft=sl-dx});
addEventListener('mouseup',function(){if(!dn)return;dn=false;t.classList.remove('drag')});
t.addEventListener('click',function(e){if(mv){e.preventDefault();e.stopPropagation();mv=false}},true);
// silnik rezerwacji hotelu (UpperBooking) ladowany dopiero po kliknieciu
var ld=0,q=[];
function openB(){if(window.Booking&&Booking.OpenSidebar){Booking.OpenSidebar();return}
 q.push(1);if(ld)return;ld=1;var s=document.createElement('script');
 s.src='https://wis.upperbooking.com/thehouse14/be-panel?locale='+(document.documentElement.lang==='en'?'en':'pl');s.async=true;
 s.onload=function(){var n=0,iv=setInterval(function(){if(window.Booking&&Booking.OpenSidebar){clearInterval(iv);Booking.OpenSidebar()}else if(++n>40)clearInterval(iv)},150)};
 document.body.appendChild(s)}
document.querySelectorAll('.js-book').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();mo(false);openB()})});
// mapa Google po kliknieciu
document.getElementById('mapbtn').onclick=function(){var f=document.createElement('iframe');
 f.src='https://www.google.com/maps?q=The+House+14,+Rynek+G%C5%82%C3%B3wny+14,+Krak%C3%B3w&output=embed';f.loading='lazy';f.title='Mapa';f.allowFullscreen=true;
 document.getElementById('map').appendChild(f);this.remove()};
})();
