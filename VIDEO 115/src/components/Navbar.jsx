import React from 'react'
import { NavLink } from 'react-router-dom'
//  Link is the facility so that page will not be reloaded


const Navbar = () => {
    return (
        <div>
            <nav>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/"><li>Home</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/about"><li>About</li></NavLink>
                <NavLink className={(e) => { return e.isActive ? "red" : "" }} to="/login"><li>Login</li></NavLink>
            </nav>
        </div>
    )
}

export default Navbar

/* If we don't want to reload page on clicking home,about,contact us
so that we can change the content of the page without reloading it,in this
case we will use the concept of react router.
command for react router - npm i react-router-dom
*/

