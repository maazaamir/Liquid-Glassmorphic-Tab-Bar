const items = document.querySelectorAll('.nav-item');
const indicator = document.querySelector('.nav-indicator');

// Initial setup to handle the gap + width math
const itemWidth = 60;
const gap = 15;

items.forEach((item, index) => {
    item.addEventListener('click', () => {
        // Handle Active Classes
        items.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        // Calculate Position
        const moveX = index * (itemWidth + gap);

        // GSAP Liquid Motion
        const tl = gsap.timeline();

        tl.to(indicator, {
            x: moveX,
            duration: 0.7,
            ease: "elastic.out(1, 0.75)", // The "Liquid" feel
        });

        // Add a "Squeeze" effect during movement
        gsap.fromTo(indicator, 
            { scaleX: 1.3, scaleY: 0.8 }, 
            { scaleX: 1, scaleY: 1, duration: 0.6, ease: "power2.out" }
        );

        // Icon Pop Effect
        gsap.from(item.querySelector('i'), {
            y: -8,
            duration: 0.5,
            ease: "back.out(3)"
        });
    });
});