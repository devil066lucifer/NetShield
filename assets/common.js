document.querySelectorAll('.menu').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open')));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));
document.querySelectorAll('.year').forEach(y=>y.textContent=new Date().getFullYear());
