// express, ejs librerías
const express = require('express');
const app = express();
const path = require('path');
const morgan = require('morgan');


// archivos estáticos
app.use(express.static(path.join(__dirname, 'views')));
app.use(express.static(path.join(__dirname, 'views/templates')));

// motor de plantillas
app.set('view engine', 'ejs');

// RUTA PRINCIPAL
app.get('/', (req, res) => {
    res.render('home');
});

// servidor
app.listen(4000, function () {
    console.log('listening to port 4000');
    console.log('HOLA MUNDO 10 /3 / 2026');
});