const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const subscribeForm = document.getElementById("subscribeForm");
const navigationToggle = document.querySelector(".nav-toggle");
const navigation = document.getElementById("site-navigation");

function closeNavigation() {
  navigationToggle?.setAttribute("aria-expanded", "false");
  navigationToggle?.setAttribute("aria-label", "Open navigation menu");
  navigationToggle?.closest(".navbar")?.classList.remove("is-open");
}

navigationToggle?.addEventListener("click", () => {
  const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true";
  navigationToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigationToggle.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation menu" : "Close navigation menu",
  );
  navigationToggle.closest(".navbar")?.classList.toggle("is-open", !isExpanded);
});

navigation?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) closeNavigation();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = event.target.identity.value.trim();
  const password = event.target.password.value;

  if (!username || !password) {
    showStatus("loginStatus", "Please fill in all fields.", "error");
    return;
  }

  localStorage.setItem("beanSceneLoggedIn", "true");
  showStatus("loginStatus", "Login successful! Redirecting...", "success");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
});

registerForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = event.target.name.value.trim();
  const email = event.target.email.value.trim();
  const phone = event.target.phone.value.trim();
  const password = event.target.password.value;

  if (!name || !email || !phone || !password) {
    showStatus("registerStatus", "Please fill in all fields.", "error");
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showStatus(
      "registerStatus",
      "Please enter a valid email address.",
      "error",
    );
    return;
  }

  showStatus(
    "registerStatus",
    "Account created successfully! Redirecting to login...",
    "success",
  );

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
});

function showStatus(elementId, message, type) {
  const statusEl = document.getElementById(elementId);
  if (statusEl) {
    statusEl.textContent = message;
    statusEl.className = "form-status " + type;
  }
}

subscribeForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  showStatus(
    "subscribeStatus",
    "Thanks for your interest. Newsletter signup is not connected yet.",
    "success",
  );
  subscribeForm.reset();
});

const authLink = document.getElementById("authLink");

if (authLink && localStorage.getItem("beanSceneLoggedIn") === "true") {
  authLink.textContent = "Logout";
  authLink.href = "#";

  authLink.addEventListener("click", (event) => {
    event.preventDefault();

    localStorage.removeItem("beanSceneLoggedIn");
    window.location.href = "index.html";
  });
}
