export const sortProducts = (products, sortType) => {
    const sortedProducts = [...products];

    switch (sortType) {
        case "mostDiscounted-products":
            return sortedProducts.sort((a, b) => b.offer - a.offer);

        case "latest-products":
            return sortedProducts.reverse();

        case "cheapest-products":
            return sortedProducts.sort((a, b) => a.price - b.price);

        case "mostExpensive-products":
            return sortedProducts.sort((a, b) => b.price - a.price);

        default:
            return sortedProducts;
    }
};