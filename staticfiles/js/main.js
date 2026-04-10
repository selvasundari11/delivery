document.addEventListener("DOMContentLoaded", function () {
  // 1. SEARCH functionality
  const searchInput = document.querySelector(".search-form input");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      console.log("Searching:", this.value);
    });
  }

  // 2. SLIDER functionality
  function animateSlider(card) {
    const slides = card.querySelectorAll(".slide");
    let currentIndex = 0;
    let interval;

    function nextSlide() {
      slides[currentIndex].classList.remove("active");
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add("active");
    }

    interval = setInterval(nextSlide, 3000);
  }

  // Start BOTH sliders
  const leftSlider = document.querySelector(".slider-left");
  const rightSlider = document.querySelector(".slider-right");

  if (leftSlider) animateSlider(leftSlider);
  if (rightSlider) animateSlider(rightSlider);
});

// FAQ Toggle
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const icon = this.querySelector('i');
        
        // Toggle active
        this.classList.toggle('active');
        answer.classList.toggle('active');
        
        // Rotate icon
        icon.style.transform = this.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
    });
});
document.querySelectorAll(".heart-icon").forEach((icon) => {
  icon.addEventListener("click", function () {
    this.classList.toggle("fa-regular");
    this.classList.toggle("fa-solid");
    this.style.color = this.classList.contains("fa-solid")
      ? "#ff4d4d"
      : "#4CAF50";
  });
});