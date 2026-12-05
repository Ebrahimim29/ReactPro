import { Link, useParams } from "react-router";

const UserDetails = () => {

    const {userId} = useParams();
    console.log(userId);
    

    return (
        <div className="fixed w-full h-auto left-0 top-0 z-20 bg-black/50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
                <div className="flex items-center mb-6">
                    <div className="w-20 h-20 bg-amber-700 rounded-full flex items-center justify-center overflow-hidden mr-4">
                        <span className="text-white text-3xl font-bold">{userId}</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Mohammad MirEbrahimi</h2>
                        <p className="text-gray-600">HTML,CSS,JS,REACT</p>
                    </div>
                </div>

                <div className="border-t border-gray-400 pt-4">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">Personal Information</h3>
                    <div className="flex items-center">
                        <span className="w-24 text-emerald-800">FirstName:</span>
                        <span className="font-medium">Mohammad</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-green-600">LastName:</span>
                        <span className="font-medium">Mirebrahimi</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-blue-500">Email:</span>
                        <span className="font-medium">Ebrahimim29@gmail.com</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-amber-500">Telphone:</span>
                        <span className="font-medium">09127218192</span>
                    </div>
                </div>

                <div className="border-t border-gray-300 mt-4 pt-4">
                    <h3 className="text-lg font-semibold text-gray-500 mb-3">Details:</h3>
                    <span className="bg-indigo-300 text-indigo-700 px-3 py-1 rounded-full text-sm">HTML</span>
                    <span className="bg-indigo-300 text-indigo-700 px-3 py-1 rounded-full text-sm">CSS</span>
                    <span className="bg-indigo-300 text-indigo-700 px-3 py-1 rounded-full text-sm">JS</span>
                    <span className="bg-indigo-300 text-indigo-700 px-3 py-1 rounded-full text-sm">React</span>
                </div>
            <div className="flex justify-center items-center px-2 pt-10">
                <Link to={"/users"} className="bg-gray-500 rounded py-1 px-2 no-underline text-white">
                    بازگشت
                </Link>
            </div>
            </div>
        </div>
        // بخش 6 پارت 5 دقیقه 7
    );
};

export default UserDetails;