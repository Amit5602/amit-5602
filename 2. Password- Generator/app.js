const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+[]{}|;:,.<>?'; // Removed unnecessary escape character

const lengthEl = document.getElementById('length');
const lowercaseEl = document.getElementById('lowercase');
const uppercaseEl = document.getElementById('uppercase');
const numbersEl = document.getElementById('number'); // Corrected id to match HTML
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const passwordEl = document.getElementById('password');

generateBtn.addEventListener('click', () => {
    const length = parseInt(lengthEl.value); // Convert to number
    let characters = '';
    let password = '';

    if (lowercaseEl.checked) {
        characters += lowercaseLetters;
    }
    if (uppercaseEl.checked) {
        characters += uppercaseLetters;
    }
    if (numbersEl.checked) {
        characters += numbers;
    }
    if (symbolsEl.checked) {
        characters += symbols;
    }

    // Handle case where no checkboxes are selected
    if (characters === '') {
        passwordEl.value = 'Please select at least one character type!';
        return;
    }

    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    passwordEl.value = password;
});