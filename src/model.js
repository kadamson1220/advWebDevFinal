import products from "./products.json";
import home from "./pages/home.js";
import cart from "./pages/cart.js";
import account from "./pages/account.js";

const pages = { home, cart, login: account, create: account };

export function getPageID() {
  const pageID = window.location.hash.slice(1);
  return pages[pageID] ? pageID : "home";
}

export function loadPage(pageID) {
  if (pageID === "cart") return cart(products);
  if (pageID === "login" || pageID === "create") return account(pageID);
  return home(products);
}
