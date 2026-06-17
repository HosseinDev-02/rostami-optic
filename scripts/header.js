import { menuItems } from "./data/menus.js";
import { products } from "./data/products.js";
import { renderSearchItems } from "./dom/renderSearchItems.js";
import { addMenuItemsToDom } from "./dom/renderMenuItems.js";
import { renderBasketItems } from "./dom/renderBasketItems.js";
const mobileMenuContainer = document.querySelector(".mobile-menu__list");
const searchInput = document.querySelector(".search-modal__input");
const searchResultsContainer = document.querySelector(".search-result");
import { basketItems } from "./data/basket.js";
import {
    isUserLoggedIn,
    loggedInUser,
    userLogoutHandler,
} from "./utils/auth.js";
const basketItemsContainer = document.querySelector(".basket-body");
const searchBtn = document.querySelector(".search-btn");
const mobileSearchBtn = document.querySelector(".mobile-search__input");
const searchModal = document.querySelector(".search-modal");
const searchModalCloseBtn = document.querySelector(".search-modal__btn");
const basketModalBtn = document.querySelector(".basket-btn");
const basketModalCloseBtn = document.querySelector(".basket-header__btn");
const basketModal = document.querySelector(".basket-modal");
const mobileMenuItems = document.querySelectorAll(".mobile-menu__item");
const mobileMenuBtn = document.querySelector(".mobile-menu__btn");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuCloseBtn = document.querySelector(".mobile-menu .close-btn");
const modal = document.querySelector(".modal");
const loginButtonText = document.querySelector(".login-btn__text");
const loginButtonIcon = document.querySelector(".login-btn__icon use");
const loginMobileButtonIcon = document.querySelector(
    ".login-btn--mobile .login-btn__icon use",
);
const loginBtn = document.querySelector(".login-btn");
const loginMobileBtn = document.querySelector(".login-btn--mobile");
let searchTimer;
let isUserRegistered;

const checkUserLoggedIn = () => {
    isUserRegistered = isUserLoggedIn();
    console.log(isUserRegistered);
    if (isUserRegistered) {
        loginButtonIcon.setAttribute("href", "#profile");
        loginBtn.classList.remove("primary-btn");
        loginBtn.classList.add("secondary-btn");
        loginButtonText.innerText = "پروفایل";
        loginMobileButtonIcon.setAttribute("href", "#profile");
        loginBtn.setAttribute("href", "#");
        loginMobileBtn.setAttribute("href", "#");
    } else {
        loginButtonIcon.setAttribute("href", "#login");
        loginBtn.classList.add("primary-btn");
        loginBtn.classList.remove("secondary-btn");
        loginButtonText.innerText = "ورود/ثبت نام";
        loginMobileButtonIcon.setAttribute("href", "#login");
        loginBtn.setAttribute("href", "/login.html");
        loginMobileBtn.setAttribute("href", "/login.html");
    }
};

const loginLogoutHandler = () => {
    isUserRegistered = isUserLoggedIn();
    if (isUserRegistered) {
        console.log("logout handler called !");
        userLogoutHandler();
        document.location.href = "/login.html";
    } else {
        location.href = "/login.html";
    }
};

function normalizeText(text) {
    return text
        .trim()
        .toLowerCase()
        .replaceAll("ي", "ی")
        .replaceAll("ك", "ک")
        .replaceAll("آ", "ا");
}

function searchProducts(searchValue) {
    let filteredProducts = [];
    if (!searchValue.trim()) {
        searchResultsContainer.innerHTML = "";
        filteredProducts = [];
    } else {
        const keywords = normalizeText(searchValue).split(" ").filter(Boolean);
        filteredProducts = products.filter((product) => {
            const title = normalizeText(product.title);

            return keywords.every((keyword) => title.includes(keyword));
        });
    }
    renderSearchItems(filteredProducts, searchResultsContainer);
}

searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        const value = e.target.value.trim();
        searchProducts(value);
    }, 500);
});

const closeAllPanel = () => {
    if (document.location.pathname === "/products.html") {
        const targetElem = document.querySelector(".filtering");
        targetElem.classList.remove("filtering--open");
    }
    searchModal.classList.remove("search-modal--show");
    basketModal.classList.remove("basket-modal--show");
    mobileMenu.classList.remove("mobile-menu--show");
    modal.classList.toggle("modal--show");
};

const searchModalHandler = () => {
    searchModal.classList.toggle("search-modal--show");
    modalHandler();
};

const basketModalHandler = (e) => {
    if (e) {
        e.preventDefault();
    }
    basketModal.classList.toggle("basket-modal--show");
    modalHandler();
};

const mobileMenuHandler = () => {
    mobileMenu.classList.toggle("mobile-menu--show");
    modalHandler();
};

const modalHandler = () => {
    modal.classList.toggle("modal--show");
};

mobileMenuContainer.addEventListener("click", (e) => {
    // Select Menu Item By Container
    const menuItem = e.target.closest(".mobile-menu__item");
    // Add Open Class To Menu Item
    menuItem.classList.toggle("mobile-menu__item--open");
});

basketModalBtn.addEventListener("click", (e) => basketModalHandler(e));

window.addEventListener("DOMContentLoaded", () => {
    checkUserLoggedIn();

    addMenuItemsToDom();
    renderBasketItems(basketItemsContainer, basketItems);

    // Modal Handlers
    searchBtn.addEventListener("click", () => searchModalHandler());
    mobileSearchBtn.addEventListener("click", () => searchModalHandler());
    searchModalCloseBtn.addEventListener("click", () => searchModalHandler());
    basketModalCloseBtn.addEventListener("click", () => basketModalHandler());
    mobileMenuBtn.addEventListener("click", () => mobileMenuHandler());
    mobileMenuCloseBtn.addEventListener("click", () => mobileMenuHandler());
    modal.addEventListener("click", () => closeAllPanel());
    loginBtn.addEventListener("click", loginLogoutHandler);
    loginMobileBtn.addEventListener("click", loginLogoutHandler);
});
