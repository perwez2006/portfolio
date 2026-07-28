/* ===========================================
   PORTFOLIO WEBSITE JAVASCRIPT
=========================================== */

// ============================
// Mobile Menu
// ============================

const menu = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-links");

if(menu){

menu.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

// ============================
// Sticky Navbar
// ============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

navbar.style.background="#0F172A";
navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.15)";
navbar.style.padding="14px 0";

}else{

navbar.style.background="#0F172A";
navbar.style.boxShadow="none";
navbar.style.padding="18px 0";

}

});

// ============================
// Smooth Scroll
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// ============================
// Active Navigation Link
// ============================

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(window.scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ============================
// Scroll Reveal Animation
// ============================

const reveals=document.querySelectorAll(

".skill-card,.project-card,.contact-card,.soft-card,.info-card,.timeline-item"

);

function revealElements(){

const windowHeight=window.innerHeight;

reveals.forEach(el=>{

const elementTop=el.getBoundingClientRect().top;

if(elementTop<windowHeight-100){

el.style.opacity="1";

el.style.transform="translateY(0)";

}

});

}

reveals.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(40px)";

el.style.transition=".7s ease";

});

window.addEventListener("scroll",revealElements);

revealElements();

// ============================
// Contact Form Validation
// ============================

const form=document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector('input[type="text"]');

const email=form.querySelector('input[type="email"]');

if(name.value.trim()===""||email.value.trim()===""){

alert("Please fill all required fields.");

return;

}

alert("Thank you! Your message has been sent.");

form.reset();

});

}

// ============================
// Back To Top Button
// ============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#2563EB";
topBtn.style.color="#fff";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 10px 25px rgba(37,99,235,.3)";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

console.log("Portfolio Website Loaded Successfully");