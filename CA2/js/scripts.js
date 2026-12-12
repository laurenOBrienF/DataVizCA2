const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        themeToggle.textContent = 'Dark Mode';
    } else {
        themeToggle.textContent = 'Light Mode';
    }
});
/* Dark/light mode source*/
/*https://dev.to/giftysoftdev/beginners-guide-on-lightdark-mode-toggle-using-javascript-no-frameworks-n2i */


// Skills Section Filtering

const filterButtons = document.querySelectorAll('.skills-filter button');
const skillCards = document.querySelectorAll('.skill-card');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {

        const filter = this.dataset.filter;

        skillCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });

        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));

        this.classList.add('active');
    });
});
/*https://www.youtube.com/watch?v=qPZq7KWYYlA */
