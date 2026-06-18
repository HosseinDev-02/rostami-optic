import { menuItems } from "../data/menus.js";

const mobileMenuContainer = document.querySelector(".mobile-menu__list");
const menuContainer = document.querySelector(".menu");

export const addMenuItemsToDom = () => {
    mobileMenuContainer.innerHTML = "";
    menuContainer.innerHTML = "";
    menuItems.forEach((item) => {
        // Add Mobile Menu Items
        mobileMenuContainer.insertAdjacentHTML(
            "beforeend",
            `
            <li class="mobile-menu__item">
                                        <!-- link -->
                                        <a class="mobile-menu__link" href="${item.submenuItems.length !== 0 ? `#` : `/products.html?category=${item.shortName}`}">
                                            <span>${item.title}</span>
                                            ${
                                                item.submenuItems.length !== 0
                                                    ? `<svg>
                                                <use href="#chevron-down"></use>
                                            </svg>`
                                                    : ``
                                            }
                                        </a>
                                        <!-- submenu -->
                                        ${
                                            item.submenuItems.length !== 0
                                                ? `<div class="mobile-menu__submenu">
                                                    ${item.submenuItems
                                                        .map(
                                                            (submenuItem) =>
                                                                `  <a
                                                            class="mobile-menu__submenu--link"
                                                            href="/products.html?category=${item.shortName}&gender=${submenuItem.shortName}"
                                                        >
                                                            ${submenuItem.title}
                                                        </a>`,
                                                        )
                                                        .join("")}
                                                </div>`
                                                : ``
                                        }
                                    </li>    
        `,
        );
        // Add Desktop Menu Items
        menuContainer.insertAdjacentHTML(
            "beforeend",
            `
             <li class="menu-item">
                                <a class="menu-link" href="${item.link || `/products.html?category=${item.shortName}`}">
                                    <span class="menu-link__text">
                                        ${item.title}
                                    </span>
                                  ${
                                      item.submenuItems.length !== 0
                                          ? `
                                    <svg class="menu-link__icon">
                                        <use href="#chevron-down"></use>
                                    </svg>
                                  `
                                          : ``
                                  }
                                </a>
                                ${
                                    item.submenuItems.length !== 0
                                        ? `
                                        <div class="submenu">
                                    ${item.submenuItems
                                        .map(
                                            (submenuItem) => `
                                         <a class="submenu-link" href="/products.html?category=${item.shortName}&gender=${submenuItem.shortName}">
                                        ${submenuItem.title}
                                    </a>`,
                                        )
                                        .join("")}
                                        
                                </div>
                                    `
                                        : ``
                                }
                            </li>
        `,
        );
    });
};