// import { useState } from "react";
import Users from "./Users";
import Posts from "./Posts";
import { Navigate, NavLink, Route, Routes, useNavigate } from "react-router";
import AddUser from "../Components/AddUser";
import UserDetails from "./UserDetails";
import Page404 from "../Components/Page404";

const PersonalHook = () => {

    // const [page, setPage] = useState("users");

    const navigate = useNavigate()

    const handleSomeAction = () => {
        //Do SomeThing...
        navigate("/users")
    }

    const gotoPostsPage = false

    return (
        <div className="h-auto bg-gradient from-blue-200 to-indigo-200 p-6">
            {gotoPostsPage ? (<Navigate to={"/posts"}/>) : null}
            <div className="max-w-4xl mx-auto bg-gray-500 rounded shadow-md overflow-hidden">
                <div className="p-6">
                    <h1 className="text-3xl font-bold text-center text-green-600 mb-6">Personal Hook</h1>
                    <div className="flex justify-center mb-8 gap-4">
                        <NavLink to="/users"
                            className={({ isActive }) => `p-2 rounded ${isActive ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-orange-500"}`}
                        >Users</NavLink>

                        <NavLink to="/posts"
                            className={({ isActive }) => `p-2 rounded ${isActive ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-orange-500"}`}
                        >Posts</NavLink>
                    </div>

                    <div className="bg-sky-500 rounded p-4">
                        {/* {page === "users" && <Users/>}
                            {page === "posts" && <Posts/>} */}
                        <h1 className="text-center text-green-800">Welcome To Site</h1>
                        <button 
                        onClick={handleSomeAction}
                        className="bg-amber-700 hover:bg-indigo-700 text-white py-2 px-4 rounded">
                            انجام عملیات و ری دایرکت
                        </button>
                        <Routes>
                            <Route path="/users" element={<Users/>}>
                                <Route path="add-user" element={<AddUser/>}/>
                                <Route path="user-details/:userId" element={<UserDetails/>}/>
                            </Route>
                            <Route path="/posts" element={<Posts/>} />
                            <Route path="/" element={<Navigate to={"/users"}/>}/>
                            <Route path="*" element={<Page404/>}/>
                        </Routes>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalHook;