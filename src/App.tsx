import "./App.css";

function App() {
  return (
    <>
      {" "}
      <main className="container">
        <div className="topLogo">
          <span className="leftspan"></span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-amber-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="3" ry="3" />
            <path d="M8 8h.01M16 8h.01M8 16h.01M16 16h.01M12 12h.01" />
          </svg>
          <span className="rightspan"></span>
        </div>
        <h1 className="title">Placeholder</h1>

        <div className="button-group">
          <button type="button" className="btn">
            Generatore
          </button>
          <button type="button" className="btn">
            Scheda Giocatore
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
