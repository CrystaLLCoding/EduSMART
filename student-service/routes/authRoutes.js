const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Student = require('../models/Student');

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET || 'supersecret', { expiresIn: '1d' });
        res.json({ token, studentId: student._id, firstName: student.firstName, lastName: student.lastName });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
