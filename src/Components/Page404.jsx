import { Link } from "react-router";

const Page404 = () => {
    return (
        <div className="h-auto bg-gradient from-blue-500 to-orange-500 flex items-center justify-center px-4">
            <div className="max-w-lg w-full text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-red-500">404</h1>
                    <div className="h-1.5 w-24 bg-amber-500 mx-auto my-5 rounded-full"></div>                    
                </div>

                <h2 className="text-3xl font-bold text-blue-700 mb-4">صفحه مورد نظر یافت نشد!!!</h2>
                <p className="text-gray-600 mb-8">متاسفانه صفحه ای که به دنبال آن هستید وجود ندارد یا حذف شده است</p>

                <div className="relative mb-18">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-gradient from-green-500 to-orange-500 px-4 text-lg text-gray-500">یا</span>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/" className="px-6 py-3 bg-amber-800 text-white font-medium rounded-lg shadow-md hover:bg-green-800
                    transition-colors duration-300 no-underline">
                        بازگشت به خانه
                    </Link>
                    <Link to="/users" className="px-6 py-3 bg-sky-700 text-white font-medium rounded-md hover:bg-amber-500
                    transition-colors duration-300 no-underline border border-amber-900">
                        مشاهده کاربران
                    </Link>
                </div>
            </div>            
        </div>
    );
};

export default Page404;