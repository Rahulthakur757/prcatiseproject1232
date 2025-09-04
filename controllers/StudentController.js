const express = require('express');
const Student = require('../models/Student')
async function addStudent(req,res) {
    try {
        console.log('req.body', req.body);
        let student = new Student(req.body);
        await student.save();
        console.log("data saved....");
        res.redirect('/');
    
        
    } catch (error) {
        console.log(error);
        
    }
}

async function getStudents(req,res) {
    try {
        let students = await Student.find({});
        
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = {
    addStudent,

    
}