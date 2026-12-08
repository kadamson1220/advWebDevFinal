import "./scss/styles.scss";
import { loadPage, getPageID } from "./model.js";
import { auth, firebaseReady } from "./firebase.js";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
let currentUser = auth ? auth.currentUser : null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("toast--visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("toast--visible"), 3200);
}

function updateAccountLink() {
  const label = document.querySelector("#accountLabel");
  if (label) label.textContent = currentUser ? "Log out" : "Account";
}

function changeRoute() {
  const pageID = getPageID();
  app.innerHTML = loadPage(pageID);
  document.body.dataset.page = pageID;
  updateAccountLink();
  attachPageListeners();
  window.scrollTo(0, 0);
}

function getAuthErrorMessage(error) {
  const messages = {
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/user-not-found": "No account was found for this email.",
    "auth/wrong-password": "The email or password is incorrect.",
    "auth/email-already-in-use": "An account already uses this email.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Choose a password with at least 6 characters.",
    "auth/network-request-failed": "Check your internet connection and try again.",
  };
  return messages[error.code] || "Something went wrong. Please try again.";
}

async function handleLogin(event) {
  event.preventDefault();
  if (!firebaseReady) return showToast("Add your Firebase settings to the .env file first.");
  const form = event.currentTarget;
  try {
    const credential = await signInWithEmailAndPassword(auth, form.elements.email.value.trim(), form.elements.password.value);
    currentUser = credential.user;
    showToast("You are logged in.");
    window.location.hash = "home";
  } catch (error) { showToast(getAuthErrorMessage(error)); }
}

async function handleSignup(event) {
  event.preventDefault();
  if (!firebaseReady) return showToast("Add your Firebase settings to the .env file first.");
  const form = event.currentTarget;
  try {
    const credential = await createUserWithEmailAndPassword(auth, form.elements.email.value.trim(), form.elements.password.value);
    await updateProfile(credential.user, { displayName: `${form.elements.firstName.value.trim()} ${form.elements.lastName.value.trim()}` });
    currentUser = credential.user;
    showToast("Your account was created.");
    window.location.hash = "home";
  } catch (error) { showToast(getAuthErrorMessage(error)); }
}

function attachPageListeners() {
  document.querySelectorAll(".buy-button").forEach((button) => button.addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("keurigCart") || "[]");
    cart.push(button.dataset.product);
    localStorage.setItem("keurigCart", JSON.stringify(cart));
    updateCartCount();
    showToast("Added to your cart.");
  }));
  const loginForm = document.querySelector("#loginForm");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);
  const signupForm = document.querySelector("#signupForm");
  if (signupForm) signupForm.addEventListener("submit", handleSignup);
  document.querySelectorAll(".quantity-button").forEach((button) => button.addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("keurigCart") || "[]");
    const productID = button.dataset.product;
    if (button.dataset.action === "plus") cart.push(productID);
    if (button.dataset.action === "minus") {
      const itemIndex = cart.indexOf(productID);
      if (itemIndex !== -1) cart.splice(itemIndex, 1);
    }
    localStorage.setItem("keurigCart", JSON.stringify(cart));
    updateCartCount();
    changeRoute();
  }));
  document.querySelectorAll(".remove-item").forEach((button) => button.addEventListener("click", () => {
    const cart = JSON.parse(localStorage.getItem("keurigCart") || "[]").filter((id) => id !== button.dataset.product);
    localStorage.setItem("keurigCart", JSON.stringify(cart));
    updateCartCount();
    changeRoute();
    showToast("Item removed from your cart.");
  }));
  const emptyCartButton = document.querySelector("#emptyCartButton");
  if (emptyCartButton) emptyCartButton.addEventListener("click", () => { localStorage.removeItem("keurigCart"); updateCartCount(); changeRoute(); showToast("Your cart is empty."); });
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("keurigCart") || "[]");
  document.querySelector("#cartCount").textContent = cart.length;
}

document.querySelector("#cartButton").addEventListener("click", () => { window.location.hash = "cart"; });
document.querySelector(".account-link").addEventListener("click", async (event) => {
  if (!currentUser) return;
  event.preventDefault();
  try {
    await signOut(auth);
    currentUser = null;
    updateAccountLink();
    showToast("You are logged out.");
  } catch (error) { showToast(getAuthErrorMessage(error)); }
});
document.querySelector("#menuButton").addEventListener("click", () => {
  const nav = document.querySelector("#mainNav");
  const isOpen = nav.classList.toggle("main-nav--open");
  document.querySelector("#menuButton").setAttribute("aria-expanded", String(isOpen));
});
window.addEventListener("hashchange", changeRoute);
if (auth) onAuthStateChanged(auth, (user) => { currentUser = user; updateAccountLink(); });
updateCartCount();
changeRoute();
