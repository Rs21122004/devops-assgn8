// ============================================
// Background Particles
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#6c5ce7', '#a855f7', '#38bdf8', '#22d3ee'];

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);
    }
}

// ============================================
// Fetch Student Details from Backend API
// ============================================
const API_URL = '/api/student-details';

const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const dataState = document.getElementById('dataState');
const apiStatus = document.getElementById('apiStatus');
const retryBtn = document.getElementById('retryBtn');

function showState(state) {
    loadingState.classList.add('hidden');
    errorState.classList.add('hidden');
    dataState.classList.add('hidden');
    state.classList.remove('hidden');
}

function getInitials(name) {
    return name
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

async function fetchStudentDetails() {
    showState(loadingState);
    apiStatus.className = 'api-status';

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        // Populate the UI
        document.getElementById('studentName').textContent = data.name || '—';
        document.getElementById('rollNumber').textContent = data.roll_number || '—';
        document.getElementById('registerNumber').textContent = data.register_number || '—';

        // Update avatar initials
        if (data.name) {
            document.getElementById('avatarInitials').textContent = getInitials(data.name);
        }

        // Show data, mark API online
        showState(dataState);
        apiStatus.classList.add('online');

    } catch (error) {
        console.error('Failed to fetch student details:', error);
        document.getElementById('errorMessage').textContent =
            `Unable to connect to backend API (${error.message})`;
        showState(errorState);
        apiStatus.classList.add('offline');
    }
}

// ============================================
// Init
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    fetchStudentDetails();
});

retryBtn.addEventListener('click', fetchStudentDetails);
