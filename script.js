
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>nav.classList.toggle('open'));}
const bookingForm=document.querySelector('#booking-form');
if(bookingForm){bookingForm.addEventListener('submit',function(e){
 e.preventDefault();
 const d=new FormData(bookingForm);
 const message=`Hello Jiya Khan! I would like to enquire about a mehndi booking.%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AService: ${encodeURIComponent(d.get('service'))}%0AEvent date: ${encodeURIComponent(d.get('date'))}%0ALocation: ${encodeURIComponent(d.get('location'))}%0ADetails: ${encodeURIComponent(d.get('details')||'Not provided')}`;
 window.open('https://wa.me/918278650084?text='+message,'_blank');
});}
