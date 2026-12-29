import {ImageKit} from '@imagekit/nodejs'

const imagekit = new ImageKit({
    privateKey : process.env.PRIVATE_KEY
})

async function UploadFile (buffer,fileName){
 const result = await imagekit.files.upload({
    file:buffer.toString('base64'),
    fileName: fileName
 })
 return result;
}

export default UploadFile