export const filterProducts = (products, filters) => {
    return products.filter((product) => {
        const priceMatch =
            product.price >= filters.priceRange.min &&
            product.price <= filters.priceRange.max;
        const brandMatch =
            filters.brands.length === 0 ||
            filters.brands.includes(product.model.shortName);

        const typeMatch =
            filters.types.length === 0 ||
            filters.types.includes(product.category.shortName);

        const frameColorMatch =
            filters.frameColors.length === 0 ||
            filters.frameColors.includes(product.frame.color);

        const frameTypeMatch =
            filters.frameMaterials.length === 0 ||
            filters.frameMaterials.includes(product.frame.type);

        return (
            priceMatch &&
            brandMatch &&
            typeMatch &&
            frameColorMatch &&
            frameTypeMatch
        );
    });
};