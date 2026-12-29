import { useState, type ChangeEvent } from "react";
import "../assets/css/generator.css";
interface formData {
  what: string;
  lvl: number;
}

// Generating number
class UniqueRandomPool {
  private pool: number[] = [];

  private min: number;
  private max: number;

  constructor(min: number, max: number) {
    this.min = min;
    this.max = max;
    this.reset();
  }

  reset(): void {
    this.pool = Array.from(
      { length: this.max - this.min + 1 },
      (_, i) => this.min + i,
    );

    //
    for (let i = this.pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.pool[i], this.pool[j]] = [this.pool[j], this.pool[i]];
    }
  }

  next(): number | null {
    return this.pool.pop() ?? null;
  }
}

// Esempio d'uso:
const Mission1 = new UniqueRandomPool(1, 4);
const Mission2 = new UniqueRandomPool(1, 4);
const Mission3 = new UniqueRandomPool(1, 4);
const Vincoli = new UniqueRandomPool(1, 4);
const Domanda1 = new UniqueRandomPool(1, 4);
const Domanda2 = new UniqueRandomPool(1, 4);
const Domanda3 = new UniqueRandomPool(1, 4);

//
function Generator() {
  // setSHOW

  const [show, setShow] = useState(false);

  // errors
  const [error, setError] = useState(false);

  // formdata
  const [formData, setFormData] = useState<formData>({ what: "", lvl: 1 });

  //
  //
  const handleForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // If mission or question show buttons
    if (formData.what === "Missione" || formData.what === "Domanda") {
      setShow(true);
    } else if (formData.what === "") {
      // handlerrors
      setError(true);
      setShow(false);
    } else {
      console.log(formData);
      setShow(false);

      setError(false);
      switch (formData.what) {
        // MISSION
        case "Missione":
          switch (formData.lvl) {
            // MISSION 1
            case 1:
              const mission1 = Mission1.next();
              console.log(mission1);

              break;

            // MISSION 2
            case 2:
              const mission2 = Mission2.next();
              console.log(mission2);

              break;

            // MISSION 3
            case 3:
              const mission3 = Mission3.next();
              console.log(mission3);

              break;
          }
          break;

        // VINCOLO
        case "Vicolo":
          const vincolo = Vincoli.next();
          console.log(vincolo);

          break;
        case "Domanda":
          switch (formData.lvl) {
            // DOMANDA 1
            case 1:
              const domanda1 = Domanda1.next();
              console.log(domanda1);

              break;

            // DOMANDA 2
            case 2:
              const domanda2 = Domanda2.next();
              console.log(domanda2);

              break;

            // DOMANDA 3
            case 3:
              const domanda3 = Domanda3.next();
              console.log(domanda3);

              break;
          }
      }
    }
  };

  return (
    <main className="mainContainer">
      <div className="container">
        <h1 className="title">Generatore</h1>
        <form onSubmit={handleForm}>
          <div className="selectContainer1">
            {error && (
              <div className="error">
                <p>Seleziona cosa generare</p>
              </div>
            )}
            <label>Cosa Genero</label>
            <select
              name="what"
              id=""
              className="whatSelect"
              onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                setFormData((prev) => ({
                  ...prev,
                  what: String(event?.target.value),
                }))
              }
              value={formData.what}
            >
              <option value="" disabled>
                -- Seleziona --
              </option>
              <option value="Missione">Missione</option>
              <option value="Domanda">Domanda</option>
              <option value="Vincolo">Vincolo</option>
            </select>
          </div>
          <div className="selectContainer1">
            <label>Di che livello</label>

            <select
              name="lvl"
              id=""
              className="whatSelect"
              value={formData.lvl}
              onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                setFormData((prev) => ({
                  ...prev,
                  lvl: Number(event?.target.value),
                }))
              }
            >
              <option value="" disabled>
                -- Seleziona --
              </option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
            <button className="btn" style={{ marginTop: "30px" }}>
              Genera
            </button>
          </div>
        </form>
        <div className="generatorOutput">
          {show && (
            <div className="buttonContainers">
              <button className="otherBtn YesButton">Giusto</button>
              <button className="otherBtn NoButton">Sbagliato</button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default Generator;
