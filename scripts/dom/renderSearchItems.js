const searchEmptyResultElem = document.querySelector(".search-result__error");

export const renderSearchItems = (items, container) => {
    container.innerHTML = "";
    if (items.length) {
        searchEmptyResultElem.style.display = "none";
        items.forEach((item) => {
            container.insertAdjacentHTML(
                "beforeend",
                `
        <a class="search-item" href="/product-detail.html?productId=${item.id}">
                                                <!-- Item Image -->
                                                <div class="search-image">
                                                    <img
                                                        src="${item.image}"
                                                        alt="Search Item"
                                                    />
                                                </div>
                                                <div class="search-item__body">
                                                    <!-- Item Description -->
                                                    <!-- Item Price -->
                                                    <p
                                                        class="search-item__desc line-clamp-2"
                                                    >
                                                       ${item.title}
                                                    </p>
                                                    <div
                                                        class="search-item__price"
                                                    >
                                                        <span
                                                            class="search-item__price--value"
                                                        >
                                                            ${item.price}
                                                        </span>
                                                        <span
                                                            class="search-item__price--label"
                                                        >
                                                            تومان
                                                        </span>
                                                    </div>
                                                </div>
                                            </a>    
        `,
            );
        });
    } else {
        searchEmptyResultElem.style.display = "inline-block";
    }
};