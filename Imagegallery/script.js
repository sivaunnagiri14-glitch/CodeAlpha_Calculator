const images = [
    "images/i1.jpg",
    "images/i2.jpg",
    "images/i3.jpg",
    "images/i4.jpg",
    "images/i5.jpg",
    "images/i6.jpg",
    "images/i7.jpg",
    "images/i8.jpg",
    "images/i9.jpg",
    "images/i10.jpg"
];

let currentIndex = 0;

function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction){

    currentIndex += direction;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    document.getElementById("lightbox-img").src = images[currentIndex];
}