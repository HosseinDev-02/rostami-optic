const questions = document.querySelectorAll(".question");
const firstQuestionContent = document.querySelector(".question-content");
const firstQuestionBtn = document.querySelector(".question-btn");

questions.forEach((question, index) => {
    const btn = question.querySelector(".question-btn");
    const content = question.querySelector(".question-content");
    btn.addEventListener("click", () => {
        content.classList.toggle("question-content--open");
        btn.classList.toggle("question-btn--active");

        if (content.classList.contains("question-content--open")) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = "0px";
        }
    });
});

window.addEventListener("DOMContentLoaded", () => {
    firstQuestionBtn.classList.add("question-btn--active");
    firstQuestionContent.style.maxHeight =
        firstQuestionContent.scrollHeight + "px";
    firstQuestionContent.classList.add("question-content--open");
});
