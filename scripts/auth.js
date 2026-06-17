import { isUserLoggedIn, loggedInUser } from "./utils/auth.js";

const inputs = document.querySelectorAll(".auth-code__input");
const modal = document.querySelector(".verification-code__modal");
const verificationCodeElem = document.querySelector(
    ".verification-code__value",
);
const verificationCodeErrorElem = document.querySelector('.auth-code--error')
const progressBar = document.querySelector(".progress-fill");
const authBtn = document.querySelector('.auth-btn')

inputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/\D/g, "");

        if (e.target.value && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });

    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

const getVerificationCode = () => {
    const params = new URLSearchParams(document.location.search);
    return params.get("authCode");
};

const authHandler = () => {
    const verificationCode = getVerificationCode();
    const otpCode = [...inputs]
    .map(input => input.value)
    .join("");
    if(verificationCode === otpCode) {
        loggedInUser();
        location.href = '/index.html';
    }else {
        verificationCodeErrorElem.style.display = 'inline-block';
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const verificationCode = getVerificationCode();
    const isUserRegistered = isUserLoggedIn();
    if(isUserRegistered) {
        document.location.href = "/index.html";
    }
    verificationCodeElem.innerText = verificationCode;
    setTimeout(() => {
        console.log("timeout");
        modal.classList.add('verification-code__modal--hidden')
    }, 10000);

    authBtn.addEventListener("click", () => authHandler())
});
