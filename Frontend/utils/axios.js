import axios from 'axios'

const api = axios.create({
    // baseUrl: import.meta.env.VITE_SERVER_URL,
    // baseUrl: 'http://localhost:8000/',
    withCredentials: true
})

export default api