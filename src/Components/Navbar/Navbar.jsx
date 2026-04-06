import React from 'react';
import "./Navbar.css";
import Logo from "../Logo/Logo.jsx";
import { Search, BellRing, Menu } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
    return (
        <nav className='navbar'>
            <Logo></Logo>
            <div className="search-bar">
                <input type="text" placeholder='Search Histroy' />
                <div className="icon-wrapper">
                    <Search></Search>
                </div>
            </div>
            <div className="user">
                <div className="icon-wrapper">
                    <BellRing></BellRing>
                </div>
                <div className="profile">
                    <img src="./src/assets/Ellipse259.png" alt="profile" />
                </div>
                <div className="rounded-icon-btn menu-btn" onClick={onMenuClick}>
                    <Menu></Menu>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;
