// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 4000); // Loader visible for 4s
});

// ===== TYPEWRITER =====
const textArray = ["from Modern Threats", "from Malware", "from Phishing Attacks"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;
const typewriter = document.getElementById("typewriter");

function typeEffect() {
  if (charIndex === 0 && !isDeleting) currentText = textArray[index];
  typewriter.textContent = currentText.substring(0, charIndex);

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(typeEffect, 80);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 40);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
    } else {
      isDeleting = false;
      index = (index + 1) % textArray.length;
      setTimeout(typeEffect, 300);
    }
  }
}
typeEffect();
