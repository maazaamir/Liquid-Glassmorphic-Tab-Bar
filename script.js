const items = document.querySelectorAll('.nav-item');
const indicator = document.querySelector('.nav-indicator');

function updateIndicator(target, index) {
    const rect = target.getBoundingClientRect();
    const parentRect = target.parentElement.getBoundingClientRect();
    
    // Calculate relative X position
    const xPos = rect.left - parentRect.left;

    gsap.to(indicator, {
        x: xPos - 8, // Offset by parent padding
        duration: 0.6,
        ease: "elastic.out(1, 0.8)",
    });

    // Elastic Stretch Effect
    gsap.fromTo(indicator, 
        { scaleX: 1.4, scaleY: 0.8 }, 
        { scaleX: 1, scaleY: 1, duration: 0.5 }
    );
}

items.forEach((item, index) => {
    item.addEventListener('click', (e) => {
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        updateIndicator(item, index);
    });
});

// Set initial position
window.onload = () => updateIndicator(items[0], 0);

// Recalculate on resize so it stays responsive
window.addEventListener('resize', () => {
    const activeItem = document.querySelector('.nav-item.active');
    updateIndicator(activeItem);
});