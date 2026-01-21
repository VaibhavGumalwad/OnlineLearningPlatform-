const mockCourses = [
    { id: 1, title: "Complete Web Development Bootcamp", instructor: "John Doe", description: "Learn HTML, CSS, JavaScript, React, Node.js and more", tags: ["programming"], rating: 4.8, students: 15420, color: "#6366f1" },
    { id: 2, title: "UI/UX Design Masterclass", instructor: "Jane Smith", description: "Master Figma, user research, wireframing and prototyping", tags: ["design"], rating: 4.9, students: 8930, color: "#ec4899" },
    { id: 3, title: "Python for Data Science", instructor: "Mike Johnson", description: "Learn Python, Pandas, NumPy, and Machine Learning basics", tags: ["programming", "data-science"], rating: 4.7, students: 12340, color: "#8b5cf6" },
    { id: 4, title: "Digital Marketing Strategy", instructor: "Sarah Williams", description: "SEO, social media marketing, content strategy and analytics", tags: ["marketing"], rating: 4.6, students: 6780, color: "#f59e0b" },
    { id: 5, title: "Business Analytics & Intelligence", instructor: "David Brown", description: "Excel, Power BI, SQL and data visualization techniques", tags: ["business", "data-science"], rating: 4.8, students: 9450, color: "#10b981" },
    { id: 6, title: "Advanced JavaScript & TypeScript", instructor: "Emily Davis", description: "Deep dive into modern JavaScript and TypeScript development", tags: ["programming"], rating: 4.9, students: 11230, color: "#3b82f6" },
    { id: 7, title: "Mobile App Development with React Native", instructor: "Chris Lee", description: "Build iOS and Android apps with React Native", tags: ["programming"], rating: 4.7, students: 9800, color: "#6366f1" },
    { id: 8, title: "Product Design Essentials", instructor: "Lisa Wang", description: "Learn product design from ideation to launch", tags: ["design"], rating: 4.8, students: 7200, color: "#ec4899" },
    { id: 9, title: "Financial Modeling & Analysis", instructor: "Robert Kim", description: "Master Excel for financial modeling and analysis", tags: ["business"], rating: 4.6, students: 5400, color: "#10b981" },
    { id: 10, title: "Content Marketing Mastery", instructor: "Amanda Green", description: "Create compelling content that converts", tags: ["marketing"], rating: 4.7, students: 6100, color: "#f59e0b" },
    { id: 11, title: "Machine Learning A-Z", instructor: "Dr. James Wilson", description: "Complete machine learning bootcamp with Python", tags: ["data-science", "programming"], rating: 4.9, students: 18500, color: "#8b5cf6" },
    { id: 12, title: "Brand Strategy & Identity", instructor: "Nicole Martinez", description: "Build powerful brands that resonate", tags: ["marketing", "design"], rating: 4.8, students: 4900, color: "#ec4899" },
    { id: 13, title: "Cloud Computing with AWS", instructor: "Kevin Zhang", description: "Master Amazon Web Services from scratch", tags: ["programming"], rating: 4.8, students: 11200, color: "#3b82f6" },
    { id: 14, title: "Leadership & Management Skills", instructor: "Patricia Brown", description: "Become an effective leader and manager", tags: ["business"], rating: 4.7, students: 8700, color: "#10b981" },
    { id: 15, title: "3D Animation with Blender", instructor: "Marcus Johnson", description: "Create stunning 3D animations and models", tags: ["design"], rating: 4.9, students: 6800, color: "#ec4899" },
    { id: 16, title: "SQL & Database Design", instructor: "Rachel Adams", description: "Master SQL and database management", tags: ["data-science", "programming"], rating: 4.7, students: 9300, color: "#8b5cf6" },
    { id: 17, title: "Social Media Marketing 2024", instructor: "Tom Harris", description: "Grow your brand on social media platforms", tags: ["marketing"], rating: 4.6, students: 7800, color: "#f59e0b" },
    { id: 18, title: "Entrepreneurship Fundamentals", instructor: "Sarah Chen", description: "Start and grow your own business", tags: ["business"], rating: 4.8, students: 10200, color: "#10b981" },
    { id: 19, title: "Cybersecurity Essentials", instructor: "Michael Scott", description: "Protect systems and networks from threats", tags: ["programming"], rating: 4.9, students: 8900, color: "#6366f1" },
    { id: 20, title: "Video Editing Masterclass", instructor: "Emma Davis", description: "Edit professional videos with Adobe Premiere", tags: ["design"], rating: 4.7, students: 5600, color: "#ec4899" },
    { id: 21, title: "Data Visualization with Tableau", instructor: "Daniel Park", description: "Create impactful data visualizations", tags: ["data-science"], rating: 4.8, students: 7400, color: "#8b5cf6" },
    { id: 22, title: "Email Marketing Strategy", instructor: "Jessica Lee", description: "Build effective email marketing campaigns", tags: ["marketing"], rating: 4.6, students: 4200, color: "#f59e0b" },
    { id: 23, title: "Project Management Professional", instructor: "Andrew Miller", description: "Master project management methodologies", tags: ["business"], rating: 4.9, students: 12800, color: "#10b981" },
    { id: 24, title: "iOS Development with Swift", instructor: "Brian Taylor", description: "Build native iOS apps with Swift", tags: ["programming"], rating: 4.8, students: 9100, color: "#3b82f6" },
    { id: 25, title: "Photography Fundamentals", instructor: "Olivia White", description: "Master the art of photography", tags: ["design"], rating: 4.7, students: 8300, color: "#ec4899" },
    { id: 26, title: "Deep Learning Specialization", instructor: "Dr. Alan Turing", description: "Advanced neural networks and deep learning", tags: ["data-science", "programming"], rating: 4.9, students: 15600, color: "#8b5cf6" },
    { id: 27, title: "SEO Mastery 2024", instructor: "Gary Vee", description: "Rank #1 on Google with proven SEO strategies", tags: ["marketing"], rating: 4.8, students: 11400, color: "#f59e0b" },
    { id: 28, title: "Blockchain & Cryptocurrency", instructor: "Satoshi Nakamoto", description: "Understand blockchain technology and crypto", tags: ["programming", "business"], rating: 4.7, students: 13200, color: "#6366f1" },
    { id: 29, title: "Motion Graphics Design", instructor: "Alex Rivera", description: "Create stunning motion graphics and animations", tags: ["design"], rating: 4.8, students: 6700, color: "#ec4899" },
    { id: 30, title: "Business Intelligence with Power BI", instructor: "Mary Johnson", description: "Transform data into actionable insights", tags: ["data-science", "business"], rating: 4.9, students: 10900, color: "#8b5cf6" },
];

