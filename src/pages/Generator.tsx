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
    const result = this.pool.pop() ?? null;
    console.log("Risultato generatore:", result);
    return result;
  }
}

// Esempio d'uso:
const Mission1 = new UniqueRandomPool(1, 4);
const Mission2 = new UniqueRandomPool(1, 4);
const Mission3 = new UniqueRandomPool(1, 4);
const Vincoli1 = new UniqueRandomPool(1, 4);
const Vincoli2 = new UniqueRandomPool(1, 4);
const Vincoli3 = new UniqueRandomPool(1, 4);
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
  const [output, setOutput] = useState<string | number | null>(null);

  const handleForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.what === "") {
      setError(true);
      setShow(false);
      setOutput(null);
      return;
    }

    setError(false);
    let generatedResult: number | null = null;

    switch (formData.what) {
      case "Missione":
        if (formData.lvl === 1) {
          // missione1
          const missione1 = Mission1.next();

          if (missione1 !== null) {
            // console.log(missioni1[missione1 - 1]);
          } else {
            setOutput("Finiti i risultati");
          }
          break;
        } else if (formData.lvl === 2) {
          //
          // missione2
          const missione1 = Mission1.next();

          if (missione1 !== null) {
            // console.log(missioni1[missione1 - 1]);
          } else {
            setOutput("Finiti i risultati");
          }
          break;
        } else {
          // missione3
          const missione1 = Mission1.next();

          if (missione1 !== null) {
            // console.log(missioni1[missione1 - 1]);
          } else {
            setOutput("Finiti i risultati");
          }
          break;
        }
        break;
      case "Vincolo":
        if (formData.lvl === 1) {
          generatedResult = Vincoli1.next();
        } else if (formData.lvl === 2) {
          generatedResult = Vincoli2.next();
        } else {
          generatedResult = Vincoli3.next();
        }
        break;
      case "Domanda":
        if (formData.lvl === 1) {
          generatedResult = Domanda1.next();
        } else if (formData.lvl === 2) {
          generatedResult = Domanda2.next();
        } else {
          generatedResult = Domanda3.next();
        }
        break;
    }

    console.log("Risultato finale:", generatedResult);
    setOutput(
      generatedResult === null ? "Finiti i risultati" : generatedResult,
    );
    setShow(formData.what === "Missione" || formData.what === "Domanda");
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
          {output !== null && <p className="generatorResult">{output}</p>}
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
