const reveals = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
  );
  
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
  
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
  
      if (elementTop < windowHeight - 100) {
        el.classList.add("show");
      }
    });
  }
  
  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
  const form = document.getElementById("contactForm");
  
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you! I will contact you soon.");
    });
  }
  