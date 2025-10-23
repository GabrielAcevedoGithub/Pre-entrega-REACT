import { Link } from "react-router-dom"

export const Nav = () => {
    return (
        <nav>    
            <ul>
                <li> <Link to={"/"}> HOME </Link> </li>
                <li> <Link to={"/productos"}> PRODUCTOS </Link> </li>
                <li> <Link to={"/contacto"}> CONTACTANOS </Link> </li>
            </ul>
        </nav>
    )
}       