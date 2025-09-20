import { useState, useEffect } from "react";
import axios from "axios";

export default function VendasIngresso() {
  //  Info ingressos
  const [codigo, setcodigo] = useState("");
  const [status_ingresso, setStatus_ingresso] = useState("");

  //Carregar Eventos
  async function carregarIngressos() {
    await fetch("/api/clientes".data);
    await fetch("/api/eventos".data);
    await fetch("/api/setores".data);
  }

  //handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/ingressos", {
        codigo: codigo,
        status_ingresso: status_ingresso,
      });

      if (response.status === 201) {
        alert("Cadastro evento realizado com sucesso!");

        carregarEventos();
      } else {
        alert("Erro ao cadastrar, tente de outra forma!");
      }
    } catch (error) {
      alert("Erro ao conectar com o servidor");
    }
  };

  useEffect(() => {
    carregarIngressos();
  }, []);

  async function deletarIngressos(id) {
    await fetch(`/api/ingressos?id=${id}`, { method: "DELETE" });
    carregarIngressos();
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 mt-5">
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Validar Ingresso
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 mb-8">
          <div className="mb-4">
            {" "}
            <label
              className="block mb-1 text-gray-700 font-medium"
              aria-placeholder="Validar Ingresso"
            ></label>{" "}
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={codigo}
              onChange={(e) => setcodigo(e.target.value)}
              required
            />
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={status_ingresso}
              onChange={(e) => setStatus_ingresso(e.target.value)}
              required
            />
            <ul className="space-y-3">
              {ingresso.map((ing) => (
                <li
                  key={ing.id_ingresso}
                  className="flex justify-between items-center border p-4 rounded-md bg-gray-50 shadow-sm"
                >
                  <div>
                    <p className="font-medium text-gray-900">{ing.codigo}</p>
                    <p className="text-sm text-gray-600">
                      Status Ingresso: {ing.status_ingresso}
                    </p>
                  </div>
                  <button
                    onClick={() => deletarIngresso(ing.id_ingresso)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
                  >
                    Deletar
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
            disabled={!podeEnviar}
          >
            Validar Ingresso
          </button>
        </form>
      </div>
    </div>
  );
}
