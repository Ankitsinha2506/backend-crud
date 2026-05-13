/*
    * This file contains a utility function to handle API responses in a consistent manner.
    * It allows you to send structured responses with a standard format, including success status, message, and optional data.
    * This is an optional industry practice to improve code maintainability and readability by centralizing response handling logic.
    * By using this utility, you can ensure that all API responses follow a consistent structure, making it easier for clients to parse and understand the responses from your API.
*/

const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: err.message
    });
}

module.exports = errorHandler;