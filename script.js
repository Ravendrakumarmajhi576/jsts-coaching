const track = document.querySelector('.logos-track');
let position = 0;
const speed = 1; // pixels per frame, adjust speed

function scrollLogos() {
    position += speed;
    if(position >= track.scrollWidth / 2) {
        position = 0; // reset smoothly
    }
    track.style.transform = `translateX(-${position}px)`;
    requestAnimationFrame(scrollLogos); // continuous smooth animation
}

// Start scrolling
scrollLogos();
