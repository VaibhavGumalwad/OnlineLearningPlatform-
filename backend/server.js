const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'learnhub_secret_key';

app.use(cors());
app.use(express.json());

// Serve static files from parent directory
app.use(express.static(path.join(__dirname, '..')));

// Serve index.html at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Auth middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.sendStatus(401);
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Register
app.post('/api/register', (req, res) => {
    const { username, email, password, role } = req.body;
    const passwordHash = bcrypt.hashSync(password, 10);
    
    db.run('INSERT INTO users (username, email, passwordHash, role) VALUES (?, ?, ?, ?)',
        [username, email, passwordHash, role], function(err) {
            if (err) return res.status(400).json({ error: 'Email already exists' });
            res.json({ message: 'User registered successfully', userId: this.lastID });
        });
});

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (err || !user || !bcrypt.compareSync(password, user.passwordHash)) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
        res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
    });
});

// Get courses with filters
app.get('/api/courses', (req, res) => {
    const { tag, page = 1, size = 6 } = req.query;
    const offset = (page - 1) * size;
    
    let query = 'SELECT c.*, u.username as instructorName FROM courses c JOIN users u ON c.instructorId = u.id WHERE c.isPublished = 1';
    let params = [];
    
    if (tag && tag !== 'all') {
        query += ' AND c.tags LIKE ?';
        params.push(`%${tag}%`);
    }
    
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(size), offset);
    
    db.all(query, params, (err, courses) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(courses);
    });
});

// Create course (INSTRUCTOR only)
app.post('/api/courses', authenticateToken, (req, res) => {
    if (req.user.role !== 'instructor') return res.sendStatus(403);
    
    const { title, description, tags } = req.body;
    
    db.run('INSERT INTO courses (instructorId, title, description, tags) VALUES (?, ?, ?, ?)',
        [req.user.id, title, description, JSON.stringify(tags)], function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Course created', courseId: this.lastID });
        });
});

// Update course (owner or ADMIN)
app.put('/api/courses/:id', authenticateToken, (req, res) => {
    const { title, description, tags } = req.body;
    const courseId = req.params.id;
    
    db.get('SELECT * FROM courses WHERE id = ?', [courseId], (err, course) => {
        if (err || !course) return res.status(404).json({ error: 'Course not found' });
        if (course.instructorId !== req.user.id && req.user.role !== 'admin') {
            return res.sendStatus(403);
        }
        
        db.run('UPDATE courses SET title = ?, description = ?, tags = ? WHERE id = ?',
            [title, description, JSON.stringify(tags), courseId], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: 'Course updated' });
            });
    });
});

// Publish course (ADMIN only)
app.post('/api/courses/:id/publish', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') return res.sendStatus(403);
    
    db.run('UPDATE courses SET isPublished = 1 WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Course published' });
    });
});

// Enroll in course
app.post('/api/courses/:id/enroll', authenticateToken, (req, res) => {
    db.run('INSERT INTO enrollments (courseId, userId) VALUES (?, ?)',
        [req.params.id, req.user.id], function(err) {
            if (err) return res.status(400).json({ error: 'Already enrolled' });
            res.json({ message: 'Enrolled successfully' });
        });
});

// Get lesson
app.get('/api/lessons/:id', (req, res) => {
    db.get('SELECT * FROM lessons WHERE id = ?', [req.params.id], (err, lesson) => {
        if (err || !lesson) return res.status(404).json({ error: 'Lesson not found' });
        res.json(lesson);
    });
});

// Submit quiz
app.post('/api/lessons/:id/quiz/submit', authenticateToken, (req, res) => {
    const { answers } = req.body;
    res.json({ message: 'Quiz submitted', score: 85 });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});