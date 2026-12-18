const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
menuIcon.addEventListener("click", () => {
  const open = navbar.classList.toggle("active");
  menuIcon.textContent = open ? "×" : "☰";
  menuIcon.setAttribute("aria-expanded", String(open));
});
const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("#status").textContent = "Form alanları geçerli. Bu örnek form mesaj göndermez.";
  });
}
