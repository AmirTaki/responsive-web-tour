const menuBtn = document.querySelector(".menu-btn")
const navlinks = document.querySelector(".nav-links")

menuBtn.addEventListener("click", (e) => {
    navlinks.classList.toggle("mobile-menu")
})