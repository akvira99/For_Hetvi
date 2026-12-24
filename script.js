// Birthday surprise access: passcode is the birthday girl's birth year.
const SECRET_PASSCODE = '2004';
// The presentation opens at 12:00 AM IST on 29 December 2026.
const birthdayUnlock = new Date('2026-12-29T00:00:00+05:30');
const launchScreen = document.getElementById('launch-countdown');
const passcodeScreen = document.getElementById('passcode-screen');
const passcodeForm = document.getElementById('passcode-form');
const passcodeInput = document.getElementById('passcode-input');
const passcodeFeedback = document.getElementById('passcode-feedback');

function updateLaunchCountdown(){
 const diff = birthdayUnlock - Date.now();
 if(diff > 0){
  const values = {days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60};
  Object.entries(values).forEach(([unit,value])=>{document.getElementById(`launch-${unit}`).textContent=String(value).padStart(2,'0');});
 } else {
  launchScreen.classList.add('hidden');
  passcodeScreen.classList.add('available');
 }
}
updateLaunchCountdown();
setInterval(updateLaunchCountdown,1000);

let wrongAttempts = 0;

passcodeForm.addEventListener('submit', event => {
 event.preventDefault();
 if (passcodeInput.value === SECRET_PASSCODE) {
  wrongAttempts = 0;
  passcodeInput.classList.remove('input-error');
  passcodeFeedback.textContent = 'Welcome to your surprise, Hetvi! ♡';
  passcodeFeedback.className = 'passcode-feedback success';
  passcodeScreen.classList.add('unlocked');
  document.body.classList.remove('locked');
  document.body.classList.add('presentation-mode');
  showSlide(0);
 } else {
  wrongAttempts += 1;
  passcodeFeedback.className = 'passcode-feedback';
  passcodeInput.classList.remove('input-error');
  void passcodeFeedback.offsetWidth;
  passcodeFeedback.textContent = wrongAttempts === 1 ? "Think you're smart? Try again! 😏" : 'Hint: It is your birth year 😉';
  passcodeFeedback.className = 'passcode-feedback error';
  passcodeInput.classList.add('input-error');
  passcodeInput.value = ''; passcodeInput.focus();
 }
});

// Presentation navigation: guided tour first, then corner arrows unlock after reaching the last slide.
const slides = [...document.querySelectorAll('.presentation-slide')];
const prevSlideBtn = document.getElementById('previous-slide');
const nextSlideBtn = document.getElementById('next-slide');
let currentSlide = 0;
let tourCompleted = false;

