import { useState } from "react";
import "../assets/css/scheda.css";

//
function objectList() {
  //
  const [search, setSearch] = useState("");
  console.log(search);

  //
  return (
    <main className="mainContainer" style={{ alignItems: "start" }}>
      <div>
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
      <section className="finder"></section>
    </main>
  );
}

export default objectList;
