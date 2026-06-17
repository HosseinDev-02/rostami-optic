import { products } from "./data/products.js";
import {
    addProductsToDom,
    renderCurrentPageProducts,
} from "./dom/renderProducts.js";
import { initPriceSlider, sliderHandler } from "./slider/priceSlider.js";
import { toggleFilter } from "./utils/toggleFilter.js";
import state from "./state/store.js";
import { categories } from "./data/categories.js";
import { getPaginatedItems } from "./utils/pagination.js";
import { renderPaginationBtns } from "./dom/renderPagination.js";
import { filterProducts } from "./filters/filterProducts.js";
import { sortProducts } from "./filters/sortProducts.js";
import { renderFilterTags } from "./dom/renderFilterTags.js";
const minValueElem = document.getElementById("min-value");
const maxValueElem = document.getElementById("max-value");
const sliderMinInput = document.querySelector(".min-price__input");
const sliderMaxInput = document.querySelector(".max-price__input");
const progress = document.querySelector(".slider-progress");
const filteringDropdownBtns = document.querySelectorAll(".filtering-item__btn");
const sortingWrapperBtn = document.querySelector(".product-sort__btn");
const mobileFilteringBtn = document.querySelector(".mobile-filtering__btn");
const mobileFilteringCloseBtn = document.querySelector(
    ".filtering-header__btn",
);
const productsContainer = document.querySelector(".product-list");
const paginationContainer = document.querySelector(".pagination-list");
const productSortContainer = document.querySelector(".product-sort__list");
const brandProductsFilteringContainer = document.getElementById(
    "products-filtering-brand",
);
const typeProductsFilteringContainer = document.getElementById(
    "products-filtering-type",
);
const filteringContainer = document.querySelector(".filtering-body");
const filterTagsContainer = document.querySelector(".products-filtering__tags");
const categoryTitleElem = document.querySelector(
    ".products-category__title span",
);

const getUrlParam = () => {
    const urlParams = new URLSearchParams(document.location.search);
    return urlParams;
};

const addCategoryTitleToDom = (categoryParam, genderParam) => {
    const genderTitle = {
        male: "مردانه",
        female: "زنانه",
        childish: "بچگانه",
    };
    const categoryTitle = categories.forEach((category) => {
        if (category.shortName === categoryParam) {
            categoryTitleElem.innerHTML = `${category.title} ${genderParam ? `${genderTitle[genderParam]}` : ``}`;
        }
    });
};

// Update Products
const updateProducts = () => {
    const urlParam = getUrlParam();
    const categoryParam = urlParam.get("category");
    const genderParam = urlParam.get("gender");
    let result;
    if (categoryParam || genderParam) {
        addCategoryTitleToDom(categoryParam, genderParam);
        const categoryProducts = state.products.filter((product) => {
            const genderMatch = !genderParam || product.gender === genderParam;
            const categoryMatch = !categoryParam || product.category.shortName === categoryParam;

            return genderMatch && categoryMatch;
        });
        console.log(categoryProducts);
        result = filterProducts(categoryProducts, state.filters);
    } else {
        result = filterProducts(state.products, state.filters);
        // result = sortProducts(result, state.sort);
    }
    result = sortProducts(result, state.sort);

    state.filteredProducts = result;

    renderCurrentPageProducts(state.filteredProducts, productsContainer);

    renderPaginationBtns(
        paginationContainer,
        state.filteredProducts,
        state.currentPage,
        state.itemsPerPage,
    );

    renderFilterTags(filterTagsContainer, state.filters);
};

// Init Events
const sortingWrapperHandler = () => {
    const targetElem = document.querySelector(".product-sort__list");
    targetElem.classList.toggle("product-sort__list--show");
};

const filteringListHandler = (event) => {
    const listElem = event.currentTarget.nextElementSibling;
    listElem.classList.toggle("filtering-item__list--open");
};
const mobileFilteringHandler = () => {
    const targetElem = document.querySelector(".filtering");
    const modal = document.querySelector(".modal");
    targetElem.classList.toggle("filtering--open");
    modal.classList.toggle("modal--show");
};
const paginationHandler = (e) => {
    const paginationBtn = e.target.closest(".pagination-list__link");
    if (!paginationBtn) return;
    paginationBtn.classList.add("pagination-list__link--active");
    e.preventDefault();
    state.currentPage = Number(paginationBtn.dataset.page);
    updateProducts();
};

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
    productSortContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".product-sort__item");
        if (!btn) return;
        e.preventDefault();
        state.sort = btn.id;
        state.currentPage = 1;
        sortingWrapperHandler();
        updateProducts();
    });

    filteringContainer.addEventListener("click", (e) => {
        const filterItem = e.target.closest(".filtering-item__link");

        if (!filterItem) return;

        e.preventDefault();

        const filterKey = filterItem.dataset.filter;

        toggleFilter(state.filters[filterKey], filterItem.id);

        state.currentPage = 1;

        updateProducts();
    });

    filterTagsContainer.addEventListener("click", (e) => {
        const tag = e.target.closest(".products-filtering__tag");

        if (!tag) return;

        const filterKey = tag.dataset.filter;

        const value = tag.dataset.value;

        state.filters[filterKey] = state.filters[filterKey].filter(
            (item) => item !== value,
        );

        state.currentPage = 1;

        updateProducts();
    });

    filteringDropdownBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => filteringListHandler(e));
    });
    sortingWrapperBtn.addEventListener("click", () => sortingWrapperHandler());

    mobileFilteringBtn.addEventListener("click", () =>
        mobileFilteringHandler(),
    );

    mobileFilteringCloseBtn.addEventListener("click", () =>
        mobileFilteringHandler(),
    );

    initPriceSlider({
        sliderMinInput,
        sliderMaxInput,
        progress,
        minValueElem,
        maxValueElem,
        updateProducts,
    });

    paginationContainer.addEventListener("click", paginationHandler);

    updateProducts();
});
