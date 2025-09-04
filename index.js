const express = require('express');
const path = require('path');
const student = require('./routes/student')
const connect = require('./connection');
const app = express();
connect();
// app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(student);

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.listen(3000, (err) => {
    if(err) {
        console.log(err);
    } else {
        console.log('Server is running on 3000....');
    }
})