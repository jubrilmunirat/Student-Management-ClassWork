const mongoose = require('mongoose');
//Schema structure and data types
const studentSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: [true, 'First name is required'],
            trim: true,
        },
        lastName:{
            type: String,
            required:[true, 'Last name is required'],
            trim: true,
        },
        email:{
            type: String,
            required: [true, 'Email is required'],
            trim: true,
        },
        age:{
            type: Number,
            required:[true, 'Age is required'],
        },
        department: {
            type: String,
            required: [true, 'Department is required'],
            trim: true,
        },
        course: {
            type: String,
            required: [true, 'Course is required'],
            trim: true,
        },

    },
    {
        timestamps: true,
    }
);
module.exports = mongoose.model('Student', studentSchema);