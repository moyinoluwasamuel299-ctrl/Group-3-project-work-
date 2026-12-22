// work out the cost of a room
function calculateStay(button, price) {
  var card = button.parentElement;
  var nights = Number(card.querySelector("input").value);
  var total = card.querySelector(".total");

  if (nights < 1 || !Number.isInteger(nights)) {
    total.textContent = "Please enter a whole number of nights.";
    return;
  }
  total.textContent = "Total: ₦" + (nights * price).toLocaleString();
}

// booking bar
function checkDates(event) {
  event.preventDefault();
  var checkin = document.getElementById("checkin").value;
  var checkout = document.getElementById("checkout").value;
  var msg = document.getElementById("bookingMsg");

  if (checkout <= checkin) {
    msg.textContent = "Check out date must be after check in date.";
  } else {
    msg.textContent = "Rooms are available. Please choose one below.";
  }
}

// photo slider
var photos = ["https://unsplash.com/photos/DE9MM2voqKc/download?force=true&w=1200", "https://unsplash.com/photos/jcqRPNZHTcc/download?force=true&w=1200", "https://unsplash.com/photos/GmW4hfTX0ns/download?force=true&w=1200"];
var current = 0;

function changePhoto(step) {
  current = (current + step + photos.length) % photos.length;
  document.getElementById("slide").src = photos[current];
}

// menu tabs
function showMenu(name, button) {
  var lists = document.querySelectorAll(".menu-list");
  for (var i = 0; i < lists.length; i++) {
    lists[i].hidden = lists[i].id !== name;
  }
  document.querySelector(".tabs .active").classList.remove("active");
  button.classList.add("active");
}

// contact form
function sendMessage(event) {
  event.preventDefault();
  event.target.reset();
  document.getElementById("sent").textContent = "Thank you. We will get back to you soon.";
}

// white menu bar after scrolling
window.addEventListener("scroll", function () {
  document.querySelector("header").classList.toggle("scrolled", window.scrollY > 60);
});

// front page slideshow
var slideNo = 0;
setInterval(nextSlide, 5000);

function showSlide(number) {
  var slides = document.querySelectorAll(".slide");
  var dots = document.querySelectorAll(".dot");
  slides[slideNo].classList.remove("show");
  dots[slideNo].classList.remove("on");
  slideNo = number;
  slides[slideNo].classList.add("show");
  dots[slideNo].classList.add("on");
}

function nextSlide() {
  showSlide((slideNo + 1) % 3);
}

// phone menu
function toggleNav() {
  document.querySelector("nav").classList.toggle("open");
}

document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    document.querySelector("nav").classList.remove("open");
  });
});

// newsletter
function subscribe(event) {
  event.preventDefault();
  event.target.reset();
  document.getElementById("subscribed").textContent = "Thank you for signing up.";
}

// underline the menu link for the section on screen
function setActiveLink() {
  var current = "home";
  document.querySelectorAll("nav a:not(.book-btn)").forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= 150) {
      current = section.id;
    }
  });
  document.querySelectorAll("nav a:not(.book-btn)").forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();
