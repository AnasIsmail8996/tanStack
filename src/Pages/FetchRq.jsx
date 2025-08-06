import { NavLink } from 'react-router';
import { deletePost, postData, updatePost } from '../components/Api/Api';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
const FetchRq = () => {
  const[pageNumber, setPageNumber]=useState(0);
    const queryClient= useQueryClient()
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["posts", pageNumber],
    queryFn: ()=> postData(pageNumber),
    // staleTime:1000000,
    // placeholderData:keepPreviousData,
  });

  // crud 
   const deleteMutation= useMutation({
    mutationFn:(id)=> deletePost(id),
    onSuccess:(data, id)=>{
      queryClient.setQueryData( ["posts", pageNumber], (currEle) => {
      return currEle?.filter( (deleteId) => deleteId.id !== id)
      })   
    }

  })
  // // updated
  //  const updateMutation= useMutation({
  //   mutationFn:(id)=> updatePost(id),
  //   onSuccess:(apiData, apiId)=>{
  //     queryClient.setQueryData( ["posts", pageNumber], (updatedData) => {
  //     return updatedData?.map( (updatedId) =>{
  //       return updatedId.id === apiId ? {...updatedId, title: apiData.data.title} : updatedId;
  //     })
  //     })   
  //   }

  // })
const updateMutation = useMutation({
  mutationFn: (id) => updatePost(id),
  onSuccess: (data, id) => {
    queryClient.setQueryData(["posts", pageNumber], (oldPosts) => {
      if (!oldPosts) return oldPosts; 
      return oldPosts.map((post) =>
        post.id === id ? { ...post, title: data.data.title } : post
      );
    });
  },
});
  if (isLoading) return (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
    <div className="spinner-border text-info" role="status"></div>
  </div>
);
   
   if(isError) return <p> Error : {error.message || "Something Went Wrong!"}</p>
  return (
    <>
<div className="container mt-4">
  <div className="row g-4">
    {data?.map((currEle) => {
      const { id, title, body } = currEle;
      return (
        <div className="col-md-4" key={id}>
      
            <div className="card shadow-sm h-100 border-0 " >
              <div className="card-body">
                <h5 className="card-title text-primary">{id}</h5>
                <h5 className="card-title text-primary">{title}</h5>
                <p className="card-text text-muted">
                  {body.length > 80 ? body.substring(0, 80) + "..." : body}
                </p>
                    <NavLink 
            to={`/FetchRqUnique/${id}`} 
            className="text-decoration-none"
          >
                <span className="btn btn-info text-white">Read More</span>
          </NavLink>
             
              </div>
          <button className='btn btn-danger' onClick={()=> deleteMutation.mutate(id)} >Delete</button>
          <button className='btn btn-success' onClick={()=> updateMutation.mutate(id)} >Update</button>
            </div>
        </div>
      );
    })}
  </div>

  <div className='d-flex  flex-row justify-content-between align-content-center m-5'>
    <button disabled={pageNumber === 0 ? true : false} onClick={()=> setPageNumber((prev)=>  prev - 2)}>Previous</button>
    <p>{(pageNumber / 2) + 1}</p>
    <button  disabled={pageNumber === 10 ? true : false} onClick={()=> setPageNumber((prev)=>  prev + 2)}>next</button>
  </div>


</div>



    </>
  )
}

export default FetchRq;