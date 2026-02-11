import React from 'react';
import Navbar from '../ui/Navbar';
import Footer from '../ui/Footer';

const CommonLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <div>
             <Navbar></Navbar>
             {children}
             <Footer></Footer>
        </div>
    );
};

export default CommonLayout;