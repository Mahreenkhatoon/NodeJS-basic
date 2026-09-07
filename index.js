const express = require('express');
const engine =require( 'express-handlebars');
const path = require('path');
const app = express();
const port = 3000;

app.engine('handlebars', engine.engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static(path.join(__dirname,"static")))

app.use( '/',require('./routers/blog'))


app.listen(port, () => {
    console.log(`blog app listening at http://localhost:${port}`);
});