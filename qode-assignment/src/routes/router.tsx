import { createBrowserRouter, type RouteObject } from "react-router";

import { lazy } from "react";

const App = lazy(() => import("../App"));
const Home = lazy(() => import("../views/Home"));
const Portfolio = lazy(() => import("../views/PortFolio"));
const BlogDetail = lazy(() => import("../components/BlogDetail"));


export const routeConfig : RouteObject [] = [
    {
        path : '/',
        element : <App/>,
        children : [
            {
                index: true, 
                element : (
                    <Home />
                ),
                handle: { 
                    title: "Home", 
                    label: "Home", 
                    icon: "home" 
                },
            },
            {
                path : 'portfolio',
                element : <Portfolio/>,
                handle: { 
                    title: "Portfolio", 
                    label: "Portfolio", 
                    icon: "portfolio" 
                },
            }
        ],
    },
    {
        path : '/blogs/:id',
        element : (
            <BlogDetail/>
        )
    }
]


const routes = createBrowserRouter(routeConfig)

export default routes;
