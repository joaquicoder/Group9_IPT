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
  "#hero, #about, #gallery, #table, #faq"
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
