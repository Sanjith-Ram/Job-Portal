import axios from "axios";

const instance = axios.create({
    baseURL: "https://job-portal-backend-kecn.onrender.com/api",
    withCredentials:true
})

export default instance


// baseURL:"http://localhost:3000/api",
