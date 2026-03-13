document.addEventListener("DOMContentLoaded", function () {


// =====================
// SMOOTH SCROLL
// =====================

document.querySelectorAll('.navbar__links a').forEach(link => {

link.addEventListener('click', function(e){

e.preventDefault()

const target = document.querySelector(this.getAttribute('href'))

if(target){
target.scrollIntoView({
behavior:'smooth'
})
}

})

})


// =====================
// NAVBAR SCROLL COLOR
// =====================

window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar")

if(navbar){

if(window.scrollY > 50){
navbar.style.background = "#14143a"
}else{
navbar.style.background = "#212154"
}

}

})


// =====================
// CONTACT FORM
// =====================

const form = document.querySelector(".contact-form")

if(form){

form.addEventListener("submit", function(e){

e.preventDefault()

alert("Terima kasih! Pesan anda sudah dikirim.")

form.reset()

})

}


// =====================
// SCROLL ANIMATION
// =====================

const cards = document.querySelectorAll(".skill-card, .portfolio-card")

const observer = new IntersectionObserver(entries =>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1"
entry.target.style.transform = "translateY(0)"

}

})

})

cards.forEach(card=>{

card.style.opacity="0"
card.style.transform="translateY(40px)"
card.style.transition="0.6s"

observer.observe(card)

})


// =====================
// DARK MODE + LOCAL STORAGE
// =====================

const darkBtn = document.getElementById("dark-toggle")

if(localStorage.getItem("darkMode") === "aktif"){
document.body.classList.add("dark-mode")
if(darkBtn){
darkBtn.innerHTML="☀️ Light Mode"
}
}

if(darkBtn){

darkBtn.addEventListener("click", function(){

document.body.classList.toggle("dark-mode")

if(document.body.classList.contains("dark-mode")){
darkBtn.innerHTML="☀️ Light Mode"
localStorage.setItem("darkMode","aktif")
}else{
darkBtn.innerHTML="🌙 Dark Mode"
localStorage.setItem("darkMode","mati")
}

})

}


// ==============================
// FITUR 2: COUNTER AIR
// ==============================

let count = 0;

const angkaDisplay = document.querySelector('#angka-counter');
const pesanDisplay = document.querySelector('#counter-pesan');
const btnTambah = document.querySelector('#btn-tambah');
const btnKurang = document.querySelector('#btn-kurang');

function updatePesan(n) {

if (n === 0) pesanDisplay.textContent = 'Yuk mulai minum air!';
else if (n < 4) pesanDisplay.textContent = 'Kurang minum nih...';
else if (n < 8) pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
else pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🎉';

}


// ==============================
// KONFETI EMOJI
// ==============================

function munculKonfeti(){

for(let i=0;i<20;i++){

const konfeti=document.createElement("span");

konfeti.textContent="🎉";
konfeti.style.position="fixed";
konfeti.style.left=Math.random()*100+"vw";
konfeti.style.top="-20px";
konfeti.style.fontSize="30px";
konfeti.style.transition="2s linear";

document.body.appendChild(konfeti);

setTimeout(()=>{
konfeti.style.top="100vh";
},100);

setTimeout(()=>{
konfeti.remove();
},2000);

}

}


if(btnTambah && btnKurang){

btnTambah.addEventListener('click', function() {

count++;
angkaDisplay.textContent = count;
updatePesan(count);

if(count === 10){
munculKonfeti();
}

});

btnKurang.addEventListener('click', function() {

if (count > 0) {
count--;
angkaDisplay.textContent = count;
updatePesan(count);
}

});

}


// ==============================
// FITUR 3: VALIDASI FORM
// ==============================

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-nama');
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
formFeedback.textContent = teks;
formFeedback.className = 'feedback ' + tipe;
}

function isEmailValid(email){
const regex = /^[a-z0-9.]+@[a-z]+\.[a-z]{2,}$/i;
return regex.test(email);
}

if(btnKirim){

btnKirim.addEventListener('click', function(){

const nama = inputNama.value.trim();
const email = inputEmail.value.trim();
const pesan = inputPesan.value.trim();

if (nama === '' || email === '' || pesan === '') {
tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
return;
}

if (!isEmailValid(email)) {
tampilkanPesan('⚠️ Format email tidak valid!', 'error');
return;
}

tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!','success');

inputNama.value = '';
inputEmail.value = '';
inputPesan.value = '';

});

}

});