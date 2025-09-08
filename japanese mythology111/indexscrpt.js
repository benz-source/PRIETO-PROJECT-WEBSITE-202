const carousel = document.querySelector(".carousel");

function scrollNext() {
    carousel.scrollBy({ left: carousel.clientWidth / 2, behavior: 'smooth' });
}

function scrollPrev() {
    carousel.scrollBy({ left: -carousel.clientWidth / 2, behavior: 'smooth' });
}

let isDragging = false, startX, scrollLeft;


carousel.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
});

carousel.addEventListener("mouseleave", () => {
    isDragging = false;
});

carousel.addEventListener("mouseup", () => {
    isDragging = false;
});

carousel.addEventListener("mousemove", (e) => {
    if(!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.5;
    carousel.scrollLeft = scrollLeft - walk;
});

document.querySelectorAll(".carousel img").forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
});
