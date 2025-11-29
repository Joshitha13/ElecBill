function calculateBill() {
    const units = parseFloat(document.getElementById('units').value);
    let amount = 0;
    if (units <= 100) {
        amount = units * 5;
    } 
    else if (units <= 200) {
        amount = (100 * 5) + ((units - 100) * 7);
    } 
    else {
        amount = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    }
    document.getElementById('result').textContent = 
        `Total electricity bill is: ₹${amount}`;
}