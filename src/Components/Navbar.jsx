import { Link, NavLink } from 'react-router';
import git_logo from '../assets/git-logo.png'
import icon from '../assets/logo.png'

const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm px-20 max-md:px-7 max-lg:px-10 py-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><NavLink to='/'>Home</NavLink></li>
                        <li><NavLink to='/apps'>Apps</NavLink></li>
                        <li><NavLink to='/installation'>Installation</NavLink></li>
                    </ul>
                </div>
                <Link to='/' className=" flex justify-center items-center cursor-pointer font-bold gap-1"><img width={35} src={icon} alt="" />HERO.IO</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-5">
                    <li><NavLink to='/' className={({ isActive }) =>
                        isActive ? 'bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text  text-transparent border-b-1 border-[#00000083] rounded-none pb-0.5' : 'text-black hover:bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text hover:text-transparent'}>Home</NavLink></li>

                    <li><NavLink to='/apps' className={({ isActive }) =>
                        isActive ? 'bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text  text-transparent border-b-1 border-[#00000083] rounded-none pb-0.5' : 'text-black hover:bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text hover:text-transparent'}>Apps</NavLink></li>

                    <li><NavLink to='/installation' className={({ isActive }) =>
                        isActive ? 'bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text  text-transparent border-b-1 border-[#00000083] rounded-none pb-0.5' : 'text-black hover:bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text hover:text-transparent'}>Installation</NavLink></li>
                </ul>
            </div>
            <div className="navbar-end">
                <a className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white py-3 px-4" href='https://github.com/mdalihasan899'>
                    <img src={git_logo} alt="" /> Contribute</a>
            </div>
        </div>
    );
};

export default Navbar;