document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-item");
  const sections = document.querySelectorAll(".page-section");
  const header = document.querySelector("header");

  // --- 1. Mobile Menu Toggle ---
  const toggleMenu = () => {
    navLinks.classList.toggle("show");
    mobileMenuBtn.classList.toggle("toggle-active");
  };

  mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Mencegah klik menyebar ke document
    toggleMenu();
  });

  // Tutup menu jika link di dalamnya diklik
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (navLinks.classList.contains("show")) {
        toggleMenu();
      }
    });
  });

  // Tutup menu jika pengguna mengklik di luar area menu/header
  document.addEventListener("click", (e) => {
    if (navLinks.classList.contains("show") && !header.contains(e.target)) {
      toggleMenu();
    }
  });

  // --- 2. Active Link on Scroll Highlight & Header Shrink ---
  window.addEventListener("scroll", () => {
    let currentSectionId = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      // Menentukan section aktif
      if (window.scrollY >= sectionTop - 150) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // Menambahkan/menghapus class active pada nav item
    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${currentSectionId}`) {
        item.classList.add("active");
      }
    });
  });

  // --- 3. Contact Form Submission Handler ---
  const contactForm = document.getElementById("cafeForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Menghentikan reload halaman
      const name = document.getElementById("name").value;
      // Feedback sederhana (bisa diganti modal yang lebih bagus)
      alert(
        `Thank you, ${name}! Your message has been received. We will get back to you soon.`,
      );
      contactForm.reset(); // Mereset form
    });
  }
});
