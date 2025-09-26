const langToggle=document.getElementById("langToggle");
let currentLang=localStorage.getItem("lang")||"zh";
setLanguage(currentLang);
langToggle.addEventListener("click",()=>{currentLang=currentLang==="zh"?"en":"zh";localStorage.setItem("lang",currentLang);setLanguage(currentLang);});
function setLanguage(lang){const zhEls=document.querySelectorAll('[data-lang="zh"]');const enEls=document.querySelectorAll('[data-lang="en"]');if(lang==="zh"){zhEls.forEach(el=>el.style.display="");enEls.forEach(el=>el.style.display="none");langToggle.textContent="EN | 中文";}else{zhEls.forEach(el=>el.style.display="none");enEls.forEach(el=>el.style.display="");langToggle.textContent="中文 | EN";}}