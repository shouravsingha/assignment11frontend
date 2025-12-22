import axios from "axios";



const axiosInstance = axios.create({
    baseURL: 'https://assignment11backend.vercel.app'
})

const useAxios = () => {
    return axiosInstance;  
}
export default useAxios;