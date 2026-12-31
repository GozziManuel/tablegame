import { useState } from "react";
import "../assets/css/scheda.css";
import { useMainContext } from "../context/MainContext";
import { useNavigate } from "react-router-dom";

//
function objectList() {
  const navigate = useNavigate();

  //
  const [search, setSearch] = useState("");
  console.log(search);

  //

  const { setInv, changer } = useMainContext();
  console.log(changer);
  return (
    <main
      className="mainContainer"
      style={{ justifyContent: "start", flexDirection: "column" }}
    >
      <div style={{ width: "100%" }}>
        <select name="whatToSearch" id="" style={{ width: "100%" }}>
          <option value="" disabled>
            -- Seleziona --
          </option>
          <option value="Primaria">Arma Primaria</option>
          <option value="Secondaria">Arma Secondaria</option>
          <option value="Accessori">Accessori </option>
          <option value="Consumabili">Consumabili</option>
        </select>
        <input
          type="text"
          name="searchBar"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ marginTop: "40px", width: "100%" }}
        />
      </div>
      <section className="finder" style={{ width: "100%" }}>
        <div
          style={{
            backgroundColor: "white",
            padding: " 10px",
            width: "100%",
            height: "auto",
            color: "black",
            cursor: "pointer",
          }}
          onClick={() => {
            setInv((prev) => ({ ...prev, [changer]: "arma5" }));
            navigate("/scheda");
          }}
        >
          arma5
        </div>
      </section>
    </main>
  );
}

export default objectList;
