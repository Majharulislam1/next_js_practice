import React from 'react';
import Sidebar from '../ui/Sidebar';

const DashBoardLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <div className='flex'>
            <Sidebar></Sidebar>
            {children}
        </div>
    );
};

export default DashBoardLayout;