
import { SignupForm } from "@/components/SignupForm";


const SigninPage = () => {
    return (
        <div className="flex flex-col min-h-svh w-full items-center justify-center p-6 md:p-10">
          <h3 className="text-4xl text-center my-10">Create Account</h3>
        <div className="w-full max-w-sm">
       <SignupForm></SignupForm>
        </div>
      </div>
    );
};

export default SigninPage;