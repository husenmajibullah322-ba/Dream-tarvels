
const USERS_KEY = "dt_users";
const SESSION_KEY = "dt_session";
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }));
}
function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {
    return null;
  }
}
function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = "form-msg " + (type || "");
}
(function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    toggle.classList.toggle("open");
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      toggle.classList.remove("open");
      links.classList.remove("open");
    });
  });
})();
(function reflectSession() {
  const authLinks = document.getElementById("authLinks");
  const navUser = document.getElementById("navUser");
  const navUserName = document.getElementById("navUserName");
  const logoutLink = document.getElementById("logoutLink");
  if (!authLinks || !navUser) return;
  const session = getSession();
  if (session) {
    authLinks.style.display = "none";
    navUser.classList.add("active");
    if (navUserName) navUserName.textContent = session.name.split(" ")[0];
  }
  if (logoutLink) {
    logoutLink.addEventListener("click", function () {
      clearSession();
      window.location.reload();
    });
  }
})();
(function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;
  const msgEl = document.getElementById("registerMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    if (password.length < 6) {
      showMsg(msgEl, "Password must be at least 6 characters.", "error");
      return;
    }
    if (password !== confirm) {
      showMsg(msgEl, "Passwords do not match.", "error");
      return;
    }
    const users = getUsers();
    if (users.some(function (u) { return u.email === email; })) {
      showMsg(msgEl, "An account with this email already exists.", "error");
      return;
    }
    const newUser = { name: name, email: email, password: password };
    users.push(newUser);
    saveUsers(users);
    setSession(newUser);
    showMsg(msgEl, "Account created! Redirecting…", "success");
    setTimeout(function () {
      window.location.href = "index.html";
    }, 800);
  });
})();
(function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  const msgEl = document.getElementById("loginMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const users = getUsers();
    const match = users.find(function (u) { return u.email === email && u.password === password; });
    if (!match) {
      showMsg(msgEl, "Incorrect email or password.", "error");
      return;
    }
    setSession(match);
    showMsg(msgEl, "Welcome back! Redirecting…", "success");
    setTimeout(function () {
      window.location.href = "index.html";
    }, 700);
  });
})();
(function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const msgEl = document.getElementById("contactMsg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    showMsg(msgEl, "Thank you! We'll get back to you soon.", "success");
    form.reset();
  });
})();
(function initBookingModal() {
  const modal = document.getElementById("bookingModal");
  if (!modal) return;
  const closeBtn = document.getElementById("closeModal");
  const okBtn = document.getElementById("modalOkBtn");
  const titleEl = document.getElementById("modalTitle");
  const textEl = document.getElementById("modalText");
  document.querySelectorAll("[data-package]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const pkg = btn.getAttribute("data-package");
      const price = btn.getAttribute("data-price");
      const session = getSession();
      titleEl.textContent = pkg + " requested!";
      textEl.textContent = session
        ? "Thanks " + session.name.split(" ")[0] + "! Your " + pkg + " (" + price + ") request is in. Our team will confirm shortly."
        : "Your " + pkg + " (" + price + ") request is in. Log in next time to track it from your account.";
      modal.classList.add("active");
    });
  });
  function close() {
    modal.classList.remove("active");
  }
  closeBtn.addEventListener("click", close);
  okBtn.addEventListener("click", close);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) close();
  });
})();