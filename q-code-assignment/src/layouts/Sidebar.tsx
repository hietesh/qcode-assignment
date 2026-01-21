import { NavLink } from "react-router"
import {routeConfig} from "../routes/router";
import brandIcon from "../assets/capital-mind.png";

const Sidebar = () => {

    const getImage = (icon : string) : string => {
        return new URL(`../assets/${icon}.svg`,import.meta.url).href;
    }

    const routeList = routeConfig ?? [];

    return (
        <section className="sidebar">
            <NavLink to='/'>
                <img src={brandIcon} alt="brand-icon"></img>
            </NavLink>
            <nav>
                {   
                    routeList.map( (route) => (
                        route.children && route.children.map( (child) => {
                            return (
                                <NavLink to={child.path ?? '/'} key={child.handle.title}>
                                    <img 
                                        src={getImage(child.handle.icon)} 
                                        alt={child.handle.title.toLowerCase()} 
                                    />
                                    <span>{child.handle.title}</span>
                                </NavLink>
                            )
                        }) 
                    ))
                }
            </nav>
        </section>
  )
}

export default Sidebar