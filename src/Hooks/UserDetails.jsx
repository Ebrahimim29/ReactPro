import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";

const UserDetails = () => {

    const { userId } = useParams();
    // console.log(userId);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const location = useLocation();
    console.log(location);
    

    useEffect(() => {
        setLoading(true)
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((res) => {
                if (!res.ok) throw new Error("خطا در دریافت اطلاعات کاربر");
                return res.json();
            })
            .then((data) => {
                setUser(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [userId]);

    if (loading)
        return (
            <div className="flex justify-center items-center min-h-[300px]">
                <span className="text-blue-600 text-lg font-medium">
                    در حال دریافت اطلاعات کاربر....
                </span>
            </div>
        )
    if (error)
        return (
            <div className="bg-red-300 text-red-600 p-4 rounded-lg text-center">
                خطا: {error}
                <Link to="/users" className="block mt-4 text-blue-600 hover:underline">
                    بازگشت به لیست کاربران
                </Link>
            </div>
        );

    if (!user) return null;

    const initials = user.name
        .split(' ')
        .map(part => part[0])
        .join('')
        .toUpperCase();

    return (
        <div className="fixed w-full h-auto left-0 top-0 z-20 bg-black/50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
                <div className="flex items-center mb-6">
                    <div className="w-20 h-20 bg-amber-700 rounded-full flex items-center justify-center overflow-hidden mr-4">
                        <span className="text-white text-3xl font-bold">{initials}</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                        <p className="text-gray-600">{user.company.name}</p>
                    </div>
                </div>

                <div className="border-t border-gray-400 pt-4">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">Personal Information</h3>
                    <div className="flex items-center">
                        <span className="w-24 text-emerald-800">FirstName:</span>
                        <span className="font-medium">{user.name}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-green-600">LastName:</span>
                        <span className="font-medium">{user.username}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-blue-500">Email:</span>
                        <span className="font-medium">{user.email}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-amber-500">Telphone:</span>
                        <span className="font-medium">{user.phone}</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-24 text-amber-500">WebSite:</span>
                        <span className="font-medium">{user.website}</span>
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

    );
};

export default UserDetails;