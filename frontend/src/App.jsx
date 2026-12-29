import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/auth/user/profile`,
          { withCredentials: true }
        )

        setUser(res.data.user)

      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <>
      {user ? <Home /> : <Login />}
    </>
  )
}

export default App