import mongoose from "mongoose";

const Url = new mongoose.Schema({
    shortCode: { type: String, required: true },
    originalUrl: { type: String, required: true }
});

export default mongoose.model('Url', Url);