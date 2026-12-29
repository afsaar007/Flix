import React, { useState } from 'react'
import { useNavigate,Link } from 'react-router-dom'
import axios from 'axios'

const Create = () => {

  const navigate = useNavigate()

  const [video, setVideo] = useState(null)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const media = async () => {
    setError('')
    setSuccess('')

    if (!video) {
      setError('Please select a video first')
      return
    }

    try {
      setLoading(true)

      const formData = new FormData()

      formData.append('video', video)
      formData.append('caption', caption)

      const result = await axios.post(
        'http://localhost:3020/api/media/user/createVideo',
        formData,
        {
          withCredentials: true
        }
      )

      console.log('Upload response:', result.data)

      setSuccess('Video uploaded successfully!')

      setVideo(null)
      setCaption('')
        navigate('/Home')
      // Reset file input
      const fileInput = document.getElementById('videoInput')

      if (fileInput) {
        fileInput.value = ''
      }

    } catch (error) {
      console.log('Upload error:', error)

      if (error.response) {
        setError(
          error.response.data?.message || 'Video upload failed'
        )
      } else if (error.request) {
        setError('Server is not responding. Please try again.')
      } else {
        setError(error.message || 'Something went wrong')
      }

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex justify-center px-4 py-10">

      <div className="w-full max-w-lg">

        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-2">
          FlickVerse
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Share your moments with the world
        </p>

        {/* Upload Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-6">
            Create a Video
          </h2>

          {/* Video Input */}
          <label
            htmlFor="videoInput"
            className="block text-sm text-gray-300 mb-2"
          >
            Select Video
          </label>

          <input
            id="videoInput"
            type="file"
            accept="video/*"
            onChange={(e) => {
              setError('')
              setSuccess('')
              setVideo(e.target.files[0] || null)
            }}
            className="w-full bg-gray-800 p-3 rounded-lg mb-5 text-sm"
          />

          {/* Selected File */}
          {video && (
            <div className="bg-gray-800 p-3 rounded-lg mb-5">
              <p className="text-sm text-green-400">
                Selected: {video.name}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                Size: {(video.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
          )}

          {/* Caption */}
          <label
            htmlFor="caption"
            className="block text-sm text-gray-300 mb-2"
          >
            Caption
          </label>

          <textarea
            id="caption"
            placeholder="Write something about your video..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows="3"
            className="w-full bg-gray-800 text-white p-3 rounded-lg outline-none border border-gray-700 focus:border-blue-500 mb-5 resize-none"
          />

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-lg mb-4 text-sm">
              {success}
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={media}
            disabled={!video || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed p-3 rounded-lg font-semibold transition"
          >
            {loading ? 'Uploading...' : 'Upload Video'}
          </button>
           <Link to='/Home'><button className='text-white w-full mt-2'>🔙 Back To Home</button></Link>

        </div>

      </div>
    </div>
  )
}

export default Create
