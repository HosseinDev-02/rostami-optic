import { products } from "./data/products.js"
import { renderBasketPageItems } from "./dom/renderBasketItems.js";
import { basketItems } from "./data/basket.js";
import { addMostDiscountedProductsToDom } from "./dom/renderProducts.js"
const mostDiscountedProductsContainer = document.getElementById("discounted-products")
const basketItemList = document.querySelector(".basket-items__list")


const swiper3 = new Swiper(".discountedSwiper", {
    slidesPerView: 2,
    spaceBetween: 16,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: {
            slidesPerView: 2,
            spaceBetween: 16,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 16,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 16,
        },
        1280: {
            slidesPerView: 4,
            spaceBetween: 16,
        },
    },
});

window.addEventListener("DOMContentLoaded", () => {
    addMostDiscountedProductsToDom(mostDiscountedProductsContainer, products)
    renderBasketPageItems(basketItemList, basketItems)
})