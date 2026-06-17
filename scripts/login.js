import { isUserLoggedIn } from "./utils/auth.js";

const permissionCheckbox = document.querySelector('.permissions__input')
const loginBtn = document.querySelector('.login-submit__btn')
const phoneNumberInput = document.querySelector('.login__input');

const updateButtonStatus = () => {
    const phoneNumberHasValue = phoneNumberInput.value.trim() !== "";
    const isChecked = permissionCheckbox.checked;
    loginBtn.disabled = !(phoneNumberHasValue && isChecked);
}
const generateAuthCode = () => {
    const authCode = Math.floor(10000 + Math.random() * 90000); 
    return authCode;
}

loginBtn.addEventListener('click', () => {
    const authCode = generateAuthCode();
    location.href = `/auth.html?authCode=${authCode}`;
})




window.addEventListener('load', () => {
    const isUserRegistered = isUserLoggedIn();
    if(isUserRegistered) {
        document.location.href = "/index.html";
    }
    permissionCheckbox.addEventListener('change', updateButtonStatus)
    phoneNumberInput.addEventListener("input", updateButtonStatus)
})