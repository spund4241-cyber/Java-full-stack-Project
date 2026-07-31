// =========================================
// SIP CALCULATOR LOGIC
// =========================================

// 1. Select all input elements and sliders using their IDs
const amountInput = document.getElementById('sip-amount-input');
const amountSlider = document.getElementById('sip-amount-slider');

const rateInput = document.getElementById('sip-rate-input');
const rateSlider = document.getElementById('sip-rate-slider');

const timeInput = document.getElementById('sip-time-input');
const timeSlider = document.getElementById('sip-time-slider');

// 2. Select the elements where results will be displayed
const investedAmountDisplay = document.getElementById('invested-amount');
const estReturnsDisplay = document.getElementById('est-returns');
const totalValueDisplay = document.getElementById('total-value');

// 3. Function to format numbers as Indian Rupees (₹)
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// 4. Main Mathematical Logic to Calculate SIP
function calculateSIP() {
    // Get current values from inputs
    const P = parseFloat(amountInput.value); // Monthly Investment
    const annualRate = parseFloat(rateInput.value); // Expected Return Rate
    const years = parseFloat(timeInput.value); // Time Period in Years

    // Convert annual values to monthly for the formula
    const n = years * 12; // Total number of months
    const i = (annualRate / 100) / 12; // Monthly interest rate

    // Calculate Invested Amount
    const investedAmount = P * n;

    // Calculate Future Value (Total Value) using the SIP Formula
    // Formula: P * (((1 + i)^n - 1) / i) * (1 + i)
    const futureValue = P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
    
    // Calculate Estimated Returns
    const estimatedReturns = futureValue - investedAmount;

    // 5. Update the HTML output on the screen
    investedAmountDisplay.textContent = formatCurrency(investedAmount);
    estReturnsDisplay.textContent = formatCurrency(estimatedReturns);
    totalValueDisplay.textContent = formatCurrency(futureValue);
}

// 6. Function to synchronize text input and range slider
function syncValues(inputEl, sliderEl) {
    // When text input changes, update slider and recalculate
    inputEl.addEventListener('input', function() {
        sliderEl.value = inputEl.value;
        calculateSIP();
    });

    // When slider changes, update text input and recalculate
    sliderEl.addEventListener('input', function() {
        inputEl.value = sliderEl.value;
        calculateSIP();
    });
}

// 7. Attach event listeners to all input pairs
syncValues(amountInput, amountSlider);
syncValues(rateInput, rateSlider);
syncValues(timeInput, timeSlider);

// 8. Run the calculation once when the page loads to show initial values
calculateSIP();