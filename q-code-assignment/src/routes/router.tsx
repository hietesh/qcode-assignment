import { createBrowserRouter, type RouteObject } from "react-router";
import App from "../App";
import Home from "../views/Home";
import Portfolio from "../views/PortFolio";
import BlogDetail from "../components/BlogDetail";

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
