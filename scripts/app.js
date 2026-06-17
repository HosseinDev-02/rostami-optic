import { products } from "./data/products.js";
import { categories } from "./data/categories.js";
import {
    addLatestProductsToDom,
    addMostDiscountedProductsToDom,
} from "./dom/renderProducts.js";
import { addCategoriesToDom } from "./dom/renderCategories.js";
import { isUserLoggedIn } from "./utils/auth.js";
const categoriesContainer = document.querySelector(".categories-wrapper");
const latestProductsContainer = document.querySelector(
    ".latest-products__content",
);
const discountedProductsContainer = document.getElementById(
    "discounted-products",
);

const swiper2 = new Swiper(".mySwiper2", {
    spaceBetween: 20,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
});
// Popular Products Slider
const swiper3 = new Swiper(".mySwiper3", {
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
    addCategoriesToDom(categories, categoriesContainer);
    addLatestProductsToDom(latestProductsContainer, products);
    addMostDiscountedProductsToDom(discountedProductsContainer, products);
    const userLoggedInStatus = isUserLoggedIn();
    console.log(userLoggedInStatus);
});
