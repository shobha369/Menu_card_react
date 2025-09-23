export default function Reciepe(props) {
  return (
    <div className="recipe-container">
      <header className="recipe-header">
        <h2>{props.item.title}</h2>
        <p>{props.item.time}</p>
      </header>
      <section className="recipe-details">
        <div>
          <p className="style-p">{props.item.servers}</p>
          <p className="style-p">{props.item.diff}</p>
          <p className="style-p">{props.item.type}</p>
        </div>

        <img className="foodimg" src={props.item.img} alt="Chain image"></img>
      </section>
      <footer className="recipe-footer">
        <small>{props.made}</small>
      </footer>
    </div>
  );
}
