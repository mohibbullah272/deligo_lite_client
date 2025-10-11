import { Loader } from "lucide-react";


const loading = () => {
    return (
        <div className="flex flex-col justify-center items-center min-h-screen">
         <p className="text-primary animate-spin text-4xl"><Loader></Loader></p>
        </div>
    );
};

export default loading;