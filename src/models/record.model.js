import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ["income", "expense"],
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ["salary", "freelance", "food", "rent", "health", "investment", "transportation", "shopping", "utilities", "gift", "other"]
    },
    notes: {
        type: String,
        maxLength: 300
    },
    date: {
        type: Date,
        default: Date.now
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {timestamps: true})

const Record = mongoose.model("Record", recordSchema)

export default Record