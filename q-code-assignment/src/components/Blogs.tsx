import { NavLink } from "react-router";
import { useBlogs } from "../context/BlogContext"
import { useEffect } from "react";
import ImageNotFound from '../assets/image-unavailable.png'
import { formatDate } from "../utils/converter";

const Blogs = () => {

    const {
        loading,
        blogs,
        error,
        handleBlogFetching  
    }  = useBlogs();
    
    if(loading)
        return <>
            <h2>Loading Blogs...</h2>
        </>

    else if(error){
        return (
            <>
                <p>Error : {error}</p>
                <button
                    onClick={handleBlogFetching}
                >Retry</button>
            </>
        )
    }

    // call the blogs api after component mount
    useEffect( ()=> {
        if(!blogs)
            handleBlogFetching();  
    },[]);


    return (
        <>
            <p>Latest Posts</p>
            <div className="blog">
                { 
                    
                    blogs?.map( (item,index) => { 
                            return (
                                <>
                                    
                                    <NavLink 
                                        to={`/blogs/${index}`} 
                                        key={index}
                                    >
                                        <div className="blog-item">
                                            <span>{formatDate(item.publishedAt || '')}</span>
                                            <img 
                                                src={item.urlToImage ?? ImageNotFound} 
                                                alt={item.title ?? 'blog-image'+index}
                                                onError={ (e) => {
                                                    e.currentTarget.src = ImageNotFound
                                                }}
                                                loading="lazy"
                                            />
                                            <p>{ item.title}</p>
                                        </div>    
                                            
                                    </NavLink>
                                </>
                            )
                        }
                    )
                }
            </div>
        </>
        
    )
}

export default Blogs