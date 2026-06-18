const cards = document.querySelectorAll('.action-card');
const modal = document.getElementById('actionModal');
const modalTitle = document.getElementById('modalTitle');
const closeModal = document.getElementById('closeModal');

// Function to open modal and dynamic title injection
cards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        modalTitle.textContent = `${title} Node Sync`;
        modal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden'); // Prevent background scrolling
    });
});

// Function to close modal
const hideModal = () => {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
};

closeModal.addEventListener('click', hideModal);

// Close modal when clicking outside the box
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        hideModal();
    }
});