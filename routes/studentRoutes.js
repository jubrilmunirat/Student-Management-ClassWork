const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
//student POST api/students
router.post('/', async (req, res) => {
    try {
       const newStudent = await Student.create(req.body);
       res.status(201).json(newStudent); 
    } catch (error) {
        //400 if validation fails
        res.status(400).json({message: error.message})
    }
});
// GET ALL STUDENTS api/students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({message: error.message})
    }
});
//GET A SINGLE STUDENT BY ID api/students
router.get('/:id', async (req, res) => {
    try {
        const students = await Student.findById(req.params.id);
        if(!student){
            return res.status(404).json({message: 'Student not found'})
        }
        res.status(200).json(student)
    } catch (error) {
        if(error.name === 'CastError'){
            return res.status(400).json({message: 'Invalid student ID form'})
        }
        res.status(500).json({message: error.message})
    }
});
//UPDATE A STUDENT PUT api/student
router.put('/:id', async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body,
            {
                new: true, 
                runValidators: true,
            }
        );
        if(!updatedStudent){
            return res.status(404).json({message: 'Student not found'})
        }
        res.status(200).json(updatedStudent);

    } catch (error) {
        if(error.name === 'CastError'){
            return res.status(400).json({message: 'Invalid student ID form'})
        }
        res.status(400).json({message: error.message})
    }
});
//DELETE A STUDENT api/student
router.delete('/:id', async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id)
        if(!deletedStudent){
return res.status(404).json({message: 'Student not found'})
        }
        res.status(200).json({message: 'Student deleted successfully', student: deletedStudent,})
    } catch (error) {
        if(error.name === 'CastError'){
            return res.status(400).json({message: 'Invalid student Id form'})
        }
        res.status(500).json({message: error.message})
    }
})
module.exports = router;