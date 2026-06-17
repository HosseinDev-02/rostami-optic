import { filterLabels } from "../filters/filterLabels.js";

export const renderFilterTags = (container, filters) => {

    container.innerHTML = "";

    Object.entries(filters).forEach(
        ([filterKey, values]) => {

            if (
                filterKey === "priceRange"
            ) {
                return;
            }

            values.forEach((value) => {

                container.insertAdjacentHTML(
                    "beforeend",
                    `
                    <div data-value="${value}" data-filter="${filterKey}" class="products-filtering__tag">
                                    <span class="filtering-tag__icon">
                                        <svg>
                                            <use href="#cross"></use>
                                        </svg>
                                    </span>
                                    <span class="filtering-tag__text">${filterLabels[value] ?? value}</span>
                                </div>
                    `
                );

            });
        }
    );
};