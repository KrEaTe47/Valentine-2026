// script.js

// JavaScript for interactive elements, animations, and navigation for a Valentine's proposal website

// Interactive element example
function showProposal() {
    alert('Will you marry me?');
}

// Animation example
function animateHeart() {
    const heart = document.getElementById('heart');
    heart.classList.add('bounce');
}

// Navigation example
function navigateTo(section) {
    const target = document.getElementById(section);
    target.scrollIntoView({ behavior: 'smooth' });
}

// Event listeners
document.getElementById('proposalButton').addEventListener('click', showProposal);
document.getElementById('heartButton').addEventListener('click', animateHeart);
document.getElementById('navButton').addEventListener('click', () => navigateTo('sectionId'));