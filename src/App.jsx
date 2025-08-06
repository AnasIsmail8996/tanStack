import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router';
import MainLayout from './components/Layout/MainLayout';
import Home from './Pages/Home';
import FetchOld from './Pages/FetchOld';
import FetchRq from './Pages/FetchRq';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import FetchRqUnique from './components/Layout/UI/FetchRqUnique';
import InfiniteScroll from './Pages/InfiniteScroll';
const router= createBrowserRouter([
  {
    path:'/',
    element:<MainLayout/>,
    children:[
      {
         path:'/',
    element:<Home />,
      },
      {
         path:'/trad',
    element:<FetchOld/>,
      },
      {
         path:'/rq',
    element:<FetchRq />,
      },
      {
         path:'/FetchRqUnique/:id',
    element:<FetchRqUnique />,
      },
      {
         path:'/infiniteScroll',
    element:<InfiniteScroll />,
      },

    ]

  }


])


const App = () => {


  const queryClient= new QueryClient()
return(
<>
<QueryClientProvider client={queryClient}>
  <RouterProvider router={router}></RouterProvider>
     <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
</>
) 

}

export default App;