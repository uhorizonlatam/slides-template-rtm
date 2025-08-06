// Lógica del carrusel de diapositivas
document.addEventListener('DOMContentLoaded', () => {
    let currentSlideIndex = parseInt(localStorage.getItem('currentSlideIndex')) || 0;
    const slides = document.querySelectorAll('.slide');
    const slideCounter = document.getElementById('slide-counter');
    const totalSlides = slides.length;

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function showSlide(index) {
        // Ocultar todas las diapositivas
        slides.forEach(slide => {
            slide.classList.remove('active-slide');
        });

        // Mostrar la diapositiva activa
        slides[index].classList.add('active-slide');

        // Actualizar el contador
        slideCounter.textContent = `Diapositiva ${index + 1} de ${totalSlides}`;
        localStorage.setItem('currentSlideIndex', index);
    }

    function changeSlide(direction) {
        currentSlideIndex += direction;

        // Navegación circular
        if (currentSlideIndex >= totalSlides) {
            currentSlideIndex = 0;
        } else if (currentSlideIndex < 0) {
            currentSlideIndex = totalSlides - 1;
        }

        showSlide(currentSlideIndex);
    }

    // Event Listeners para los botones
    prevBtn.addEventListener('click', () => changeSlide(-1));
    nextBtn.addEventListener('click', () => changeSlide(1));

    // Mostrar la primera diapositiva al cargar la página
    // Asegurar que el índice recuperado sea válido
    if (currentSlideIndex >= totalSlides || currentSlideIndex < 0) {
        currentSlideIndex = 0;
    }

    showSlide(currentSlideIndex);
});