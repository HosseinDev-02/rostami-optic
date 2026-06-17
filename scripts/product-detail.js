import { products } from "./data/products.js";
import { addMostDiscountedProductsToDom } from "./dom/renderProducts.js";
const productInfoListItems = document.querySelectorAll(".main-menu__link");
const productInfoContent = document.querySelector(
    ".product-information__content",
);
const productInfoContentItems = document.querySelectorAll(".information");
const mostDiscountedProductsContainer = document.getElementById(
    "discounted-products",
);
let mainProduct;

const getMainProduct = () => {
    let params = new URLSearchParams(document.location.search);
    let mainProductId = params.get("productId");
    mainProduct = products.find((product) => product.id == mainProductId);
    console.log("Main Product :", mainProduct);
};

const addProductInfoToDom = () => {
    // Declare Elements
    const mainSwiperContainer = document.querySelector(
        ".mainSwiper .swiper-wrapper",
    );
    const thumbsSwiperContainer = document.querySelector(
        ".thumbsSwiper .swiper-wrapper",
    );
    const productTitle = document.querySelector(".product__description");
    const productColorsContainer = document.querySelector(".product-colors");
    const productRateIconsContainer = document.querySelector(
        ".product-rate__icons",
    );
    const productRateValueElem = document.querySelector(".product-rate__value");
    const productPriceValueElem = document.querySelector(
        ".product-price__value",
    );
    const productDiscountValueElem = document.querySelector(
        ".product-discount__value",
    );
    const productCommentsContainer = document.querySelector(
        ".comments-list__wrapper",
    );

    // Add Images To Slider
    mainSwiperContainer.innerHTML = "";
    thumbsSwiperContainer.innerHTML = "";
    mainProduct.images.forEach((image) => {
        mainSwiperContainer.insertAdjacentHTML(
            "beforeend",
            `
        <div class="swiper-slide">
                                        <img
                                            src="${image.src}"
                                        />
                                    </div>
        `,
        );
        thumbsSwiperContainer.insertAdjacentHTML(
            "beforeend",
            `
          <div class="swiper-slide">
                                        <img
                                            src="${image.src}"
                                        />
                                    </div>
        `,
        );
    });
    // Add Product Title
    productTitle.innerHTML = mainProduct.title;
    // Add Product Colors
    mainProduct.colors.forEach((color) => {
        productColorsContainer.insertAdjacentHTML(
            "beforeend",
            `
               <span style="background-color:${color.color};" class="product__color"></span> 
        `,
        );
    });
    // Add Product Rate
    const productRate = Math.round(mainProduct.rate);
    Array.from({ length: 5 }).forEach((_, index) => {
        const className =
            index < productRate
                ? "product-rate__icon product-rate__icon--fill"
                : "product-rate__icon";

        productRateIconsContainer.insertAdjacentHTML(
            "beforeend",
            `   <svg class="${className}">
                    <use href="#star"></use>
                </svg>`,
        );
    });
    // Add Product Price
    productRateValueElem.innerHTML = `${mainProduct.rate}/5`;
    if (mainProduct.offer !== 0) {
        productPriceValueElem.innerHTML = `${(mainProduct.price - mainProduct.price * (mainProduct.offer / 100)).toLocaleString()} تومان`;
        productDiscountValueElem.innerHTML = `${mainProduct.price.toLocaleString()} تومان`;
    } else {
        productPriceValueElem.innerHTML = `${mainProduct.price.toLocaleString()} تومان`;
        productDiscountValueElem.style.display = "none";
    }
    // Add Product Comments
    mainProduct.comments.forEach((comment) => {
        productCommentsContainer.insertAdjacentHTML(
            "beforeend",
            `
        <div class="comment">
                                <div class="comment__content">
                                    <div class="comment-header">
                                        <div class="comment-header--top">
                                            <div class="comment-username">
                                                <span
                                                    class="comment-username__title"
                                                    >${comment.username}</span
                                                >
                                                <span
                                                    class="comment-username__role"
                                                    >( ${comment.role} )</span
                                                >
                                            </div>
                                            <span class="comment__date"
                                                >${comment.date}</span
                                            >
                                        </div>
                                        <div class="comment-rate">
                                        ${Array.from(
                                            { length: 5 },
                                            (_, index) => `
                <svg class="comment-rate__icon ${index < Math.round(comment.rate) ? "comment-rate__icon--fill" : ""}">
                    <use href="#star"></use>
                </svg>
            `,
                                        ).join("")}
                                        </div>
                                    </div>
                                    <div class="comment-body">
                                        <p class="comment__text">
                                           ${comment.description}
                                        </p>
                                    </div>
                                    <div class="comment-footer">
                                        <button
                                            type="button"
                                            class="comment-like__btn"
                                        >
                                            <svg class="comment-like__icon">
                                                <use href="#like"></use>
                                            </svg>
                                            <span class="comment-like__value"
                                                >${comment.dislikes}</span
                                            >
                                        </button>
                                        <button
                                            type="button"
                                            class="comment-dislike__btn"
                                        >
                                            <svg class="comment-dislike__icon">
                                                <use href="#dislike"></use>
                                            </svg>
                                            <span class="comment-dislike__value"
                                                >${comment.likes}</span
                                            >
                                        </button>
                                    </div>
                                </div>
                                ${
                                    comment.answer
                                        ? `
                                    <div class="comment-answer__wrapper">
                                    <div class="comment__answer">
                                        <div class="comment-header">
                                            <div class="comment-header--top">
                                                <div class="comment-username">
                                                    <span
                                                        class="comment-username__title"
                                                        >${comment.answer.username}</span
                                                    >
                                                    <span
                                                        class="comment-username__role"
                                                        >( ${comment.answer.role} )</span
                                                    >
                                                </div>
                                                <span class="comment__date"
                                                    >${comment.answer.date}</span
                                                >
                                            </div>
                                        </div>
                                        <div class="comment-body">
                                            <p class="comment__text">
                                               ${comment.answer.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                `
                                        : ``
                                }
                            </div>    
        `,
        );
    });
};

const thumbsSwiper = new Swiper(".thumbsSwiper", {
    spaceBetween: 10,
    slidesPerView: 3,
    freeMode: true,
      watchSlidesProgress: true,
  slideToClickedSlide: true,
});
const mainSwiper = new Swiper(".mainSwiper", {
    spaceBetween: 10,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
     autoHeight: true,
    thumbs: {
        swiper: thumbsSwiper,
    },
});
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

// Product Detail Menu Handler
productInfoListItems.forEach((item) => {
    item.addEventListener("click", (e) => {
        e.preventDefault();
        productInfoListItems.forEach((item) => {
            item.classList.remove("main-menu__link--active");
        });

        productInfoContentItems.forEach((content) => {
            content.classList.remove("information--active");
        });

        item.classList.add("main-menu__link--active");
        const targetContent = document.querySelector(
            `[data-key-id="${item.id}"]`,
        );
        targetContent.classList.add("information--active");
    });
});

window.addEventListener("DOMContentLoaded", () => {
    getMainProduct();
    addProductInfoToDom();
    addMostDiscountedProductsToDom(mostDiscountedProductsContainer, products);
});
