// Typing effect, nav toggle and scroll reveal
const messages = [
  "Data Cleaning • Regression • ML", 
  "Python (Pandas, NumPy) • C", 
  "Azure Blob • Docker • Deployment"
];
let i = 0, j = 0, current = '', isDeleting = false;
const el = document.getElementById('typing');
function typeTick(){
  if(!el) return;
  const full = messages[i];
  if(isDeleting){
    current = full.substring(0, j--);
  } else {
    current = full.substring(0, j++);
  }
  el.textContent = current;
  let delay = isDeleting ? 40 : 90;
  if(!isDeleting && j === full.length+1){ delay = 1000; isDeleting = true; }
  if(isDeleting && j === 0){ isDeleting = false; i = (i+1)%messages.length; }
  setTimeout(typeTick, delay);
}
setTimeout(typeTick, 600);

// Nav toggle for small screens
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
if(navToggle && navLinks){
  navToggle.addEventListener('click', ()=>{
    navLinks.classList.toggle('active');
  });
  // Close nav when clicking on links
  navLinks.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',()=>{
      navLinks.classList.remove('active');
    });
  });
}

// Scroll reveal
const observers = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('active'); }
  });
},{threshold:0.12});
observers.forEach(el=>io.observe(el));

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      const t = document.querySelector(href);
      if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});
