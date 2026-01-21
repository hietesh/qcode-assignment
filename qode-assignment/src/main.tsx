// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router';
import router from "./routes/router";
import { BlogProvider } from './context/BlogContext';

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  //   <RouterProvider router={router}/>
  // </StrictMode>
  <BlogProvider>
    <RouterProvider router={router}/>
  </BlogProvider>
)
