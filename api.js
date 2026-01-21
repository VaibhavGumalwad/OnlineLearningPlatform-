const API_BASE = 'http://localhost:3000/api';

class ApiService {
    static getToken() {
        return localStorage.getItem('token');
    }

    static async request(endpoint, options = {}) {
        const token = this.getToken();
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` })
            },
            ...options
        };

        const response = await fetch(`${API_BASE}${endpoint}`, config);
        return response.json();
    }

    // Auth
    static async register(userData) {
        return this.request('/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    static async login(credentials) {
        return this.request('/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    }

    // Courses
    static async getCourses(params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`/courses?${query}`);
    }

    static async createCourse(courseData) {
        return this.request('/courses', {
            method: 'POST',
            body: JSON.stringify(courseData)
        });
    }

    static async updateCourse(id, courseData) {
        return this.request(`/courses/${id}`, {
            method: 'PUT',
            body: JSON.stringify(courseData)
        });
    }

    static async publishCourse(id) {
        return this.request(`/courses/${id}/publish`, {
            method: 'POST'
        });
    }

    static async enrollCourse(id) {
        return this.request(`/courses/${id}/enroll`, {
            method: 'POST'
        });
    }

    // Lessons
    static async getLesson(id) {
        return this.request(`/lessons/${id}`);
    }

    static async submitQuiz(lessonId, answers) {
        return this.request(`/lessons/${lessonId}/quiz/submit`, {
            method: 'POST',
            body: JSON.stringify({ answers })
        });
    }
}

window.ApiService = ApiService;