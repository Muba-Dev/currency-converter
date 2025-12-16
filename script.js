const form = document.getElementById("converter-form");
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const resultDiv = document.getElementById("result");

const API_URL = "https://api.exchangerate-api.com/v4/latest/USD";

// Load currencies when page loads
document.addEventListener("DOMContentLoaded", loadCurrencies);

async function loadCurrencies() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    const currencies = Object.keys(data.rates);

    currencies.forEach(currency => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.textContent = currency;

      const option2 = option1.cloneNode(true);

      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "NGN";

  } catch (error) {
    resultDiv.textContent = "Failed to load currencies.";
  }
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    resultDiv.textContent = "Please enter a valid amount.";
    return;
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await response.json();
    const rate = data.rates[to];
    const convertedAmount = (amount * rate).toFixed(2);

    resultDiv.textContent = `${amount} ${from} = ${convertedAmount} ${to}`;
  } catch (error) {
    resultDiv.textContent = "Conversion failed. Try again.";
  }
});
