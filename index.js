const express = require('express');
const ConnectTODatabase = require('./db/db');
const dotenv = require('dotenv');
dotenv.config();
const app = express();

ConnectTODatabase();
const PORT =process.env.PORT ;
 
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});
app.get("/", (req, res) => {
    res.send("Kapil Sharma")

});
