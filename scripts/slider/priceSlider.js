import { debounce } from "../utils/debounce.js";
import state from "../state/store.js";
const rangeInputs = document.querySelectorAll(".slider__input");

export const initPriceSlider = ({
    sliderMinInput,
    sliderMaxInput,
    progress,
    minValueElem,
    maxValueElem,
    updateProducts,
}) => {
    const sliderGap = 500_000;
    const sliderMax = 100_000_000;

    const updateSliderUI = (minValue, maxValue) => {
        progress.style.right = `${(minValue / sliderMax) * 100}%`;

        progress.style.left = `${((sliderMax - maxValue) / sliderMax) * 100}%`;

        minValueElem.textContent = `${minValue.toLocaleString()} تومان`;

        maxValueElem.textContent = `${maxValue.toLocaleString()} تومان`;
    };

    const debouncedUpdate = debounce(() => {
        state.currentPage = 1;

        updateProducts();
    }, 250);

    const sliderHandler = (e) => {
        let minValue = Number(sliderMinInput.value);

        let maxValue = Number(sliderMaxInput.value);

        if (maxValue - minValue < sliderGap) {
            if (e.target.classList.contains("min-price__input")) {
                minValue = maxValue - sliderGap;

                sliderMinInput.value = minValue;
            } else {
                maxValue = minValue + sliderGap;

                sliderMaxInput.value = maxValue;
            }
        }

        updateSliderUI(minValue, maxValue);

        state.filters.priceRange.min = minValue;

        state.filters.priceRange.max = maxValue;

        debouncedUpdate();
    };

    sliderMinInput.addEventListener("input", sliderHandler);

    sliderMaxInput.addEventListener("input", sliderHandler);

    updateSliderUI(Number(sliderMinInput.value), Number(sliderMaxInput.value));
};
const getSliderValues = () => ({
    min: Number(sliderMinInput.value),
    max: Number(sliderMaxInput.value),
});

const validateSliderGap = (target, minValue, maxValue) => {
    if (maxValue - minValue >= sliderGap) {
        return {
            minValue,
            maxValue,
        };
    }

    if (target.classList.contains("min-price__input")) {
        minValue = maxValue - sliderGap;

        sliderMinInput.value = minValue;
    } else {
        maxValue = minValue + sliderGap;

        sliderMaxInput.value = maxValue;
    }

    return {
        minValue,
        maxValue,
    };
};

const updatePriceFilter = (minValue, maxValue) => {
    state.filters.priceRange.min = minValue;

    state.filters.priceRange.max = maxValue;
};

const debouncedProductsUpdate = debounce(() => {
    state.currentPage = 1;

    updateProducts();
}, 250);

export const sliderHandler = (e) => {
    let { min: minValue, max: maxValue } = getSliderValues();

    ({ minValue, maxValue } = validateSliderGap(e.target, minValue, maxValue));

    updateSliderUI(minValue, maxValue);

    updatePriceFilter(minValue, maxValue);

    debouncedProductsUpdate();
};
