import { createRoot } from "react-dom/client";
import "./card1.css";
const root = createRoot(document.getElementById("root"));

function Card() {
  return (
    <>
      <div className="card"></div>
    </>
  );
}

function JSXCard() {
  return (
    <div className="Card">
      <nav className="Navbar">
        <img className="logo" src="./src\assets\react.svg" alt="" />

        <h1 className="heading">Rules of JSX</h1>
      </nav>
      <ul className=".list">
        <li>Must have a parent element</li>
        <li>close a tags properly</li>
        <li>Use classNmae instead of class</li>
        <li>Use camelCase for attributes</li>
        <li>For JS use flower braces</li>
      </ul>
    </div>
  );
}
root.render(<JSXCard />);
