import { LoginForm } from "@/components/LoginForm";


const SigninPage = () => {
    return (
        <div className="flex flex-col min-h-svh w-full items-center justify-center p-6 md:p-10">
          <h3 className="text-4xl text-center my-10">Welcome Back ! <br /> Login to your account</h3>
        <div className="w-full max-w-sm">
          <LoginForm />
        </div>
      </div>
    );
};

export default SigninPage;