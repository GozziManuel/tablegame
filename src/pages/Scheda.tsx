import { Link } from "react-router-dom";
import "../assets/css/scheda.css";

//
function Scheda() {
  return (
    <main className="mainContainer" style={{ alignItems: "start" }}>
      <div>
        <div className="inputContainer" style={{ marginBottom: "20px" }}>
          <label htmlFor="">Nome Personaggio</label>
          <input type="text" />
        </div>
        <div className="inputContainer">
          <label htmlFor="">Berry</label>
          <input type="number" />
        </div>

        {/*  */}
        <section className="">
          {/* Armi */}
          <h2 style={{ marginBottom: "30px" }}>Armi</h2>
          <div className="CardContainer">
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
          </div>

          {/* Accessori */}
          <h2 style={{ marginBottom: "30px", marginTop: "30px" }}>Accessori</h2>

          <div className="CardContainer">
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div></div>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Scheda;
