const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bfhl = require("./routes/bfhl");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use("/",bfhl);

app.get("/", (req, res) => {
    res.send("Bajaj Finserv API test is running")
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running`);
})

module.exports = app;