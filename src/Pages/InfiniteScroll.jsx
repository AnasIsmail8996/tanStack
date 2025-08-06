import { useInfiniteQuery,  } from '@tanstack/react-query';
import React, { useEffect } from 'react'
import { fetchUsers } from '../components/Api/Api';
import { useInView} from 'react-intersection-observer'
const InfiniteScroll = () => {
  const {data, hasNextPage, fetchNextPage, status, error, isFetchingNextPage}=  useInfiniteQuery({
        queryKey: ["users"],
        queryFn:fetchUsers,
        getNextPageParam:(lastPage, allPages)=>{
           console.log('lastPage',lastPage, allPages);
         return lastPage.length === 10 ? allPages.length + 1 : undefined;  
        }
    })
    console.log(data);
    
  //  const handleScroll=()=>{
  //   const bottom= window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1; 

  //   if(bottom && hasNextPage){
  //   fetchNextPage()
  //   }
  //  }

    // useEffect(()=>{
    //   // window.addEventListener('scroll', handleScroll);
    //   // return ()=> window.removeEventListener('scroll', handleScroll)
    // }, [hasNextPage]);

    const {ref, inView}= useInView({
    threshold:1,

    })

        useEffect(()=>{
    if(inView && hasNextPage){
       fetchNextPage()
    }
     }, [fetchNextPage, inView, hasNextPage]);


    if (status === "loading") return (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
    <div className="spinner-border text-info" role="status"></div>
  </div>
);
   
   if(status === "error") return <p> Error : {error.message || "Something Went Wrong!"}</p>
  return (
    <>
   <h1 className="mb-4 text-center">Scrolling Cards Data</h1>

<div className="container">
  <div className="row g-4">
    {data?.pages?.map((page, index) =>
      page.map((user) => (
        <div className="col-md-4 col-sm-6" key={`${index}-${user.id}`}>
          <div className="card shadow-sm h-100">
            <img
              src={user.avatar_url}
              className="card-img-top"
              alt={user.login}
              style={{ objectFit: "cover", height: "200px" }}
            />
            <div className="card-body">
              <h5 className="card-title">{user.login}</h5>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                View Profile
              </a>
            </div>
          </div>
        </div>
      ))
    )}
  </div>

<div ref={ref}>
  {  isFetchingNextPage &&  <div>Loading More.... </div>}
</div>

  
</div>

    
    </>
  )
}

export default InfiniteScroll;