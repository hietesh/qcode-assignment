export type BlogItem = {
    author : string | null;
    title : string | null;
    description : string | null;
    urlToImage : string | null;
    publishedAt : string | null;
}


export type BlogContextType = {
    blogs : BlogItem[] | null;
    loading : boolean;
    error : string | null;
    handleBlogFetching : () => Promise<void>;
    getClickedBlog : (id : string) => BlogItem | null;
}