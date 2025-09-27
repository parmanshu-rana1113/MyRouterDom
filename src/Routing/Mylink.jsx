import React from "react";

// /src/Routing/MyLink.jsx
function MyLink({ children, to, setPath }) {
  function handleClick(e) {
    e.preventDefault();  
    window.history.pushState({}, "", to); // update URL without reload
    setPath(to); // notify MyBrowserRouter
  }

  return (
    <a href={to} onClick={handleClick} className="text-indigo-600 font-semibold hover:underline">
      {children}
    </a>
  );
}

export default MyLink;
