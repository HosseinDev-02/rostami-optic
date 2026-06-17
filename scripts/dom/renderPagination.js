
// Render Pagination Buttons
export const renderPaginationBtns = (container, items, currentPage, itemsPerPage) => {
    const pages = Math.ceil(items.length / itemsPerPage);

    container.innerHTML = "";

    for (let i = 1; i <= pages; i++) {
        container.insertAdjacentHTML(
            "beforeend",
            `
            <li class="pagination-list__item">
                <a
                    href="#"
                    data-page="${i}"
                    class="pagination-list__link ${
                        currentPage === i ? "pagination-list__link--active" : ""
                    }"
                >
                    ${i}
                </a>
            </li>
            `,
        );
    }
};