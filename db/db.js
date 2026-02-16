// gautamkumuda_db_user
// fZrRJwEnPIdbVn6D

const mangoose = require("mongoose");

const DB_URL = "mongodb+srv://gautamkumuda_db_user:fZrRJwEnPIdbVn6D@cluster0.gw2lyjg.mongodb.net/"

const connectToDatabase = async () => {
    try {
        await mangoose.connect(DB_URL);
        console.log("Database is connected");
    } catch (error) {
        console.log('database connection error is', error);
        console.log("Database connection erroris", error.message);
    }
}
module.exports = connectToDatabase;