import state from "../state/store.js";
import { getPaginatedItems } from "../utils/pagination.js";

export const addProductsToDom = (container, products) => {
    container.innerHTML = "";
    products.forEach((product) =>
        product.offer !== 0
            ? container.insertAdjacentHTML(
                  "beforeend",
                  `
                <div class="product-card">
                                <!-- image -->
                                <a href="/product-detail.html?productId=${product.id}" class="product-image">
                                    <img
                                        src="${product.image}"
                                        alt=${product.title}
                                    />
                                </a>
                                <!-- body -->
                                <div class="product-body">
                                    <a
                                        href="/product-detail.html?productId=${product.id}" 
                                        class="product__desc line-clamp-2"
                                    >
                                       ${product.title}
                                    </a>
                                    <div class="product-price__wrapper">
                                        <!-- product price -->
                                        <div class="product-price">
                                            <span class="product-price__text">
                                                ${(product.price - product.price * (product.offer / 100)).toLocaleString()}
                                            </span>
                                            <span class="product-price__label">
                                                تومان
                                            </span>
                                        </div>
                                        <div class="product-discount">
                                            <span
                                                class="product-discount__text"
                                            >
                                                ${product.price.toLocaleString()}
                                            </span>
                                            <span
                                                class="product-discount__label"
                                            >
                                                تومان
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <!-- btn -->
                                <a class="primary-btn product-btn" href="/product-detail.html?productId=${product.id}" >
                                    مشاهده محصول
                                </a>
                                <!-- Product Discount Badge -->
                                <div class="corner-sale">
                                    <span>${product.offer}%</span>
                                </div>
                            </div>
        `,
              )
            : container.insertAdjacentHTML(
                  "beforeend",
                  `
            <div class="product-card">
                                <!-- image -->
                                <a href="/product-detail.html?productId=${product.id}"  class="product-image">
                                    <img
                                        src="${product.image}"
                                        alt="${product.title}"
                                    />
                                </a>
                                <!-- body -->
                                <div class="product-body">
                                    <a
                                        href="/product-detail.html?productId=${product.id}" 
                                        class="product__desc line-clamp-2"
                                    >
                                       ${product.title}
                                    </a>
                                    <div class="product-price__wrapper">
                                        <!-- product price -->
                                        <div class="product-price">
                                            <span class="product-price__text">
                                                ${product.price.toLocaleString()}
                                            </span>
                                            <span class="product-price__label">
                                                تومان
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <!-- btn -->
                                <a class="primary-btn product-btn" href="/product-detail.html?productId=${product.id}" >
                                    مشاهده محصول
                                </a>
                            </div>
        `,
              ),
    );
};

export const addMostDiscountedProductsToDom = (container, products) => {
    container.innerHTML = "";
    products.forEach((product) => {
        if (product.offer !== 0) {
            container.insertAdjacentHTML(
                "beforeend",
                `
            <div class="swiper-slide">
                                    <!-- Product Card -->

                                    <div class="product-card">
                                        <!-- image -->
                                        <a href="/product-detail.html?productId=${product.id}" class="product-image">
                                            <img
                                                src="${product.image}"
                                                alt="Product Image"
                                            />
                                        </a>
                                        <!-- body -->
                                        <div class="product-body">
                                            <a
                                                href="/product-detail.html?productId=${product.id}"
                                                class="product__desc line-clamp-2"
                                            >
                                               ${product.title}
                                            </a>
                                            <div class="product-price__wrapper">
                                                <!-- product price -->
                                                <div class="product-price">
                                                    <span
                                                        class="product-price__text"
                                                    >
                                                         ${(product.price - product.price * (product.offer / 100)).toLocaleString()}
                                                    </span>
                                                    <span
                                                        class="product-price__label"
                                                    >
                                                        تومان
                                                    </span>
                                                </div>
                                                <div class="product-discount">
                                                    <span
                                                        class="product-discount__text"
                                                    >
                                                        ${product.price.toLocaleString()}
                                                    </span>
                                                    <span
                                                        class="product-discount__label"
                                                    >
                                                        تومان
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <!-- btn -->
                                        <a
                                            class="primary-btn product-btn"
                                            href="/product-detail.html?productId=${product.id}"
                                        >
                                            مشاهده محصول
                                        </a>
                                        <div class="corner-sale">
                                            <span>${product.offer}%</span>
                                        </div>
                                    </div>
                                </div>    
        `,
            );
        }
    });
};

// Render Current Page Products
export const renderCurrentPageProducts = (products, productsContainer) => {
    const paginatedProducts = getPaginatedItems(
        products,
        state.currentPage,
        state.itemsPerPage,
    );
    addProductsToDom(productsContainer, paginatedProducts);
};

export const addLatestProductsToDom = (container, products) => {
    container.innerHTML = "";
    products.slice(0, 8).forEach((product) => {
        product.offer !== 0
            ? container.insertAdjacentHTML(
                  "beforeend",
                  `
                <div class="product-card">
                                <!-- image -->
                                <a href="/product-detail.html?productId=${product.id}" class="product-image">
                                    <img
                                        src="${product.image}"
                                        alt=${product.title}
                                    />
                                </a>
                                <!-- body -->
                                <div class="product-body">
                                    <a
                                        href="/product-detail.html?productId=${product.id}" 
                                        class="product__desc line-clamp-2"
                                    >
                                       ${product.title}
                                    </a>
                                    <div class="product-price__wrapper">
                                        <!-- product price -->
                                        <div class="product-price">
                                            <span class="product-price__text">
                                                ${(product.price - product.price * (product.offer / 100)).toLocaleString()}
                                            </span>
                                            <span class="product-price__label">
                                                تومان
                                            </span>
                                        </div>
                                        <div class="product-discount">
                                            <span
                                                class="product-discount__text"
                                            >
                                                ${(product.price).toLocaleString()}
                                            </span>
                                            <span
                                                class="product-discount__label"
                                            >
                                                تومان
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <!-- btn -->
                                <a class="primary-btn product-btn" href="/product-detail.html?productId=${product.id}" >
                                    مشاهده محصول
                                </a>
                                <!-- Product Discount Badge -->
                                <div class="corner-sale">
                                    <span>${product.offer}%</span>
                                </div>
                            </div>
        `,
              )
            : container.insertAdjacentHTML(
                  "beforeend",
                  `
            <div class="product-card">
                                <!-- image -->
                                <a href="/product-detail.html?productId=${product.id}"  class="product-image">
                                    <img
                                        src="${product.image}"
                                        alt="${product.title}"
                                    />
                                </a>
                                <!-- body -->
                                <div class="product-body">
                                    <a
                                        href="/product-detail.html?productId=${product.id}" 
                                        class="product__desc line-clamp-2"
                                    >
                                       ${product.title}
                                    </a>
                                    <div class="product-price__wrapper">
                                        <!-- product price -->
                                        <div class="product-price">
                                            <span class="product-price__text">
                                                ${(product.price).toLocaleString()}
                                            </span>
                                            <span class="product-price__label">
                                                تومان
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <!-- btn -->
                                <a class="primary-btn product-btn" href="/product-detail.html?productId=${product.id}" >
                                    مشاهده محصول
                                </a>
                            </div>
        `,
              );
    });
};