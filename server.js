require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');

// Connect MongoDB
connectDB();
const PORT = process.env.PORT || 5000;

/*
    Listen To Server or start the server.
*/
app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});
