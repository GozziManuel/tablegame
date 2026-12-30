import { Link } from "react-router-dom";
import "../assets/css/scheda.css";
import { useMainContext } from "../context/MainContext";

//
function Scheda() {
  //
  const { inv } = useMainContext();

  //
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
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Arma primaria" : ""}
                </p>
              </div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Arma Secondaria" : ""}
                </p>
              </div>
            </Link>
          </div>

          {/* Accessori */}
          <h2 style={{ marginBottom: "30px", marginTop: "30px" }}>Accessori</h2>

          <div className="CardContainer">
            <Link className="Card" to={"/objectList"}>
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Accessorio 1" : ""}
                </p>
              </div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Accessorio 2" : ""}
                </p>
              </div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Accessorio 3" : ""}
                </p>
              </div>
            </Link>
            <Link className="Card" to={"/objectList"}>
              <div>
                <p className="insideText">
                  {inv.mainWeapon === "" ? "Accessorio 4" : ""}
                </p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Scheda;
