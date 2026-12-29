import { NavLink } from "react-router-dom";
import "../index.css";

function Homepage() {
  return (
    <main className="mainContainer">
      {" "}
      <div className="container">
        <div className="topLogo">
          <span className="leftspan"></span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-amber-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="3" ry="3" />
            <path d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01M12 12h.01" />
          </svg>
          <span className="rightspan"></span>
        </div>
        <h1 className="title">Placeholder</h1>

        <div className="button-group">
          <NavLink className="btn" to={"/Generator"}>
            Generatore
          </NavLink>
          <NavLink className="btn" to={"/Scheda"}>
            Scheda Giocatore
          </NavLink>
        </div>
      </div>
    </main>
  );
}

export default Homepage;
