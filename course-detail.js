function toggleSection(header) {
    const lessons = header.nextElementSibling;
    const icon = header.querySelector('i');
    
    if (lessons.style.display === 'none') {
        lessons.style.display = 'block';
        icon.style.transform = 'rotate(180deg)';
    } else {
        lessons.style.display = 'none';
        icon.style.transform = 'rotate(0deg)';
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        e.target.classList.add('active');
        document.getElementById(e.target.dataset.tab).classList.add('active');
    });
});
