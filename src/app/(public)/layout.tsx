import { Footer7 } from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { ReactNode } from "react";


const CommonLayout = ({children}:{
    children:ReactNode
}) => {
    return (
        <div>
            <Navbar></Navbar>
     <main className="flex flex-col min-h-dvh ">{children}</main>
     <Footer7></Footer7>
        </div>
    );
};

export default CommonLayout;