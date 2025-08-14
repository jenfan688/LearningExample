var express = require('express');
var app = express();

app.set('view engine','ejs');
app.get('/', function (req, res){
res.render("nzposthome");
});


app.listen(3001); 
console.log('NZ post app is running on port 3001 ');
