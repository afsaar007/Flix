import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import SplashScreen from './SplashScreen'

import {
  User,
  Home,
  PlusSquare,
  Heart,
  MessageCircle,
  Bookmark
} from 'lucide-react'

const Homes = () => {

  const [posts, setPosts] = useState([])
  const [loading ,setLoading]=useState(true)

  useEffect(() => {

    const getPost = async () => {
      try {

        const [res] = await Promise.all([
            axios.get (`${import.meta.env.VITE_API_BASE_URL}/api/media`,
              { withCredentials:true}
            ),
            new Promise((resolve)=> setTimeout(resolve,3000))
        ])
          
        console.log("API Response:", res.data)

        setPosts(res.data.post || [])
      } catch (err) {
        console.log('Error:', err.response?.data || err.message)
      }finally{
        setLoading(false)
      }
    }

    getPost()

  }, [])
  
// if(loading){
//   return <SplashScreen/>
// }
  return (
    <div className="min-h-screen flex justify-center bg-black text-white">
        {loading && <SplashScreen/>}
      <div className="relative w-full max-w-md h-screen bg-black">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-30 p-5 flex justify-between">
          <h1 className="text-2xl font-bold">FlickVerse</h1>
          <span className="font-semibold">For You</span>
        </div>

        {/* Reels Scroll Container */}
        <div className="h-screen overflow-y-scroll snap-y snap-mandatory">

          {posts.map((post) => (

            <div
              key={post._id}
              className="relative w-full h-screen shrink-0 snap-start"
            >

              {/* Reel Video */}
              <video
                src={post.video}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/20 pointer-events-none" />

              {/* Actions */}
              <div className="absolute right-3 bottom-24 z-10 flex flex-col items-center gap-6">

                <div className="flex flex-col items-center">
                  <Heart size={30} />
                  <span className="text-xs">0</span>
                </div>

                <div className="flex flex-col items-center">
                  <MessageCircle size={30} />
                  <span className="text-xs">245</span>
                </div>

                <div className="flex flex-col items-center">
                  <Bookmark size={28} />
                  <span className="text-xs">Save</span>
                </div>

              </div>

              {/* User Details */}
              <div className="absolute bottom-20 left-4 z-10">

                <h2 className="font-bold">
                  @{post.user?.fullName || 'User'}
                </h2>

                <p className="text-sm mt-2">
                  {post.caption}
                </p>

              </div>

            </div>

          ))}

          {posts.length === 0 && (
            <div className="h-full flex items-center justify-center">
              No videos uploaded yet.
            </div>
          )}

        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-black flex justify-around items-center py-4">

         <Link to='/Home'><Home size={25} /> </Link>
          <Link to="/create">
            <PlusSquare size={25} />
          </Link>

         <Link to='/profile'><User size={25} /> </Link>

        </div>

      </div>
    </div>
  )
}

export default Homes
