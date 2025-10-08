import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Content from '../Components/Content';
import { Outlet } from 'react-router';

const Main_layout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Main_layout;