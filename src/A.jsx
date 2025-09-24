import React, { useState, useEffect } from "react";
/*const App = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("count is {count}");
    document.title = `${count}`;
    alert("Thanks {count}");
  }, [count]);

  return (
    <div>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Click here
      </button>
      console.log("count is {count}");
    </div>
  );
};
*/

export default function PageTitle() {
  const [pageName, setPageName] = useState("Home");
  useEffect(() => {
    document.title = `My App - ${pageName}`;
  }, [pageName]);

  return (
    <div>
      <h1>Current Page: {pageName}</h1>
      <button onClick={() => setPageName("Home")}>Home</button>
      <button onClick={() => setPageName("About")}>About</button>

      <button onClick={() => setPageName("Contact")}>Contact</button>
      <p>Look AT YOUR TITLE </p>
    </div>
  );
}
