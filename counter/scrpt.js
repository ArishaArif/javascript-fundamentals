let count = 0;
const countDisplay = document.getElementById("count");
const decreaseButton = document.getElementById("decreaseBtn");
const resetButton = document.getElementById("resetBtn");
const increaseButton = document.getElementById("increaseBtn");

function updateDisplay() {
    countDisplay.textContent = count;
}

increaseButton.addEventListener("click", function () {
    count++;
    updateDisplay();
});

decreaseButton.addEventListener("click", function () {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

resetButton.addEventListener("click", function () {
    count = 0;
    updateDisplay();
});
