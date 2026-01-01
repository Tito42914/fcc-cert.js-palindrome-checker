const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

checkBtn.addEventListener("click", () => {
    const inputValue = textInput.value;
    if (!inputValue) {
        alert("Please input a value");
        return;
    }

    const cleaned = inputValue
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

    const reversed = cleaned.split("").reverse().join("");

    if (cleaned === reversed) {
        result.textContent = `${inputValue} is a palindrome`;
    } else {
        result.textContent = `${inputValue} is not a palindrome`;
    }
})