// === Grab all the elements we need ===
const form          = document.getElementById('tipForm');
const billInput     = document.getElementById('billTotal');
const tipSlider     = document.getElementById('tipSlider');
const tipPercent    = document.getElementById('tipPercent');
const billWithTax   = document.getElementById('billWithTax');
const currencySelect= document.getElementById('currency');
const convertedTip  = document.getElementById('convertedTip');
const convertedTotal= document.getElementById('convertedTotal');
const errorMsg      = document.getElementById('errorMsg');
const taxExempt     = document.getElementById('taxExempt');

// === Constants ===
const TAX_RATE = 0.11; // 11%

// Conversion rates: 1 USD = X foreign currency
const CONVERSION = {
  EUR: 0.95,
  INR: 85
};
//const CONVERSION = {
 // USD: 1,
 // EUR: 0.95,
 // INR: 85
//};

// Currency symbols for display
const SYMBOLS = {
  EUR: '€',
  INR: '₹'
};
// Currency symbols for display
//const SYMBOLS = {
  //USD: '$',
  //EUR: '€',
 // INR: '₹'
//};

// === Main calculation function ===
function calculate() {
  const rawInput  = billInput.value.trim();
  const tipPct    = parseFloat(tipSlider.value); // 0–100
  const curr      = currencySelect.value;
  const rate      = CONVERSION[curr];
  const symbol    = SYMBOLS[curr];
  const exempt    = taxExempt.checked;

  // Always update the tip percentage display box
  tipPercent.value = tipPct;

  // --- Validation ---
  // If field is empty or user typed "0", reset outputs
  if (rawInput === '' || rawInput === '0') {
    errorMsg.textContent  = '';
    billWithTax.value     = '';
    convertedTip.value    = '';
    convertedTotal.value  = '';
    return; // stop here
  }

  const bill = parseFloat(rawInput);

  // Check for non-numeric input
  if (isNaN(bill)) {
    errorMsg.textContent  = '⚠ Please enter a valid number.';
    billWithTax.value     = '';
    convertedTip.value    = '';
    convertedTotal.value  = '';
    return;
  }

  // Check for negative number
  if (bill < 0) {
    errorMsg.textContent  = '⚠ Amount cannot be negative.';
    billWithTax.value     = '';
    convertedTip.value    = '';
    convertedTotal.value  = '';
    return;
  }

  // Clear any previous error
  errorMsg.textContent = '';

  // --- Calculations (all in USD first) ---
  const tax           = exempt ? 0 : bill * TAX_RATE;  // skip tax if exempt
  const billPlusTax   = bill + tax;                     // Part C: bill + 11% tax
  const tipAmount     = bill * (tipPct / 100);          // e.g. $100 × 10% = $10
  const totalWithAll  = billPlusTax + tipAmount;        // bill + tax + tip

  // --- Convert to selected currency ---
  const billWithTaxConverted  = billPlusTax  * rate;
  const tipConverted          = tipAmount    * rate;
  const totalConverted        = totalWithAll * rate;

  // --- Write to disabled fields (Part A: toFixed(2)) ---
  //billWithTax.value   = symbol + billWithTaxConverted.toFixed(2);
  billWithTax.value    = symbol + billPlusTax.toFixed(2);
  convertedTip.value  = symbol + tipConverted.toFixed(2);
  convertedTotal.value= symbol + totalConverted.toFixed(2);
}

// === Listen for ANY change on the form (Part B) ===
// "input" fires continuously as the user types or drags the slider
form.addEventListener('input', calculate);