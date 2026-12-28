const express = require('express');
const courseRoute = require("./routes/course.route");
const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
    return res.status(200).json({
        status: "success",
        message: "Server is running"
    });
});
app.use("/api/courses", courseRoute);
module.exports = app;