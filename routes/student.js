const express = require('express');
const StudentController = require('../controllers/StudentController');
const router = express.Router();

//http://localhost:/||3000
router.get('/', (req,res) => {
    res.render('login');
});

router.get('/register', (req,res) => {
    res.render('register');
});
//http://localhost:/add/student
router.post('/add/student', (req,res) => {
    StudentController.addStudent(req,res);
});
//http:localhost:/students
router.get('/students', (req,res) => {
    
})

module.exports = router;