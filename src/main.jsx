import { createRoot } from "react-dom/client";
import Reciepe from "./Recipe.jsx"; //import Data from "./MINI3/Data.js";
import Data from "./Data.js";
const root = createRoot(document.getElementById("root"));
function App() {
  return (
    <>
      <header className="mainhead">RECIPE MENU CARD</header>
      <div className="Parent">
        {Data.map((item, idx) => (
          <Reciepe key={idx} item={item} />
        ))}
      </div>
    </>
  );
}
root.render(<h1>HI</h1>);
