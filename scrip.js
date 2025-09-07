// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Select all buttons with the class 'buy-btn'
    const buyButtons = document.querySelectorAll('.buy-btn');

    // Loop through each button and add a click event listener
    buyButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('¡Producto añadido al carrito!');
        });
    });
});