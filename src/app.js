const express = require("express");
const userRoutes = require("./routes/userRoutes");
const errorHandler = require("./middlewares/errorMiddleware");

const app = express();

/*
    Middle Converts JSON Body To JavaScript(JS) Object
*/
app.use(express.json());

/*
    Base Routes
*/
app.get('/', (req, res) => {
    res.send('Api Running Successfully....');
});

// User Routes.
app.use("/api/users", userRoutes);

// Error Middleware
app.use(errorHandler);

module.exports = app;