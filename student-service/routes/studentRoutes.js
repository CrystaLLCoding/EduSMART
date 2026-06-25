const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Student = require('../models/Student');

// POST /api/students - Register a new student
router.post('/', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        
        const existingStudent = await Student.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: 'Student already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newStudent = new Student({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });

        await newStudent.save();
        res.status(201).json({ message: 'Student registered successfully', studentId: newStudent._id });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/students/:id - Get student profile
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select('-password');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
