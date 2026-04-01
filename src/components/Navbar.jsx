import React from 'react'
import './Navbar.css'

const Navbar = () => {
    return (

        <nav>

            <div className="logo">
                <span className='log'>
                    <h1 id='logo-heading'>Task-Planner</h1>
                </span>
            </div>
            
            <ul className="flex">
                <li id='home'>Home</li>
                <li id='tasks'> Your Tasks</li>
            </ul>

        </nav>
    )
}

export default Navbar