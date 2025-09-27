import MyLink from "../Routing/Mylink";

function Signup({ setPath }) {
//   function handleonclick(e) {
//     e.preventDefault();  // ✅ this is use to stop the anchor behaviour so its not reload
//     history.pushState('', '', '/login');    // it will help to change only in the url
//     setPath('/login');
//   }

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-green-400 via-teal-500 to-blue-500">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-96 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Signup</h2>
        
        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
          Signup
        </button>

        <p className="mt-6 text-gray-600">
          Already have account ?{" "}
          {/* when  i click on anchor tag the new req goes to server then it render thats why page is reload */}
          {/* <a href="/login" onClick={handleonclick} className="text-green-600 font-semibold hover:underline">
            login
          </a> */}
              <MyLink to='/login' setPath={setPath}>Login</MyLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;
