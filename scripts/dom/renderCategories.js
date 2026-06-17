export const addCategoriesToDom = (categories, container) => {
    container.innerHTML = "";
    categories.forEach((category) => {
        container.insertAdjacentHTML(
            "beforeend",
            `
                 <a href="/products.html?category=${category.shortName}" class="category-item">
                            <div class="category-item__image-wrapper">
                                <img
                                    src="${category.image}"
                                    alt="${category.shortName}"
                                    class="category-item__img"
                                />
                            </div>

                            <span class="category-item__caption">${category.title}</span>
                        </a>
            `,
        );
    });
};