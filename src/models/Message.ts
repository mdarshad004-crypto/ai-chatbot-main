import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true,
    },
    role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    emotion: {
        type: String,
        enum: ['stressed', 'confused', 'anxious', 'lost', 'motivated', null],
        default: null,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Message || mongoose.model('Message', MessageSchema);
