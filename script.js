// LOADER
window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

// STICKY NAVBAR + ACTIVE LINK
window.addEventListener("scroll", () => {
    document.querySelector(".navbar").classList.toggle("sticky", window.scrollY > 50);
    
    let sections = document.querySelectorAll("section");
    let navLinks = document.querySelectorAll(".navbar a");
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");
        if(top >= offset && top < offset + height){
            navLinks.forEach(link => link.classList.remove("active"));
            if(document.querySelector(".navbar a[href*=" + id + "]")){
                document.querySelector(".navbar a[href*=" + id + "]").classList.add("active");
            }
        }
    });

    document.getElementById("backToTop").style.display = window.scrollY > 300 ? "block" : "none";
});

// BACK TO TOP
document.getElementById("backToTop").onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});

// COUNTER ANIMATION FIX - once: true hata diya
const counters = document.querySelectorAll(".counter");
const speed = 200;
let counterStarted = false; // sirf 1 bar chale

const startCounter = () => {
    if(counterStarted) return;
    counterStarted = true;
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;
            const inc = target / speed;
            if(count < target){
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else { counter.innerText = target + "+"; }
        }
        updateCount();
    });
}
window.addEventListener("scroll", () => {
    if(window.scrollY > 400) startCounter();
});

// SCROLL REVEAL
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if(el.getBoundingClientRect().top < window.innerHeight - 100){
            el.classList.add("active");
        }
    });
});

// LIGHTBOX
function openLightbox(src){
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = src;
}
function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}