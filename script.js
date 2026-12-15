const members = [
  {name:"RM", korean:"Kim Namjoon · 김남준", role:"LEADER · RAPPER", born:"12-sentabr 1994", bio:"BTS lideri va rep ijrochisi. Qo‘shiq yozish, fikr yuritish va san'atga qiziqishi bilan tanilgan.", image:"assets/img/rm.jpg"},
  {name:"JIN", korean:"Kim Seokjin · 김석진", role:"VOCALIST", born:"4-dekabr 1992", bio:"Guruhning eng katta a'zosi va vokalisti. “Worldwide Handsome” laqabi bilan ham mashhur.", image:"assets/img/jin.jpg"},
  {name:"SUGA", korean:"Min Yoongi · 민윤기", role:"RAPPER · PRODUCER", born:"9-mart 1993", bio:"Rep ijrochisi, qo‘shiq muallifi va prodyuser. Agust D nomi ostida ham solo ijod qilgan.", image:"assets/img/suga.jpg"},
  {name:"j-hope", korean:"Jung Hoseok · 정호석", role:"RAPPER · DANCER", born:"18-fevral 1994", bio:"Raqs, rep va sahnadagi energiyasi bilan ajralib turadi. Hope World va Jack In The Box loyihalari bor.", image:"assets/img/jhope.jpg"},
  {name:"JIMIN", korean:"Park Jimin · 박지민", role:"VOCALIST · DANCER", born:"13-oktabr 1995", bio:"Vokalist va raqqos. Ifodali raqs uslubi hamda o‘ziga xos ovozi bilan tanilgan.", image:"assets/img/jimin.jpg"},
  {name:"V", korean:"Kim Taehyung · 김태형", role:"VOCALIST", born:"30-dekabr 1995", bio:"Chuqur tembrli ovozi, ijodiy qiziqishlari va o‘ziga xos sahna ifodasi bilan tanilgan vokalist.", image:"assets/img/v.jpg"},
  {name:"Jung Kook", korean:"Jeon Jungkook · 전정국", role:"VOCALIST · MAKNAE", born:"1-sentabr 1997", bio:"Guruhning eng kichik a'zosi — maknae. Vokal, raqs va ko‘p qirrali ijrosi bilan tanilgan.", image:"assets/img/jk.jpg"}
];

const grid = document.querySelector("#memberGrid");
grid.innerHTML = members.map((m,i)=>`
  <article class="member-card reveal" tabindex="0" aria-label="${m.name} haqida">
    <img class="member-photo" src="${m.image}" alt="${m.name} rasmiy BTS profili" loading="lazy"
      onerror="this.onerror=null;this.src='https://placehold.co/600x650/21152f/f3d8ff?text=${encodeURIComponent(m.name)}'">
    <div class="member-info">
      <div class="member-number">0${i+1} / ${m.role}</div>
      <h3>${m.name}</h3><div class="member-korean">${m.korean}</div>
      <p><b>${m.born}</b><br>${m.bio}</p>
    </div>
  </article>`).join("");

const gate = document.querySelector("#gate");
const form = document.querySelector("#enterForm");
const nameInput = document.querySelector("#armyName");
const navUser = document.querySelector("#navUser");

function enterSite(name){
  const cleanName = name.trim().slice(0,24);
  if(!cleanName) return;
  sessionStorage.setItem("armyWorldName", cleanName);
  navUser.textContent = `ANNYEONG, ${cleanName.toUpperCase()} 💜`;
  gate.classList.add("gate-hidden");
  setTimeout(()=>gate.remove(),650);
}
form.addEventListener("submit",e=>{
  e.preventDefault();
  enterSite(nameInput.value);
});
const savedName = sessionStorage.getItem("armyWorldName");
if(savedName) enterSite(savedName);

// Mobile menu
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");
menuToggle.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));

// Scroll reveal animation
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

// Quiz
document.querySelectorAll(".quiz-options button").forEach(button=>{
  button.addEventListener("click",()=>{
    const result = document.querySelector("#quizResult");
    document.querySelectorAll(".quiz-options button").forEach(b=>b.disabled=true);
    if(button.dataset.answer==="correct"){
      result.textContent="TO‘G‘RI! 💜 BTS 2013-yil 13-iyunda debyut qilgan.";
    }else{
      result.textContent="Yana bir bor o‘rganib ko‘r, ARMY! To‘g‘ri javob: 2013-yil.";
    }
  });
});

// Subtle cursor light on desktop
const glow=document.querySelector(".cursor-glow");
window.addEventListener("pointermove",e=>{
  if(e.pointerType==="mouse"){
    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";
  }
});
