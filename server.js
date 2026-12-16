require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/studentRoutes');
const app = express();
app.use(express.json());
app.use('/api/students', studentRoutes);
const PORT = process.env.PORT || 5000;
mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=>{
        console.log(`Server running on http://localhost:${PORT}`);
    });

})
.catch((error)=>{
    console.error('MongoDB connection error', error.message);
});
