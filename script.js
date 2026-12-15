const images = Array.from(
    document.querySelectorAll(".image-box img")
);

let currentIndex = 0;

// Filter images

function filterImages(category, button) {

    document.querySelectorAll(".filters button")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    document.querySelectorAll(".image-box")
        .forEach(box => {

            if (
                category === "all" ||
                box.dataset.category === category
            ) {
                box.style.display = "block";
            } else {
                box.style.display = "none";
            }

        });
}

// Open Lightbox

function openLightbox(image) {

    currentIndex = images.indexOf(image);

    document.getElementById("lightboxImage").src =
        image.src;

    document.getElementById("lightbox")
        .style.display = "flex";
}

// Close Lightbox

function closeLightbox() {

    document.getElementById("lightbox")
        .style.display = "none";
}

// Next and Previous images

function changeImage(direction) {

    currentIndex =
        (currentIndex + direction + images.length)
        % images.length;

    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

// Keyboard controls

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        changeImage(1);
    }

    if (event.key === "ArrowLeft") {
        changeImage(-1);
    }

});
