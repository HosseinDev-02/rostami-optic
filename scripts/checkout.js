import { renderCheckoutItems } from "./dom/renderCheckoutItems.js";
import { basketItems } from "./data/basket.js";
const checkoutItemsContainer = document.querySelector(".checkout-items__list");

window.addEventListener("load", () => {
    renderCheckoutItems(checkoutItemsContainer, basketItems);
});
