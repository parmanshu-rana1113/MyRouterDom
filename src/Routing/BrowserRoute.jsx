import React from "react";
import { useState, useEffect }  from "react";

// This component will act like <BrowserRouter>
function MyBrowserRouter({ children }) {
  // here we are finding from which path req. is coming
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    // listen for browser back/forward
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // loop over children (MyRoute components) and match
  for (let child of children) {
    if (child.props.path === path) {
      // pass setPath down to children element if it expects it
      return React.cloneElement(child.props.element, { setPath });
    }
  }

  console.log(children);

  // fallback if no route matches
  return <p className="text-xl text-red-500">oopss!!! Page Not Found</p>;
}

export default MyBrowserRouter;

