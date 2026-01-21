import { NavLink, useParams } from "react-router"
import { useBlogs } from "../context/BlogContext";
import { useEffect, useState } from "react";
import type { BlogItem } from "../types/blog-type";
import ImageNotFound from '../assets/image-unavailable.png'
import { formatDate } from "../utils/converter";

const BlogDetail = () => {
    const { id } = useParams();

    const {
        loading,
        blogs,
        getClickedBlog,
        error,
        handleBlogFetching  
    }  = useBlogs();
        
        if(loading)
            return <>
                <h2>Loading Blog...</h2>
            </>
    
        if(error){
            return (
                <>
                    <p>Error : {error}</p>
                    <button
                        onClick={handleBlogFetching}
                    >Retry</button>
                </>
            )
        }

        if(!id){
            return <>
                <h1>Blog Unavailable</h1>
            </>
        }

        const [currentBlog,setCurrentBlog] = useState<BlogItem | null>(null);
    
        // call the blogs api after component mount
        useEffect( ()=> {
            if(!blogs){
                handleBlogFetching();
                setCurrentBlog(getClickedBlog(id));
            }
            else{
                setCurrentBlog(getClickedBlog(id));
            }
        },[]);

    return (
        <div className="blog-detail">
            <div>
                <NavLink to='/'>Back To Home</NavLink>

                <div>
                    <h1>{currentBlog?.title}</h1>
                    <span>{formatDate(currentBlog?.publishedAt || '')}</span>
                    <img 
                        src={currentBlog?.urlToImage ?? ImageNotFound} 
                        alt={currentBlog?.title ?? 'blog-image'}
                        onError={ (e) => {
                            e.currentTarget.src = ImageNotFound
                        }}
                        loading="lazy"
                    />
                    <p>{currentBlog?.description}</p>
                </div>

            </div>
        </div>
  )
}

export default BlogDetail