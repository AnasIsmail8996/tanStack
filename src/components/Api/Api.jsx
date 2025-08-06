import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const postData = async (pageNumber) => {
  const res = await api.get(`/posts?_start=${pageNumber}&_limit=3`);
  return res.status === 200 ? res.data : [];
};

// unique id 

export const uniqueIDdata = async (id) => {
  try {
    const res = await api.get(`/posts/${id}`);
    console.log(res.data);
    return res.status === 200 ? res.data : null;
  } catch (error) {
    console.log(error.message);
    throw error; 
  }
};


// deletePost(id)\\

export const deletePost=async(id)=>{
  return await api.delete(`/posts/${id}`)
}
// update Post
export const updatePost = async (id) => {
  return await api.patch(`/posts/${id}`, { title: "I have Updated  this Card New Data " });
}


export const fetchUsers = async ({ pageParam = 1 }) => {
  try {
    const res = await axios.get(
      `https://api.github.com/users?per_page=10&page=${pageParam}`
    );
    console.log(res, 'infinite');
    return res.data;
  } catch (error) {
    console.log(error.message);
    throw error; 
  }
};
