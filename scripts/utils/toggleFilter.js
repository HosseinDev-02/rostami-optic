export const toggleFilter = (filterArray, value) => {
    const index = filterArray.indexOf(value);

    if (index === -1) {
        filterArray.push(value);
    } else {
        filterArray.splice(index, 1);
    }
};