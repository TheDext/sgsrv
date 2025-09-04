const express = require("express");
// const cors = require("cors");
const app = express();
const path = require("path");
// const router = require("./router/index.js");


// app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// app.use("/api", router);

if (process.env.NODE_ENV === 'production') {
    app.use('/', express.static(path.join(__dirname, 'client')))

    const indexPath = path.join(__dirname, 'client', 'index.html')

    app.get('*', (req, res) => {
        res.sendFile(indexPath)
    })
}


const start = async () => {
    app.listen(8080, () => {
        console.log(`Server has been started at port 8080`);
    });

};

start();