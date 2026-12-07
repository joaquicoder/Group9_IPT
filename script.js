const swiper = new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween: 30,

  // Pagination bullet
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    },
  }
});


const burger = document.getElementById("burger");
const navMenu = document.getElementById("nav-menu");

// Toggle burger menu
burger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  burger.classList.toggle("active");

  const isOpen = navMenu.classList.contains("active");
  burger.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking a navigation link
document.querySelectorAll("#nav-menu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
  });
});


const sections = document.querySelectorAll(
  "#hero, #about, #gallery, #security, #faq"
);

const navLinks = document.querySelectorAll("nav ul li a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      navLinks.forEach(link => {
        link.classList.remove("active");
      });

      const activeLink = document.querySelector(
        `nav ul li a[href="#${entry.target.id}"]`
      );

      if (activeLink) {
        activeLink.classList.add("active");
      }
    }
  });
}, {
  rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
  observer.observe(section);
});

function change1() {
    document.getElementById("change1").textContent = "Standard Edition";
    document.getElementById("finish1").textContent = "100$";
}

function change2() {
    document.getElementById("change1").textContent = "Premium Edition";
    document.getElementById("finish1").textContent = "500$";
}

function change3() {
    document.getElementById("change3").textContent = "Black Variation";
}

function change4() {
    document.getElementById("change3").textContent = "Silver Variation";
}


const questions = document.querySelectorAll('.question')
questions.forEach(function (question){
  question.addEventListener('click', function (){
    question.classList.toggle('open')
  })
})
