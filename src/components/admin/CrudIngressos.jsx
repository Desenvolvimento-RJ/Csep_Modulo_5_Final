import { useState, useEffect } from "react";
import axios from "axios";

export default function CrudIngressos() {
  
  const [codigo, setCodigo] = useState("");
  const [idCliente, setIdCliente] = useState("");
  const [idEvento, setIdEvento] = useState("");
  const [status_ingresso, setStatus_ingresso] = useState("");
  const [ingressos, setIngressos] = useState("");
  const [cliente, setClientes] = useState([]);
  const [evento, setEvento] = useState([]);
  const [idSetor, setIdsetor] = useState([]);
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
        alert("Cadastro ingresso realizado com sucesso!");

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
    <div
      id="crud-ingresso"
      className="min-h-screen bg-gray-100 flex items-center justify-center px-4 mt-5"
    >
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Gerenciar Ingressos
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 mb-6">
          <select
            value={idCliente}
            className="w-full border px-3 py-2 rounded-md"
            onChange={(e) => setIdCliente(e.target.value)}
            required
          >
            <option value="">Selecione Cliente </option>
            {cliente.map((cli) => (
              <option key={ev.id_cliente} value={ev.id_cliente}>
                {ev.nome}
              </option>
            ))}
          </select>
            
          <select
            value={idEvento}
            className="w-full border px-3 py-2 rounded-md"
            onChange={(e) => setIdEvento(e.target.value)}
            required
          >
            <option value="">Selecione Evento</option>
            {evento.map((ev) => (
              <option key={ev.id_evento} value={ev.id_evento}>
                {ev.nome}
              </option>
            ))}
          </select>


          <select
            value={idSetor}
            onChange={(e) => setIdsetor(e.target.value)}
            className="w-full border px-3 py-2 rounded-md"
          >
            <option value="">Selecione Setor</option>
            <option value="Publico Geral"> Publico Geral</option>
            <option value="VIP"> VIP</option>
            <option value="Imprensa"> Imprensa</option>
          </select>

          <input
            type="text"
            placeholder="Codigo Do Ingresso"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="w-full border px-3 py-2 rounded-md"
          />

          <select
            value={status_ingresso}
            className="w-full border px-3 py-2 rounded-md"
            onChange={(e) => setStatus_ingresso(e.target.value)}
            required
          >
            <option value=""> Status Ingresso</option>
            {ingressos.map((ev) => (
              <option key={ev.id_ingresso} value={ev.id_ingresso}>
                <option value="Emitido"> Emitido</option>
                <option value="Validado"> Validado</option>
                <option value="Pendente"> Pendente</option>
              </option>
            ))}
          </select>
          <br></br>
          <br></br>
          <button className="w-full azul_ocupacao text-white py-2 rounded-md">
            Criar Ingresso
          </button>
        </form>
        <ul className="space-y-3">
          {ingressos.map((ing) => (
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
                onClick={() => deletarIngressos(ing.id_ingresso)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition duration-200"
              >
                Deletar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
