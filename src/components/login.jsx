import MyLink from "../Routing/Mylink";



function Login({ setPath }) {
//   function handleonclick(e) {
//     e.preventDefault();  // ✅ this is use to stop the anchor behaviour so its not reload
//     history.pushState('', '', '/signup');
//     setPath('/signup');
//   }

  return (
    <div className="flex items-center justify-center h-screen w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-96 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Login</h2>
        
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
          Login
        </button>

        <p className="mt-6 text-gray-600">
          dont have account ?{" "}
          {/* <a href="/signup" onClick={handleonclick} className="text-indigo-600 font-semibold hover:underline">
            signup
          </a> */}
          <MyLink to='/signup' setPath={setPath}>Signup</MyLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
