require ('node:dns').setServers(['1.1.1.1'],['8.8.8.8'])
require("dotenv").config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
app.use(express.json())
const {createtodo,getalltodos,tododelete,todoupdate}=require('./controllers/todocontroller')
const cors=require("cors")
app.use(cors())
const multer  = require('multer')
app.use('/uploads',express.static('uploads'));
const bdConnection= require('./config/databaseConfig')
const upload = require('./utils/storage')


bdConnection()

app.post('/create/todo',upload.single('image'),createtodo)
app.get('/alltodos',getalltodos)
app.delete('/delete/:id',tododelete)
app.post('/update/:id',todoupdate)

app.listen(5000,()=>{
    console.log('server is running')
})