import { useState } from "react";

function App() {

  const [money, setMoney] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState(0);

  const calcular = async () => {
    const api = import.meta.env.VITE_BACK_URL;

    const res = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "accept": "application/json"
      },
      body: JSON.stringify({ money, discount })
    });

    const json = await res.json();
    setResult(json.data);
  };

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Irving Uriel Espinosa Hernandez | 10mo A | IDyGS
          </a>
        </div>
      </nav>

      <div className="container mt-4">
        <h2>Calculadora de descuentos</h2>
        <hr />

        <div className="row">
          <div className="col-4">
            <div className="form-floating">
              <input
                type="text"
                className="form-control"
                placeholder="Cantidad $"
                onChange={(e) => setMoney(e.target.value)}
              />
              <label htmlFor="money">Cantidad $</label>
            </div>
          </div>

          <div className="col-4">
            <div className="form-floating">
              <input
                type="text"
                className="form-control"
                placeholder="Porcentaje %"
                onChange={(e) => setDiscount(e.target.value)}
              />
              <label htmlFor="discount">Porcentaje %</label>
            </div>
          </div>

          <div className="col-4">
            <button className="btn btn-primary col-12 h-100" onClick={calcular}>
              Calcular descuento
            </button>
          </div>
        </div>

        <br />
        <h3>Resultado: {result}</h3>
      </div>
    </>
  );
}

export default App;
