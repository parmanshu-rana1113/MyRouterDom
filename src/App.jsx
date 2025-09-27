// import { useState } from "react";
// import "./App.css";
// import Login from "./components/login";
// import Signup from "./components/signup";



// function App() {
//   // here we are finding from which path req. is coming
//   const [path, setPath] = useState(window.location.pathname);

//   if (path === "/login") return <Login setPath={setPath} />;
//   if (path === "/signup") return <Signup setPath={setPath} />;
//   console.log(path);

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <p className="text-xl font-semibold text-red-600">
//         oopss!!! Page Not Found
//       </p>
//     </div>
//   );
// }

// export default App;


// NOW MAKE MY LINK AND USE HERE  ----------

// import { useEffect, useState } from "react";
// import "./App.css";
// import Login from "./components/login";
// import Signup from "./components/signup";

// function App() {
//   // here we are finding from which path req. is coming
//   const [path, setPath] = useState(window.location.pathname);
   
  
//   // useEffect(() => {
//   //   // this listens to browser back/forward navigation
//   //   const onPopState = () => setPath(window.location.pathname);
//   //   window.addEventListener("popstate", onPopState);
//   //   return () => window.removeEventListener("popstate", onPopState);
//   // }, []);


//   if (path === "/login") return <Login setPath={setPath} />;
//   if (path === "/signup") return <Signup setPath={setPath} />;
   
//   console.log(path);


  

//   return (
//     <div className="flex items-center justify-center h-screen bg-gray-100">
//       <p className="text-xl font-semibold text-red-600">
//         oopss!!! Page Not Found
//       </p>
//     </div>
//   );
// }

// export default App;


// NOW WE CREATE WITH BROWSER ROUTES -----


import Login from "./components/login"
import Signup from "./components/signup"
import MyBrowserRouter from "./Routing/BrowserRoute"
import MyRoute from "./Routing/MyRoute"

function App() {
  return (
    <MyBrowserRouter>
      <MyRoute path='/login' element={<Login />} />  
      <MyRoute path='/signup' element={<Signup />} />   
    </MyBrowserRouter>
  );
}

export default App;
