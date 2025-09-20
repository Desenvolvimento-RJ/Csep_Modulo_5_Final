import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const {nome,cpf,email} = req.body;

   // GET - Listar clientes
  if (req.method === "GET") {
    try {
      const cliente = await prisma.cliente.findMany();
      return res.status(200).json(cliente);
    } catch (error) {
      console.error("Erro ao buscar cliente:", error);
      return res.status(500).json({ error: "Erro ao buscar cliente" });
    }
  }

  // POST - Criar cliente
  if (req.method === "POST") {
    // Validação
    if (!nome || !cpf || !email ) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes" });
    }

    if (!email.includes("@") || !email.includes(".")) {
      return res.status(400).json({ error: "Email inválido" });
    }

    if (cpf.length < 11) {
      return res.status(400).json({ error: "cpf muito curto" });
    }

    try {
      // Verifica se já existe um cliente com o mesmo e-mail
      const clienteExistente = await prisma.cliente.findUnique({
        where: { email },
      });

      if (!clienteExistente) {
        return res.status(400).json({ error: "cliente já cadastrado" });
      }

      // Cria novo cliente
      const novoCliente = await prisma.cliente.create({
        data: {
          nome,
          cpf,
          email,
        },
      });

      return res.status(201).json({ message: "Cliente criado com sucesso" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao cadastrar Cliente" });
    }
  }

  
  //PUT - Atualizar cliente
  if (req.method === "PUT") {
    try {
      const { id, nome, cpf,email } = req.body;

      const clienteAtualizado = await prisma.usuario.update({
        where: { id: Number(id) },
        data: {
          nome,
          cpf,
          email,
        },
      });

      return res.status(200).json(clienteAtualizado);
    } catch (error) {
      console.error("Erro ao atualizar cliente:", error);
      return res.status(500).json({ error: "Erro ao atualizar cliente" });
    }
  }


  // DELETE - Deletar cliente
  if (req.method === "DELETE") {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: "ID do usuario não fornecido" });
    }

    try {
      const cliente = await prisma.usuario.findUnique({
        where: { id_cliente: Number(id) },
      });

      if (!cliente) {
        return res.status(404).json({ error: "cliente não encontrado" });
      }

      await prisma.cliente.delete({
        where: { id_cliente: Number(id) },
      });

      return res.status(204).end();
    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
      return res.status(500).json({ error: "Erro ao deletar cliente" });
    }
  }


  // Se o método for diferente 
  return res.status(405).json({ error: "Método não permitido" });
}
