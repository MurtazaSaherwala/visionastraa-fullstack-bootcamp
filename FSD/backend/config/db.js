const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//     name : String,
//     email : String
// });

// const User = mongoose.model("User", userSchema);

// await User.create({name: "Murtaza", email : "test@email.com"})

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("Database Connection failed", error.message);
        process.exit(1)
    }
}

module.exports = connectDB;
