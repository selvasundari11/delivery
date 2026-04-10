// document.addEventListener("DOMContentLoaded", function () {
//   // 1. SEARCH functionality
//   const searchInput = document.querySelector(".search-form input");
//   if (searchInput) {
//     searchInput.addEventListener("input", function () {
//       console.log("Searching:", this.value);
//     });
//   }

//   // 2. SLIDER functionality
//   function animateSlider(card) {
//     const slides = card.querySelectorAll(".slide");
//     let currentIndex = 0;
//     let interval;

//     function nextSlide() {
//       slides[currentIndex].classList.remove("active");
//       currentIndex = (currentIndex + 1) % slides.length;
//       slides[currentIndex].classList.add("active");
//     }

//     interval = setInterval(nextSlide, 3000);
//   }

//   // Start BOTH sliders
//   const leftSlider = document.querySelector(".slider-left");
//   const rightSlider = document.querySelector(".slider-right");

//   if (leftSlider) animateSlider(leftSlider);
//   if (rightSlider) animateSlider(rightSlider);
// });

// // FAQ Toggle
// document.querySelectorAll(".faq-question").forEach((question) => {
//   question.addEventListener("click", function () {
//     const answer = this.nextElementSibling;
//     const icon = this.querySelector("i");

//     // Toggle active
//     this.classList.toggle("active");
//     answer.classList.toggle("active");

//     // Rotate icon
//     icon.style.transform = this.classList.contains("active")
//       ? "rotate(180deg)"
//       : "rotate(0deg)";
//   });
// });
// document.querySelectorAll(".heart-icon").forEach((icon) => {
//   icon.addEventListener("click", function () {
//     this.classList.toggle("fa-regular");
//     this.classList.toggle("fa-solid");
//     this.style.color = this.classList.contains("fa-solid")
//       ? "#ff4d4d"
//       : "#4CAF50";
//   });
// });
// // Register Free

// const modal = document.getElementById("registerModal");
// const openBtn = document.querySelector(".register-free-btn"); // Matches your original class
// const closeBtn = document.getElementById("closeModal");

// // Open Modal
// openBtn.addEventListener("click", (e) => {
//   e.preventDefault();
//   document.getElementById("registerModal").style.display = "flex";
// });

// // Close Modal
// closeBtn.addEventListener("click", () => {
//   modal.style.display = "none";
// });

// // Close when clicking outside the box
// window.addEventListener("click", (e) => {
//   if (e.target === modal) {
//     modal.style.display = "none";
//   }
// });

// //after register success message

// document.addEventListener("DOMContentLoaded", function () {
//   const loginBtn = document.querySelector(".login-submit"); // correct selector
//   const regBtn = document.getElementById("regBtn");
//   const userProfile = document.getElementById("userProfileContent");
//   const successScreen = document.getElementById("successScreen");

//   // Optional: if you have a separate login link with id="loginBtn", add that here too.

//   function showUserProfile() {
//     if (regBtn && userProfile) {
//       regBtn.style.display = "none";
//       userProfile.style.display = "flex";
//     }
//   }

//   // Bind to the form submit button
//   if (loginBtn) {
//     loginBtn.addEventListener("click", function (e) {
//       e.preventDefault();

//       // 1. Show success overlay
//       successScreen.style.display = "flex";

//       // 2. After 2 seconds, hide overlay and show icons/profile
//       setTimeout(function () {
//         successScreen.style.display = "none";
//         showUserProfile();
//       }, 2000);
//     });
//   }
// });

document.addEventListener("DOMContentLoaded", function () {
  // 1. SEARCH input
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

  const leftSlider = document.querySelector(".slider-left");
  const rightSlider = document.querySelector(".slider-right");

  if (leftSlider) animateSlider(leftSlider);
  if (rightSlider) animateSlider(rightSlider);

  // 3. FAQ toggle
  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", function () {
      const answer = this.nextElementSibling;
      const icon = this.querySelector("i");

      this.classList.toggle("active");
      answer.classList.toggle("active");

      icon.style.transform = this.classList.contains("active")
        ? "rotate(180deg)"
        : "rotate(0deg)";
    });
  });

  // 4. Heart icon toggle
  document.querySelectorAll(".heart-icon").forEach((icon) => {
    icon.addEventListener("click", function () {
      this.classList.toggle("fa-regular");
      this.classList.toggle("fa-solid");
      this.style.color = this.classList.contains("fa-solid")
        ? "#ff4d4d"
        : "#4CAF50";
    });
  });

  // 5. Register modal
  const modal = document.getElementById("registerModal");
  const openBtn = document.querySelector(".register-free-btn"); // open modal
  const closeBtn = document.getElementById("closeModal");

  // Open modal
  if (openBtn) {
    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      modal.style.display = "flex";
    });
  }

  // Close modal
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  // Close when clicking outside the box
  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  // 6. AFTER LOGIN / REGISTER SUCCESS MESSAGE
  const loginBtn = document.querySelector(".login-submit"); // the Login button inside modal
  const successScreen = document.getElementById("successScreen");

  // Function to hide Register Free and show 4 icons + profile
  function showUserProfile() {
    const regBtn = document.getElementById("regBtn");
    const userProfile = document.getElementById("userProfileContent");

    if (regBtn && userProfile) {
      regBtn.style.display = "none"; // hide Register Free
      userProfile.style.display = "flex"; // show 4 icons + profile
    }
  }

  if (loginBtn && successScreen) {
    loginBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // 1. Show success overlay
      successScreen.style.display = "flex";

      // 2. After 2 seconds, hide overlay and show icons + profile
      setTimeout(function () {
        successScreen.style.display = "none";
        showUserProfile(); // hides Register Free, shows icons + profile
      }, 2000);
    });
  }
});
//bell notfication

const bellBtn = document.getElementById("bellIcon");
const notifPopup = document.getElementById("notifPopup");
const closeBtn = document.querySelector(".close-notif");

// Toggle popup on bell click
bellBtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (notifPopup.style.display === "block") {
    notifPopup.style.display = "none";
  } else {
    notifPopup.style.display = "block";
  }
});

// Close when clicking the 'X'
closeBtn.addEventListener("click", function () {
  notifPopup.style.display = "none";
});

// Close if user clicks anywhere else on the screen
window.addEventListener("click", function (e) {
  if (!bellBtn.contains(e.target) && !notifPopup.contains(e.target)) {
    notifPopup.style.display = "none";
  }
});