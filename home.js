//slideshow
let slideIndex = 1;
let autoPlayTimer;
showSlides(slideIndex);
startAutoPlay(); 

// Function to change slides manually
function changeSlide(n) {
    clearTimeout(autoPlayTimer); // Reset auto-play when manual interaction occurs
    showSlides(slideIndex += n);
    startAutoPlay(); // Restart auto-play
}

// function to navigate to a specific slide manually
function currentSlide(n) {
    clearTimeout(autoPlayTimer); // Reset auto-play when manual interaction occurs
    showSlides(slideIndex = n);
    startAutoPlay(); // Restart auto-play
}

//fade effect
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slides");
    let dots = document.getElementsByClassName("dot");

    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; 
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex - 1].style.display = "block"; 
    dots[slideIndex - 1].className += " active";
}

//start auto-play
function startAutoPlay() {
    autoPlayTimer = setTimeout(() => {
        slideIndex++;
        showSlides(slideIndex);
        startAutoPlay(); // Continue auto-play
    }, 7500);
}