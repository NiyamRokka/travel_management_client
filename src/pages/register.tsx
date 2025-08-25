import { Link } from "react-router";
import RegisterForm from "../components/forms/register.form";


const Signup = () => {
  return (
    <main className="min-h-full w-full flex justify-center items-center tracking-wider p-3">
      <div className="border border-emerald-300  p-8 w-[min(500px,100%)] min-h-[400px] rounded-md shadow-sm shadow-gray-300">
        <h1 className="text-2xl font-bold text-emerald-500 text-center">
        Sign Up
        </h1>

        {/* login form */}
        <RegisterForm/>

        {/* link to sign up page */}
        <div className="mt-4">
          <p className="text-[14px] text-center">
            Already have an account ?{" "}
             <Link to={'/login'}>
            <span className="text-emerald-500">Log In</span>
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Signup;