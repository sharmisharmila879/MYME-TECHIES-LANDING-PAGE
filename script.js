const nav = document.querySelector(".nav");
const navLinks = document.querySelector(".nav__links");
const navToggle = document.querySelector(".nav__toggle");

const toggleNavState = () => nav.classList.toggle("nav--open");

const closeNav = () => nav.classList.remove("nav--open");

const handleScroll = () => {
  const scrolled = window.scrollY > 32;
  nav.classList.toggle("nav--scrolled", scrolled);
};

const handleLinkHover = (event) => {
  if (event.target.classList.contains("nav__link")) {
    nav.classList.add("nav--hover");
  }
};

const handleLinkLeave = (event) => {
  if (event.target.classList.contains("nav__link")) {
    nav.classList.remove("nav--hover");
  }
};

const form = document.querySelector("#contact-form");

const handleFormSubmit = (event) => {
  if (!form) return;
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get("name") || "Visitor";
  const email = formData.get("email") || "Not provided";
  const message = formData.get("message") || "No message";

  const subject = `New landing page inquiry from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

  const mailtoLink = `mailto:sharmisharmila879@gmail.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.open(mailtoLink, "_blank");
  form.reset();
};

window.addEventListener("scroll", handleScroll);
navToggle.addEventListener("click", toggleNavState);
navLinks.addEventListener("mouseenter", handleLinkHover, true);
navLinks.addEventListener("mouseleave", handleLinkLeave, true);

navLinks.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => closeNav());
});

handleScroll();

if (form) {
  form.addEventListener("submit", handleFormSubmit);
}
