// // If age < 12 → £5

// If age 12–64:

// weekday → £10

// weekend → £12

// If age ≥ 65 → £6

const ageEntry = document.getElementById("ageInput");
const daySelector = document.getElementById("daySelect");
const checkButton = document.getElementById("checkBtn");
const priceResult = document.getElementById("result");

function moviePrice() {
  const age = parseFloat(ageEntry.value);
  const day = daySelector.value;

  if (isNaN(age)) {
    priceResult.textContent = "Please enter a valid age";
    return;
  }

  if (day === "") {
    priceResult.textContent = "Please select a day";
    return;
  }

  if (age < 12) {
    price = 5;
  } else if (age >= 65) {
    price = 6;
  } else {
    if (day === "weekday") {
      price = 10;
    } else {
      price = 12;
    }
  }
  priceResult.textContent = "Your ticket price is £ " + price;
}

checkButton.addEventListener("click", moviePrice);
