const mongoose = require("mongoose");


const mongoDB = async () => {

    try {
        
        await mongoose.connect(process.env.DB_MONGO);

        console.log("conexión exitosa a mongo...");

    } catch (error) {
        console.log("Error al conectarse a mongo "+ error.message);
    }
}

module.exports = mongoDB;