import Navbar from "@/components/shared/Navbar";
import { ReactNode } from "react";


const CommonLayout = ({children}:{
    children:ReactNode
}) => {
    return (
        <div>
            <Navbar></Navbar>
     <main className="flex flex-col min-h-dvh ">{children}</main>
        </div>
    );
};

export default CommonLayout;