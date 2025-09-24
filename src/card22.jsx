import { createRoot } from "react-dom/client";
import "./card22.css";
const root = createRoot(document.getElementById("root"));
function Recipe() {
  return (
    <div className="recipe-container">
      <header className="recipe-header">
        <h2>Masala Chai Reciepe</h2>
        <p>Prep Time: 5 min | Cook Time: 10 min</p>
      </header>
      <section className="recipe-details">
        <p className="style-p">Serves: 2 people</p>
        <p className="style-p">Difficulty: Easy</p>
        <p className="style-p">Type: Beverage</p>
      </section>
      <footer className="recipe-footer">
        <small>Tea By Shobha</small>
      </footer>
    </div>
  );
}
root.render(<Recipe />);
