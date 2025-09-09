// Fetch books data
fetch("https://all-apis.com/books?page=1&limit=16")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.books);
    data.books.forEach((book) => {
      // Create a new book element

      const bookElement = document.createElement("div");
      bookElement.classList.add("shop");
      bookElement.innerHTML = `
        <img src="${book.image[0]}" alt="${book.title}" width="200" height="200" />
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Rating: ${book.rating}</p>
        <p class = "price">Price: ${book.price}</p>
      `;
      document.querySelector(".shop-api").appendChild(bookElement);
    });
  })
  .catch((error) => {
    console.error("Error:", error);
  });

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
    //  close sidebar on outside click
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