const categoryColors = {
    programming: "#6366f1",
    design: "#ec4899",
    business: "#10b981",
    marketing: "#f59e0b",
    "data-science": "#8b5cf6"
};

let currentPage = 1;
let currentTag = "all";
const totalPages = 5;
const coursesPerPage = 6;

function loadCourses() {
    const grid = document.getElementById("coursesGrid");
    const filteredCourses = currentTag === "all" 
        ? mockCourses 
        : mockCourses.filter(c => c.tags.includes(currentTag));
    
    const startIndex = (currentPage - 1) * coursesPerPage;
    const endIndex = startIndex + coursesPerPage;
    const coursesToShow = filteredCourses.slice(startIndex, endIndex);
    
    grid.innerHTML = coursesToShow.map(course => `
        <div class="course-card" onclick="location.href='course-detail.html?id=${course.id}'">
            <div class="course-image" style="background: linear-gradient(135deg, ${course.color} 0%, ${course.color}dd 100%)"></div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">by ${course.instructor}</p>
                <p class="course-description">${course.description}</p>
                <div class="course-tags">
                    ${course.tags.map(tag => `<span class="course-tag">${tag}</span>`).join('')}
                </div>
                <div class="course-meta">
                    <div class="course-rating">
                        <i class="fas fa-star"></i>
                        <span>${course.rating}</span>
                    </div>
                    <div class="course-students">
                        <i class="fas fa-user"></i> ${course.students.toLocaleString()}
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    updatePagination();
}

function updatePagination() {
    document.querySelectorAll('.page-num').forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.page) === currentPage) {
            btn.classList.add('active');
        }
    });
    
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages;
}

function goToPage(page) {
    currentPage = page;
    loadCourses();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.tag-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentTag = e.target.dataset.tag;
        loadCourses();
    });
});

document.getElementById('prevPage')?.addEventListener('click', () => {
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
});

document.getElementById('nextPage')?.addEventListener('click', () => {
    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
});

document.querySelectorAll('.page-num').forEach(btn => {
    btn.addEventListener('click', () => {
        goToPage(parseInt(btn.dataset.page));
    });
});

loadCourses();

// Check auth and update navbar
const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
if (currentUser) {
    const navActions = document.getElementById('navActions');
    const userProfile = document.getElementById('userProfile');
    
    if (navActions) {
        navActions.innerHTML = `
            <div class="user-profile" style="cursor: pointer;">
                <i class="fas fa-user-circle"></i>
                <span>${currentUser.username}</span>
            </div>
            <button class="btn btn-danger" onclick="logout()">Logout</button>
        `;
    }
    
    if (userProfile) {
        userProfile.innerHTML = `
            <i class="fas fa-user-circle"></i>
            <span>${currentUser.username}</span>
        `;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
