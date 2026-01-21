import { createContext, useContext, useState, type ReactNode } from "react";
import type { BlogContextType, BlogItem } from "../types/blog-type";




const BlogContext = createContext<BlogContextType | undefined>(undefined);


export const BlogProvider = ( { children } : { children : ReactNode }) => {

    const errorMessage = "Unable to Fetch Blogs , Try Again";

    const [ blogs, setBlogs] = useState<BlogItem[] | null>(null);

    const [loading,setLoading] = useState<boolean>(false);
    
    const [error,setError] = useState<string | null>(null);


    const handleBlogFetching = async () : Promise<void> => {
        try{
            setLoading(true);
            const response = await fetch("https://saurav.tech/NewsAPI/top-headlines/category/business/in.json"); 
            if(response.ok){
                const json = await response.json();
                if(json.status === 'ok'){
                    const data : BlogItem[] = json.articles;
                    setBlogs(data);
                }
                else{
                    setError(errorMessage);
                }
            }
            else{
                setError(errorMessage);
            }
        }
        catch(err : any){
            setError(errorMessage+" "+err);
        }
        finally{
            setLoading(false);
        }
    }

    const getClickedBlog = (id : string) : BlogItem | null => {
        if(!blogs) return null;
        
        const idNum = Number(id);

        if(isNaN(idNum)){
            return null;
        }
        else{
            return blogs[idNum] ? blogs[idNum] : null;
        }
        
    }

    // Calls it Automatically 

    // useEffect( ()=> {
    //     handleBlogFetching();
    // } , [])


    return ( 
        <BlogContext.Provider value={
            { 
                blogs,
                loading,
                error, 
                handleBlogFetching,
                getClickedBlog 
            }
        }>
            {children}
        </BlogContext.Provider> 
    )
}

export const useBlogs = () : BlogContextType => {
    const context = useContext(BlogContext);

    if(!context){
        throw new Error('Invalid Context');
    }
    
    return context;
}