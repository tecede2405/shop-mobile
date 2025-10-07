const express = require('express');
const methodOverride = require('method-override');
const bodyParser = require('body-parser');
const flash = require('express-flash');
const cookieParser = require('cookie-parser');
const session = require('express-session');

//import file routes 
const route = require("./routes/client/index.route");
const routeAdmin = require("./routes/admin/index.route");
require('dotenv').config();

//nhung systemConfig
const systemConfig = require('./config/system');

//nhung file config ket noi mongo
const database = require('./config/database');
database.connect();


const app = express();


// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

//method-override
app.use(methodOverride('_method'));

app.use(express.static(`${__dirname}/public`));
const port = process.env.PORT;

// Tao bien toan cuc dung duoc o tat ca cac file
app.locals.prefixAdmin = systemConfig.prefixAdmin;


app.set('views', `${__dirname}/views`);
app.set('view engine', 'pug');


//Định nghĩa express flash
app.use(cookieParser('TECEDE'));
app.use(session({ cookie: { maxAge: 60000 }}));
app.use(flash());


//Gọi Routes 
route(app);
routeAdmin(app);

app.listen(port, () => {
    console.log(`app listening on port ${port}`);
});