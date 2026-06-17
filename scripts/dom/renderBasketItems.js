export const renderBasketItems = (container, items) => {
    container.innerHTML = "";
    items.forEach((item) => {
        container.insertAdjacentHTML(
            "beforeend",
            `
            <div class="basket-item">
                                            <!-- item top -->
                                            <div class="basket-item--top">
                                                <!-- image -->
                                                <img
                                                    class="basket-item__image"
                                                    src="${item.image}"
                                                    alt="basket item"
                                                />
                                                <a
                                                    href="/product-detail.html?productId=${item.id}"
                                                    class="basket-item__caption line-clamp-2"
                                                >
                                                   ${item.title}
                                                </a>
                                                <span
                                                    class="basket-item__close-btn"
                                                >
                                                    <svg>
                                                        <use
                                                            href="#cross"
                                                        ></use>
                                                    </svg>
                                                </span>
                                            </div>
                                            <!-- item desc -->
                                            <div class="basket-item--bottom">
                                                <div class="item-count">
                                                    <!-- increase -->
                                                    <span
                                                        class="item-count__plus"
                                                    >
                                                        +
                                                    </span>
                                                    <!-- count -->
                                                    <span
                                                        class="item-count__value"
                                                    >
                                                        2
                                                    </span>
                                                    <!-- decrease -->
                                                    <span
                                                        class="item-count__minus"
                                                    >
                                                        -
                                                    </span>
                                                </div>
                                                <div
                                                    class="item-price__wrapper"
                                                >
                                                    <div class="item-price">
                                                        <span
                                                            class="item-price__text"
                                                        >
                                                            ${(item.price - item.price * (item.offer / 100)).toLocaleString()}
                                                        </span>
                                                        <span
                                                            class="item-price__symbol"
                                                        >
                                                            تومان
                                                        </span>
                                                    </div>
                                                    ${
                                                        item.offer !== 0
                                                            ? `
                                                    <div class="item-discount">
                                                        <span
                                                            class="item-price__text"
                                                        >
                                                            ${item.price.toLocaleString()}
                                                        </span>
                                                        <span
                                                            class="item-price__symbol"
                                                        >
                                                            تومان
                                                        </span>
                                                    </div>
                                                    `
                                                            : ``
                                                    }
                                                </div>
                                            </div>
                                        </div>      
        `,
        );
    });
};

export const renderBasketPageItems = (container, items) => {
    container.innerHTML = "";
    items.forEach(item => {
        container.insertAdjacentHTML('beforeend', `
            <div class="item">
                            <div class="item-content">
                                <!-- item image -->
                                <div class="item-image__wrapper">
                                    <img
                                        src="${item.image}"
                                        alt="${item.title}"
                                        class="item__image"
                                    />
                                </div>
                                <div class="item-content--left">
                                    <!-- item description -->
                                    <p class="item__description line-clamp-2">
                                        <a href="#">
                                           ${item.title}
                                        </a>
                                    </p>
                                    <div class="item-content--bottom">
                                        <!-- delete item btn -->
                                        <span class="item-delete__btn">
                                            <svg>
                                                <use href="#trash"></use>
                                            </svg>
                                        </span>
                                        <!-- item counts -->
                                        <div class="item-count__wrapper">
                                            <button
                                                type="button"
                                                class="item-plus__btn"
                                            >
                                                <svg class="plus-icon">
                                                    <use href="#plus"></use>
                                                </svg>
                                            </button>
                                            <span>2</span>
                                            <button
                                                type="button"
                                                class="item-minus__btn"
                                            >
                                                <svg class="minus-icon">
                                                    <use href="#minus"></use>
                                                </svg>
                                            </button>
                                        </div>
                                        <!-- item price -->
                                        <div class="item-price__wrapper">
                                            <div class="discounted-price">
                                                <span
                                                    class="item-discounted__value"
                                                    > ${(item.price - item.price * (item.offer / 100)).toLocaleString()}</span
                                                >
                                                <span
                                                    class="item-discounted__label"
                                                    >تومان</span
                                                >
                                            </div>
                                           ${item.offer !== 0 ? `
                                             <div class="item-price">
                                                <span class="item-price__value"
                                                    >${item.price.toLocaleString()}</span
                                                >
                                                <span class="item-price__label"
                                                    >تومان</span
                                                >
                                            </div>
                                           ` : ``}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>    
        `)
    })
}
