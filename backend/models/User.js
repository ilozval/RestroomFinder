import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    wheelchairAccessible: { type: Boolean, default: false },
    babyChangingStation: { type: Boolean, default: false }
});

export default mongoose.model("User", UserSchema);
