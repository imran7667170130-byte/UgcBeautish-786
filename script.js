const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const toast = document.querySelector("#toast");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3600);
}

// Pause other portfolio videos when a visitor starts playing one.
const portfolioVideos = document.querySelectorAll(".work-card video");
portfolioVideos.forEach((video) => {
  video.addEventListener("play", () => {
    portfolioVideos.forEach((otherVideo) => {
      if (otherVideo !== video) otherVideo.pause();
    });
  });
});

// Demo contact form: prepares a mailto draft. It does not send or store the information.
emailjs.init({
   publicKey: "FoYijqYnx1-ULLaYT"
   });
  
   document.querySelector("#contact-form").addEventListener("submit", function (event) {
   event.preventDefault();
  
   emailjs.sendForm(
   "service_57mkp24",
   "template_83cv5xg",
   this
  ).then(
   function () {
   showToast("Enquiry sent successfully!");
  document.querySelector("#contact-form").reset();
   },
   function (error) {
    console.error("EmailJS status:", error.status);
    console.error("EmailJS error details:", error.text || error);
  
    showToast("Email failed. Check the browser console.");
   }
//   );
    })

