const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const loader = document.querySelector(".page-loader");
const progress = document.querySelector(".scroll-progress");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

window.addEventListener("load", () => {
  window.setTimeout(() => loader?.classList.add("hide"), 450);
});

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 35, 260)}ms`;
  observer.observe(item);
});

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const value = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progress) progress.style.width = `${value}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

let ringX = 0;
let ringY = 0;
let dotX = 0;
let dotY = 0;

const moveCursor = (event) => {
  dotX = event.clientX;
  dotY = event.clientY;
  if (cursorDot) {
    cursorDot.style.left = `${dotX}px`;
    cursorDot.style.top = `${dotY}px`;
  }
};

const animateRing = () => {
  ringX += (dotX - ringX) * 0.18;
  ringY += (dotY - ringY) * 0.18;
  if (cursorRing) {
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
  }
  requestAnimationFrame(animateRing);
};

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", moveCursor);
  animateRing();
  document.querySelectorAll("a, button, .tilt-card, .link-stack a").forEach((item) => {
    item.addEventListener("mouseenter", () => cursorRing?.classList.add("active"));
    item.addEventListener("mouseleave", () => cursorRing?.classList.remove("active"));
  });
}

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((0.5 - y / rect.height)) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);

document.querySelector(".copy-mail")?.addEventListener("click", async (event) => {
  const email = event.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = "Email copied";
  } catch {
    toast.textContent = email;
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
