// הודעת ברוכים הבאים
console.log("ברוכים הבאים לעולם הבננות!");

// צבע כרטיסים בריחוף
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseover', function() {
        this.style.backgroundColor = '#fff9c4';
    });

    card.addEventListener('mouseout', function() {
        this.style.backgroundColor = 'white';
    });
});
