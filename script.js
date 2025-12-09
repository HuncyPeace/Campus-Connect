/* ================================
   CampusConnect - Main JS
=================================== */

// 1. MOBILE NAV TOGGLE
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    navToggle.classList.toggle("open");
  });
}

// 2. SMOOTH SCROLL FOR NAV LINKS
const scrollLinks = document.querySelectorAll(".scroll-link");
const navLinks = document.querySelectorAll(".nav-link");

scrollLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    if (targetId && targetId.startsWith("#")) {
      e.preventDefault();
      const section = document.querySelector(targetId);

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }

      // Close mobile nav after click
      if (mobileMenu && mobileMenu.classList.contains("open")) {
        mobileMenu.classList.remove("open");
        navToggle && navToggle.classList.remove("open");
      }
    }
  });
});

// 3. ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
  let currentId = "";

  const scrollY = window.scrollY + 120; // offset for navbar

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;

    if (scrollY >= top && scrollY < top + height) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === `#${currentId}`) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);

// 4. BACK TO TOP BUTTON
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 5. SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback
  revealElements.forEach((el) => el.classList.add("visible"));
}

// 6. TOAST / ALERT SYSTEM
function showToast(message, type = "info") {
  let container = document.getElementById("toastContainer");

  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.style.position = "fixed";
    container.style.right = "1rem";
    container.style.bottom = "1rem";
    container.style.zIndex = "9999";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toast.style.marginTop = "0.5rem";
  toast.style.padding = "0.7rem 1rem";
  toast.style.borderRadius = "999px";
  toast.style.fontSize = "0.85rem";
  toast.style.color = "#f9fafb";
  toast.style.backgroundColor = "#0f172a";
  toast.style.boxShadow = "0 14px 35px rgba(15,23,42,0.7)";
  toast.style.border = "1px solid rgba(148,163,184,0.7)";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(10px)";
  toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";

  if (type === "success") toast.style.backgroundColor = "#16a34a";
  if (type === "error") toast.style.backgroundColor = "#dc2626";

  container.appendChild(toast);

  // animate in
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });

  // remove after delay
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 250);
  }, 2600);
}

// 7. CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = contactForm.querySelector('input[name="name"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const messageInput = contactForm.querySelector('textarea[name="message"]');

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !message) {
      showToast("Please fill in all fields.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }

    showToast("Thanks for reaching out to CampusConnect ✨", "success");
    contactForm.reset();
  });
}

function isValidEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}

// 8. DUMMY LOGIN STATE USING LOCALSTORAGE
const authBtn = document.getElementById("authBtn");

if (authBtn) {
  updateAuthButtonText();

  authBtn.addEventListener("click", () => {
    const isLoggedIn = localStorage.getItem("campusConnectUser");

    if (isLoggedIn) {
      localStorage.removeItem("campusConnectUser");
      showToast("Logged out successfully.", "info");
    } else {
      localStorage.setItem("campusConnectUser", "studentUser");
      showToast("Welcome to CampusConnect 🎓", "success");
    }

    updateAuthButtonText();
  });
}

function updateAuthButtonText() {
  if (!authBtn) return;
  const isLoggedIn = localStorage.getItem("campusConnectUser");
  authBtn.textContent = isLoggedIn ? "Logout" : "Login";
}
