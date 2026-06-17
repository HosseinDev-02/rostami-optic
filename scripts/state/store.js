import { products } from "../data/products.js";

const state = {
    currentPage: 1,
    itemsPerPage: 3,

    products,

    filteredProducts: [...products],

    sort: null,

    filters: {
        priceRange: {
            min: 0,
            max: 10000000,
        },

        brands: [],
        types: [],
        frameMaterials: [],
        frameColors: [],
    },
};

export default state