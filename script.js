// =====================================
// Qimmat Video Studio Premium JS
// =====================================

// Loader

window.addEventListener("load", () => {

const loader=document.getElementById("loader");

if(loader){

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1500);

}

});

// Header Scroll

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(!header) return;

if(window.scrollY>50){

header.style.background="rgba(0,0,0,.95)";
header.style.boxShadow="0 0 20px gold";

}else{

header.style.background="rgba(0,0,0,.45)";
header.style.boxShadow="none";

}

});

// Card Animation

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";
}

});

},{threshold:.2});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(80px)";
card.style.transition=".8s";

observer.observe(card);

});

// Hero Animation

const hero=document.querySelector(".hero-content");

if(hero){

hero.animate([

{

opacity:0,
transform:"translateY(60px)"

},

{

opacity:1,
transform:"translateY(0)"

}

],{

duration:1800,
fill:"forwards"

});

}

// Buttons

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 30px gold";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="none";

});

});

// Scroll Top

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="60px";
topBtn.style.height="60px";
topBtn.style.borderRadius="50%";
topBtn.style.background="#FFD700";
topBtn.style.border="none";
topBtn.style.fontSize="25px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Navbar Active

document.querySelectorAll("nav a").forEach(link=>{

link.addEventListener("click",()=>{

document.querySelectorAll("nav a").forEach(a=>{

a.classList.remove("active");

});

link.classList.add("active");

});

});

// Barcha Ma'lumot

function toggleInfo(id){

const box=document.getElementById(id);

if(box){

box.classList.toggle("active");

}

}

// Console

console.log("Qimmat Video Studio Premium");
// =====================================
// Video Auto Play + Zoom Effect
// =====================================

const bgVideo = document.querySelector(".bg-video");

if (bgVideo) {

    bgVideo.play().catch(() => {});

    let zoom = 1;

    setInterval(() => {

        zoom += 0.0002;

        if (zoom >= 1.08) zoom = 1;

        bgVideo.style.transform = `scale(${zoom})`;

    }, 40);

}

// =====================================
// Counter Animation
// =====================================

const counters = document.querySelectorAll(".counter-card h2");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = Number(counter.dataset.target);

            let count = 0;

            const speed = target / 100;

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerHTML = Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerHTML = target + "+";

                }

            };

            update();

            counterObserver.unobserve(counter);

        }

    });

}, { threshold: .5 });

counters.forEach(counter => {

    counterObserver.observe(counter);

});

// =====================================
// Gallery Click
// =====================================

document.querySelectorAll(".gallery-item img").forEach(img => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = "0";
        overlay.style.top = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.95)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.cursor = "zoom-out";
        overlay.style.zIndex = "99999";

        const image = document.createElement("img");

        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.border = "4px solid gold";
        image.style.borderRadius = "20px";
        image.style.boxShadow = "0 0 40px gold";

        overlay.appendChild(image);

        document.body.appendChild(overlay);

        overlay.onclick = () => {

            overlay.remove();

        };

    });

});

// =====================================
// Gold Particles
// =====================================

for (let i = 0; i < 40; i++) {

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";

    p.style.animationDuration = 5 + Math.random() * 8 + "s";

    p.style.animationDelay = Math.random() * 5 + "s";

    document.body.appendChild(p);

}

// =====================================
// Mouse Glow
// =====================================

document.addEventListener("mousemove", (e) => {

    document.documentElement.style.setProperty("--mouse-x", e.clientX + "px");

    document.documentElement.style.setProperty("--mouse-y", e.clientY + "px");

});

// =====================================
// Social Hover Effect
// =====================================

document.querySelectorAll(".social-icons a").forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "translateY(-10px) scale(1.2)";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "translateY(0px) scale(1)";

    });

});

// =====================================
// Console
// =====================================

console.log("Premium Effects Loaded");