function showSlide(index){
 currentSlide = Math.max(0,Math.min(index,slides.length-1));
 if(currentSlide === slides.length-1) tourCompleted = true;
 slides.forEach((slide,i)=>slide.classList.toggle('active',i===currentSlide));
 slides[currentSlide].scrollTop = 0;
 document.getElementById('slide-indicator').textContent = `${String(currentSlide+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
 prevSlideBtn.disabled = !tourCompleted || currentSlide===0;
 nextSlideBtn.disabled = !tourCompleted;
 const isLast = currentSlide===slides.length-1;
 nextSlideBtn.textContent = isLast ? '↺' : '→';
 nextSlideBtn.setAttribute('aria-label', isLast ? 'Start again' : 'Next slide');
 nextSlideBtn.setAttribute('title', isLast ? 'Start again' : 'Next');
}
prevSlideBtn.addEventListener('click',()=>{if(tourCompleted) showSlide(currentSlide-1);});
nextSlideBtn.addEventListener('click',()=>{if(tourCompleted) showSlide(currentSlide===slides.length-1?0:currentSlide+1);});
document.querySelectorAll('[data-slide]').forEach(button=>button.addEventListener('click',()=>showSlide(Number(button.dataset.slide))));
document.querySelectorAll('[data-go-slide]').forEach(button=>button.addEventListener('click',()=>showSlide(Number(button.dataset.goSlide))));
document.addEventListener('keydown',event=>{
 if(typeof lightbox !== 'undefined' && lightbox.classList.contains('open')){
  if(event.key==='Escape') closeLightbox();
  if(event.key==='ArrowRight') showLightboxPhoto(currentPhoto+1);
  if(event.key==='ArrowLeft') showLightboxPhoto(currentPhoto-1);
  return;
 }
 if(!document.body.classList.contains('presentation-mode') || !tourCompleted) return;
 if(event.key==='ArrowRight') showSlide(currentSlide===slides.length-1?0:currentSlide+1);
 if(event.key==='ArrowLeft') showSlide(currentSlide-1);
});

// Animated candles & wish confetti celebration.
const candleButtons = [...document.querySelectorAll('#candles .candle')];
const wishBtn = document.getElementById('wish-btn');
const wishMessage = document.getElementById('wish-message');
const wishConfetti = document.getElementById('wish-confetti');
const toFinalBtn = document.getElementById('to-final-btn');

function allCandlesBlown(){
 return candleButtons.every(b=>b.classList.contains('off'));
}

function showBlowWarning(){
 wishMessage.className = '';
 void wishMessage.offsetWidth;
 wishMessage.textContent = 'First blow out all 3 candles! 🕯️💨';
 wishMessage.className = 'blow-warning';
 candleButtons.forEach(b=>{
  if(!b.classList.contains('off')){
   b.classList.remove('nudge');
   void b.offsetWidth;
   b.classList.add('nudge');
  }
 });
}

function launchConfetti(){
 const colors = ['#c45373','#e6c28b','#f2a7be','#d6a656','#f7d9e3','#a63f5d'];
 wishConfetti.innerHTML = '';
 for(let i=0;i<36;i++){
  const piece = document.createElement('span');
  piece.className = 'confetti-piece';
  piece.style.left = `${Math.random()*100}%`;
  piece.style.background = colors[i%colors.length];
  piece.style.setProperty('--dur', `${2 + Math.random()*1.4}s`);
  piece.style.animationDelay = `${Math.random()*0.45}s`;
  wishConfetti.appendChild(piece);
 }
}

function blowCandle(button){
 if(button.classList.contains('off')) return;
 button.classList.remove('nudge');
 button.classList.add('off');
 if(allCandlesBlown()){
  wishMessage.className = '';
  wishMessage.textContent = 'All candles blown! Now make your wish ✨💗';
  wishBtn.classList.remove('awaiting-candles');
  toFinalBtn.classList.remove('awaiting-candles');
  toFinalBtn.classList.add('pulse');
  launchConfetti();
 } else {
  const remaining = candleButtons.filter(b=>!b.classList.contains('off')).length;
  wishMessage.className = '';
  wishMessage.textContent = `Blow out ${remaining} more ${remaining === 1 ? 'candle' : 'candles'}! 🕯️`;
 }
}

candleButtons.forEach(button=>button.addEventListener('click',()=>blowCandle(button)));
wishBtn.addEventListener('click',()=>{
 if(!allCandlesBlown()){
  showBlowWarning();
  return;
 }
 wishMessage.className = '';
 wishMessage.textContent = 'May every beautiful thing find its way to you, Hetvi. Happy 22nd! 💖';
 document.querySelector('.cake-area').classList.add('wished');
 toFinalBtn.classList.add('pulse');
 launchConfetti();
});
toFinalBtn.addEventListener('click',()=>{
 if(!allCandlesBlown()){
  showBlowWarning();
  return;
 }
 showSlide(4);
});

// Memory gallery lightbox preview.
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const memoryImages = [...document.querySelectorAll('#gallery .memory img')];
let currentPhoto = 0;

function showLightboxPhoto(index){
 currentPhoto = (index + memoryImages.length) % memoryImages.length;
 const img = memoryImages[currentPhoto];
 const captionText = img.closest('.memory')?.querySelector('figcaption')?.textContent.replace('♡','').trim() || `Memory no. ${String(currentPhoto+1).padStart(2,'0')}`;
 lightboxImg.src = img.src;
 lightboxImg.alt = img.alt;
 lightboxCaption.textContent = `${captionText} · ${currentPhoto+1} / ${memoryImages.length} ♡`;
}
function openLightbox(index){
 showLightboxPhoto(index);
 lightbox.classList.add('open');
 lightbox.setAttribute('aria-hidden','false');
}
function closeLightbox(){
 lightbox.classList.remove('open');
 lightbox.setAttribute('aria-hidden','true');
}
memoryImages.forEach((img,i)=>img.addEventListener('click',()=>openLightbox(i)));
document.getElementById('lightbox-close').addEventListener('click',closeLightbox);
document.getElementById('lightbox-prev').addEventListener('click',()=>showLightboxPhoto(currentPhoto-1));
document.getElementById('lightbox-next').addEventListener('click',()=>showLightboxPhoto(currentPhoto+1));
lightbox.addEventListener('click',event=>{if(event.target===lightbox) closeLightbox();});
