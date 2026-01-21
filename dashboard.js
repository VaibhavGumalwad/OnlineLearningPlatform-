function openModal() {
    document.getElementById('courseModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('courseModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.getElementById('createCourseForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const courseData = {
        title: formData.get('title'),
        description: formData.get('description'),
        tags: formData.get('tags').split(',').map(t => t.trim())
    };
    console.log('Course created:', courseData);
    alert('Course created successfully! Pending admin approval.');
    e.target.reset();
    closeModal();
});

window.onclick = (e) => {
    const modal = document.getElementById('courseModal');
    if (e.target === modal) {
        closeModal();
    }
};

// Update user profile on page load
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (currentUser) {
    const userProfile = document.getElementById('userProfile');
    if (userProfile) {
        userProfile.innerHTML = `
            <i class="fas fa-user-circle"></i>
            <span>${currentUser.username}</span>
        `;
    }
}
