import axios from 'axios'
import { useCallback, useContext, useEffect, useState } from 'react'
import { GlobleContext } from '../../globleContext'
import { useNavigate } from 'react-router-dom'

const useGetMeUser = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState([])
  const { token, loading } = useContext(GlobleContext)

  const pageLoad = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:9000/api/auth/v2/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      setUserData(res.data.data.user)
    } catch (error) {
      console.error(error)
    }
  }, [token])


  useEffect(() => {
    if (loading) {
      return <h1>.....Loading</h1>
    }
    if (!token) {
      navigate('/')
    }
    else {
      pageLoad()
    }
  }, [token, pageLoad, userData])







  return { userData, pageLoad, loading }
}

export default useGetMeUser