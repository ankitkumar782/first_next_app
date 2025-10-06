import Link from "next/link";

export default function User() {
    return <>
        <div className="flex flex-col items-center justify-center h-screen ">
            <Link className="block w-40 text-center px-4 py-2 rounded-md bg-gray-600 text-white hover:bg-gray-500 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-red-300 transition" href='/auth/signin'> SIGN IN</Link><br/>
            <Link className="block w-40 text-center px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-500 active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-red-300 transition " href='/auth/signup'> SIGN UP</Link>
        </div>
    </>

}