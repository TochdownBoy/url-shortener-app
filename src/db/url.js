import mongoose from "mongoose";

const Url = new mongoose.Schema({
    shortCode: { type: String, required: true },
    originalUrl: { type: String, required: true },
    accessCount: { type: Number, required: true },
}, { timestamps: true }); //for created/updated ddate

export default mongoose.model('Url', Url);