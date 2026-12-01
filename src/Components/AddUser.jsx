const AddUser = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">افزودن کاربر</h2>
            <form className="p-4 rounded-lg shadow-md mb-4">
                <div className="flex flex-col">
                    <label htmlFor="name" className="mb-2 font-medium text-gray-800">نام کاربر</label>
                    <input type="text" id="name" name="name" className="p-2 border border-gray-300 rounded" />
                </div>
                <div className="flex flex-col mt-4">
                    <label htmlFor="email" className="mb-2 font-medium text-gray-800">ایمیل کاربر</label>
                    <input type="email" name="email" id="email" className="p-2 border border-gray-300 rounded" />
                </div>
                <button type="submit" className="mt-4 bg-blue-500 text-white font-medium py-2 px-4 rounded hover:bg-emerald-500 
                transition-colors duration-200
                ">افزودن کاربر</button>
            </form>
            {/* بخش 3 دقیقه 11 */}
        </div>
    );
};

export default AddUser;