import "../assets/css/generator.css";

function Generator() {
  return (
    <div className="container">
      <h1 className="title">Generatore</h1>
      <form action="">
        <div className="selectContainer1">
          <label>Cosa Genero</label>
          <select name="variantGenerator" id="" className="whatSelect">
            <option value="" disabled selected>
              -- Seleziona --
            </option>
            <option value="Missione">Missione</option>
            <option value="Domanda">Domanda</option>
            <option value="Vincolo">Vincolo</option>
          </select>
        </div>
        <div className="selectContainer1">
          <label>Di che livello</label>

          <select name="variantGenerator" id="" className="whatSelect">
            <option value="" disabled selected>
              -- Seleziona --
            </option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
      </form>
      <div className="generatorOutput"></div>
    </div>
  );
}

export default Generator;
