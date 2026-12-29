import React, { useState, useEffect } from 'react'

const SplashScreen = () => {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length === 3 ? '' : prev + '.')
    }, 400)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-black text-white flex justify-center items-center">

      <h1 className="text-4xl font-bold">
        Flix<span className="text-red-500 inline-block w-10 text-left">{dots}</span>
      </h1>

    </div>
  )
}

export default SplashScreen
