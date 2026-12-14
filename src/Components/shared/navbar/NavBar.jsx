import React from 'react';
import { Link, NavLink } from 'react-router';

const NavBar = () => {

    const links = (
        <>
            <li>
                <NavLink to={"/"} className={({ isActive }) => `font-semibold mr-1 ${isActive ? "text-green-500 border-green-500 border-1 bg-transparent" : ""}`}>Home</NavLink>
            </li>
            <li>
                <NavLink to={"/books"} className={({ isActive }) => `font-semibold mr-1 ${isActive ? "text-green-500 border-green-500 border-1 bg-transparent" : ""}`}>Listed Books</NavLink>
            </li>
            <li>
                <NavLink to={"/page-to-read"} className={({ isActive }) => `font-semibold mr-1 ${isActive ? "text-green-500 border-green-500 border-1 bg-transparent" : ""}`}>Page to Read</NavLink>
            </li>
        </>
    )

    return (
        <div>
            <nav className='bg-base-100 shadow-sm'>
                <div className="navbar container mx-auto">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={-1}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {links}
                            </ul>
                        </div>
                        <h2 className="text-2xl font-extrabold tracking-tight">
                            Book<span className="text-[#3cd624]">Vibe</span>
                        </h2>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {links}
                        </ul>
                    </div>
                    <div className="navbar-end gap-2 sm:gap-4">
                        <button className="btn btn-success text-white btn-sm sm:btn-md">
                            Sign In
                        </button>
                        <button className="btn btn-accent text-white btn-sm sm:btn-md">
                            Sign Up
                        </button>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default NavBar;