import mediaModel from "../models/media.model.js";
import UploadFile from "../services/storage.service.js";

async function createVideo(req, res) {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: 'Video is required'
            })
        }

        const result = await UploadFile(
            req.file.buffer,
            req.file.originalname
        )

        const media = await mediaModel.create({
            video: result.url,
            caption: req.body.caption,
              user: req.user._id
        })

        return res.status(201).json({
            message: 'Video uploaded successfully',
            media
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: error.message
        })
    }
}


async function getMedia(req,res){
  const post = await mediaModel.find()
    return res.status(200).json({
        message:"post fetched successfully",
        post
    })
}


export default {createVideo,getMedia}