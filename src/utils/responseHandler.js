/*
    Resuable response handler for sending consistent responses to the client.
    Response Utility (Optional Industry Practice)
*/

const sendResponse = (
    res,
    statusCode,
    success,
    message,
    data = null,
) => {
    res.status(statusCode).json({
        success,
        message,
        data
    });
}

module.exports = sendResponse;