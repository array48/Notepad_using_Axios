import axios from "axios";


const api = axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
});

export const Getdata=()=>{
    return api.get("/posts");
}

export const Deletedata=(id)=>{
    return api.delete(`/posts/${id}`)
}

export const Adddata=(post)=>{
    return api.post("/posts",post)
}
export const UpdateeData=(post,id)=>{
    return api.put(`/posts/${id}`,post);
}