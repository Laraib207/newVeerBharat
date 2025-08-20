// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
        navbar.classList.remove("active");
    }
});

// Dropdown functionality (for Products)
const productLink = document.querySelector(".nav-links li:nth-child(2) a");

productLink.addEventListener("click", (e) => {
    e.preventDefault();
    const dropdown = document.createElement("div");
    dropdown.className = "dropdown-menu";
    dropdown.innerHTML = `
        <a href="#">Premium Plans</a>
        <a href="#">Exclusive Deals</a>
        <a href="#">New Arrivals</a>
    `;
    
    const existingDropdown = document.querySelector(".dropdown-menu");
    if (existingDropdown) {
        existingDropdown.remove();
    } else {
        productLink.parentNode.appendChild(dropdown);
    }
});


$(document).ready(function(){
  $('.carousel').slick({
  slidesToShow: 1,
  dots:true,
  centerMode: true,
  });
});