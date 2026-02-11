const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        const connect = await mongoose.connect(process.env.CONNECTON_STRING);
        console.log(`Database connected: ${connect.connection.host}, ${connect.connection.name}`);
    } catch (e) {
        console.log(e.message);
        process.exit(1);
    }
}

module.exports = connectDb;