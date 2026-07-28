/* ===========================================
   SANITY
   Main JavaScript
=========================================== */

// ===============================
// Mobile Navigation
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuBtn.innerHTML =
        '<i class="fa-solid fa-xmark"></i>';

    }else{

        menuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    }

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

    });

});


// ===============================
// Dark Mode
// ===============================

const themeBtn =
document.getElementById("theme-btn");

const body = document.body;

// Load saved theme

if(localStorage.getItem("theme") === "dark"){

    body.classList.add("dark");

    themeBtn.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click",()=>{

    body.classList.toggle("dark");

    if(body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});


// ===============================
// Sticky Navbar Shadow
// ===============================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.12)";

    }

    else{

        navbar.style.boxShadow =
        "0 2px 12px rgba(0,0,0,.04)";

    }

});


// ===============================
// Scroll To Top Button
// ===============================

const topBtn =
document.createElement("button");

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 350){

        topBtn.classList.add("show");

    }

    else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ===============================
// Active Navigation
// ===============================

const currentPage =
window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    if(link.getAttribute("href")===currentPage){

        link.classList.add("active");

    }

});


// ===============================
// Fade Animation
// ===============================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(
".card,.step,.stat,.hero-text,.hero-image,.cta"
).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});


// ===============================
// Counter Animation
// ===============================

const counters =
document.querySelectorAll(".stat h2");

let started = false;

window.addEventListener("scroll",()=>{

    const stats =
    document.querySelector(".stats");

    if(!stats) return;

    const position =
    stats.offsetTop - 500;

    if(window.scrollY > position && !started){

        started = true;

        counters.forEach(counter=>{

            const target =
            counter.innerText;

            if(target.includes("/")) return;

            if(target.includes("%")) return;

            if(target.includes("+")){

                const value =
                parseInt(target);

                let count = 0;

                const speed =
                value / 60;

                const update = ()=>{

                    if(count < value){

                        count += speed;

                        counter.innerHTML =
                        Math.floor(count)+"+";

                        requestAnimationFrame(update);

                    }

                    else{

                        counter.innerHTML =
                        value+"+";

                    }

                }

                update();

            }

        });

    }

});