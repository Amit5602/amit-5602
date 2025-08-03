// Attach the event listener to the calculate button
document.getElementById("calculateBtn").addEventListener("click", calculateMaturityAmount);

function calculateMaturityAmount() {
    // Get the input values from the form
    const principal = parseFloat(document.getElementById("principal").value); // Corrected spelling
    const interestRate = parseFloat(document.getElementById("interestRate").value); // Renamed variable
    const tenure = parseFloat(document.getElementById("tenure").value); // Renamed variable

    // Perform the calculation
    const maturityAmount = principal + (principal * interestRate * tenure) / 100;

    // Display the result in the result div
    document.getElementById("result").innerText = `Maturity Amount: ${maturityAmount.toFixed(2)}`;
}