import { Link } from "react-router-dom";
import "../assets/css/scheda.css";
import { useMainContext } from "../context/MainContext";

//
function Scheda() {
  //
  const { inv, setChanger, setInv } = useMainContext();
  console.log(inv);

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
            {/* arma 1 */}
            <div className="Card" onClick={() => setChanger("mainWeapon")}>
              <div
                className="CloseButton"
                onClick={() => setInv((prev) => ({ ...prev, mainWeapon: "" }))}
              >
                -
              </div>
              <div>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("mainWeapon")}
                >
                  {inv.mainWeapon === "" ? "Arma primaria" : inv.mainWeapon}
                </Link>
              </div>
            </div>

            {/* arma2 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, secondary: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("secondary")}
                >
                  {inv.secondary === "" ? "Arma Secondaria" : inv.secondary}
                </Link>
              </div>
            </div>
          </div>

          {/* Accessori */}
          <h2 style={{ marginBottom: "30px", marginTop: "30px" }}>Accessori</h2>

          <div className="CardContainer">
            {/* Accessorio 1 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio1: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio1")}
                >
                  {inv.accessorio1 === "" ? "Accessorio 1" : inv.accessorio1}
                </Link>
              </div>
            </div>

            {/* Accessorio 2 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio2: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio2")}
                >
                  {inv.accessorio2 === "" ? "Accessorio 2" : inv.accessorio2}
                </Link>
              </div>
            </div>

            {/* acc 3 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio3: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio3")}
                >
                  {inv.accessorio3 === "" ? "Accessorio 3" : inv.accessorio3}
                </Link>
              </div>
            </div>

            {/* acc 4 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio4: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio4")}
                >
                  {inv.accessorio4 === "" ? "Accessorio 4" : inv.accessorio4}
                </Link>
              </div>
            </div>
          </div>

          {/*  */}
          {/*  */}
          {/*  */}
          {/*  */}
          {/*  */}
          {/* **********CONSUMABILI */}
          <h2 style={{ marginBottom: "30px", marginTop: "30px" }}>
            Consumabili
          </h2>

          <div className="CardContainer">
            {/* Accessorio 1 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() =>
                  setInv((prev) => ({ ...prev, consumabile1: "" }))
                }
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("consumabile1")}
                >
                  {inv.consumabile1 === ""
                    ? "Arma Secondaria"
                    : inv.consumabile1}
                </Link>
              </div>
            </div>

            {/* Accessorio 2 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio2: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio2")}
                >
                  {inv.accessorio2 === "" ? "Arma Secondaria" : inv.accessorio2}
                </Link>
              </div>
            </div>

            {/* acc 3 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio3: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio3")}
                >
                  {inv.accessorio3 === "" ? "Arma Secondaria" : inv.accessorio3}
                </Link>
              </div>
            </div>

            {/* acc 4 */}
            <div className="Card">
              <div
                className="CloseButton "
                onClick={() => setInv((prev) => ({ ...prev, accessorio4: "" }))}
              >
                -
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Link
                  className="insideText"
                  to={"/objectList"}
                  onClick={() => setChanger("accessorio4")}
                >
                  {inv.accessorio4 === "" ? "Arma Secondaria" : inv.accessorio4}
                </Link>
              </div>
            </div>
          </div>

          {/*  */}
        </section>
      </div>
    </main>
  );
}

export default Scheda;
