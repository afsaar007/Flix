import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema({
    video: {
        type: String,
        required: true
    },

    caption: {
        type: String
    },
    user:{
         type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
  

}, { timestamps: true });

const mediaModel = mongoose.model('media', mediaSchema);

export default mediaModel;