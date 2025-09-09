// Sidebar open/close
document.addEventListener("DOMContentLoaded", function () {
  const cartIcon = document.getElementById("cartIcon");
  const sidebar = document.getElementById("sidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  if (cartIcon && sidebar && closeSidebar) {
    cartIcon.addEventListener("click", function () {
      sidebar.classList.add("open");
    });
    cartIcon.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        sidebar.classList.add("open");
      }
    });
    closeSidebar.addEventListener("click", function () {
      sidebar.classList.remove("open");
    });
    // close sidebar on outside click
    document.addEventListener("click", function (e) {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        e.target !== cartIcon
      ) {
        sidebar.classList.remove("open");
      }
    });
  }
});
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides((slideIndex += n));
}

function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

setInterval(() => {
  plusSlides(1);
}, 3000);

// Sign In Modal logic
document.addEventListener("DOMContentLoaded", function () {
  const signInBtn = document.getElementById("signInBtn");
  const signInModal = document.getElementById("signInModal");
  const closeModal = document.getElementById("closeModal");
  if (signInBtn && signInModal && closeModal) {
    signInBtn.addEventListener("click", function () {
      signInModal.style.display = "block";
    });
    closeModal.addEventListener("click", function () {
      signInModal.style.display = "none";
    });
    window.addEventListener("click", function (event) {
      if (event.target === signInModal) {
        signInModal.style.display = "none";
      }
    });
  }
});
