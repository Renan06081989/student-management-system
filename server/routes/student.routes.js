const express = require('express');
const router = express.Router();
const StudentController = require('../controllers/student.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/', StudentController.createStudent);
router.get('/', authMiddleware, StudentController.getAllStudents);
router.get('/:id', authMiddleware, StudentController.getStudent);
router.put('/:id', authMiddleware, StudentController.updateStudent);
router.delete('/:id', authMiddleware, StudentController.deleteStudent);

module.exports = router;