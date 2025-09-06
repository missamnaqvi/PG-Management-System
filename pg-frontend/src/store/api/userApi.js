import axios from "axios"
import { path } from "../constant/index"

export const fetchTodo = () => {
    return axios.get(path.getTodo)
}
export const fetchNotes = (token) => {
    return axios.get(path.usernote, { token })
}