const textInput = document.getElementById("textInput");
const writtenEl = document.getElementById("written");
const limitEl = document.getElementById("limit");

const LIMIT = 30;

writtenEl.textContent = 0;
limitEl.textContent = LIMIT.toString();

textInput.addEventListener("input", () => {
    writtenEl.textContent = textInput.value.length;
});
