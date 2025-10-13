// Coding Challenge 7a

document.addEventListener('DOMContentLoaded', () => {
    const inputCTA = document.getElementById('inputCTA');
    const buttonCTA = document.getElementById('buttonCTA');
    const headlineCTA = document.querySelector('.updateCTA h2');

    buttonCTA.addEventListener('click', (event) => {
        event.preventDefault();
    const newHeadline = inputCTA.value.trim();
    headlineCTA.textContent = newHeadline;
});
})
