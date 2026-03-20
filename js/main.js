document.addEventListener('DOMContentLoaded', () => {
    console.log("🚀 Cargando Código JS vanilla");

    const btnConfetti = document.getElementById('btnConfetti');
    const confettiSettings = { target: 'my-canvas' };
    const confetti = new ConfettiGenerator(confettiSettings);

    btnConfetti.addEventListener('click', () => {
        alert("¡Felicidades! Has ganado un premio.");
        confetti.render();
    });
});