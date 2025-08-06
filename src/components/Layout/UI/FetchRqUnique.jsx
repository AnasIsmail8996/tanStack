import { useQuery } from '@tanstack/react-query';
import React from 'react'

import { uniqueIDdata} from '../../Api/Api'
import { NavLink, useParams } from 'react-router';
const FetchRqUnique = () => {
const {id}=useParams()

const {data, isLoading, isError, error}=useQuery({
   queryKey: ["posts", id],
   queryFn:()=> uniqueIDdata(id),
})
 
if (isLoading) return (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
    <div className="spinner-border text-info" role="status"></div>
  </div>
);
   
   if(isError) return <p> Error : {error.message || "Something Went Wrong!"}</p>

    return (
    <>
<div className="container mt-4">
  <div className="card shadow-sm border-0" style={{ maxWidth: "500px", margin: "auto" }}>
    <div className="card-body">
      <h5 className="card-title text-primary">Post #{data?.id}</h5>
      <h6 className="card-subtitle mb-3 text-muted">{data?.title}</h6>
      <p className="card-text">{data?.body}</p>
      <button className="btn btn-info text-white px-4">Read More</button>
      <NavLink to={`/rq`}>
      <button className="btn btn-danger text-white px-5 m-3">Go Back</button>
      </NavLink>
    </div>
  </div>
</div>

    </>
  )
}

export default FetchRqUnique;