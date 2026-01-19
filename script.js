// script.js

const galleryItems = document.querySelectorAll('.gallery-item');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-image');
const lightboxCaption = document.getElementById('caption');
const closeBtn = document.querySelector('.close-btn');

let currentIndex = 0;
let visibleItems = []; // Array to keep track of currently filtered items

// 1. Filtering Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                item.classList.add('show');
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
            }
        });
        
        // Update list of currently visible items for navigation
        updateVisibleItems();
    });
});

function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
}

// Initialize visible items on load
updateVisibleItems();

// 2. Lightbox Logic
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h3').innerText;
        
        // Find index of clicked item in the visible list
        currentIndex = visibleItems.indexOf(item);
        
        openLightbox(img.src, title);
    });
});

function openLightbox(src, caption) {
    lightbox.classList.add('active');
    lightboxImg.src = src;
    lightboxCaption.innerText = caption;
}

closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

// Close lightbox when clicking outside the image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// 3. Navigation Logic (Next/Prev)
function changeSlide(n) {
    currentIndex += n;

    // Loop back to start/end
    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    const nextItem = visibleItems[currentIndex];
    const nextImg = nextItem.querySelector('img').src;
    const nextCaption = nextItem.querySelector('h3').innerText;

    lightboxImg.src = nextImg;
    lightboxCaption.innerText = nextCaption;
}

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'ArrowLeft') changeSlide(-1);
    if (e.key === 'ArrowRight') changeSlide(1);
    if (e.key === 'Escape') lightbox.classList.remove('active');
});