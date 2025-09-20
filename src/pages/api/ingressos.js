import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { codigo,status_ingresso} = req.body;
    const funcoesValidas = ["Emitido","Pendente","Validado"];

   // GET - Listar ingresso
  if (req.method === "GET") {
    try {
      const ingresso = await prisma.ingresso.findMany();
      return res.status(200).json(ingresso);
    } catch (error) {
      console.error("Erro ao buscar ingresso:", error);
      return res.status(500).json({ error: "Erro ao buscar ingresso" });
    }
  }

  // POST - Criar ingresso
  if (req.method === "POST") {
    // Validação
    if (!codigo || ! status_ingresso) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes" });
    }

    try {
      const ingressoExistente = await prisma.ingresso.findUnique({
        where: { id_ingresso : Number(id_ingresso)  },
      });

      if (!ingressoExistente) {
        return res.status(400).json({ error: "E-mail já cadastrado" });
      }


      // Cria novo ingresso
      const novoIngresso = await prisma.usuario.create({
        data: {
         codigo : codigo,
         status_ingresso : funcoesValidas,
        },
      });

      return res.status(201).json({ message: "Ingresso criado com sucesso" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao cadastrar ingresso" });
    }
  }

  
  //PUT - Atualizar ingressos
  if (req.method === "PUT") {
    try {
      const { id,funcoesValidas } = req.body;

      const ingressoAtualizado = await prisma.ingresso.update({
        where: { id: Number(id) },
        data: {
          codigo:codigo,
          status_ingresso:funcoesValidas,
        },
      });

      return res.status(200).json(ingressoAtualizado);
    } catch (error) {
      console.error("Erro ao atualizar ingresso:", error);
      return res.status(500).json({ error: "Erro ao atualizar ingresso" });
    }
  }


  // DELETE - Deletar ingresso
  if (req.method === "DELETE") {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: "ID do usuario não fornecido" });
    }

    try {
      const ingresso = await prisma.ingresso.findUnique({
        where: { id_ingresso: Number(id_ingresso) },
      });

      if (!ingresso) {
        return res.status(404).json({ error: "ingresso não encontrado" });
      }

      await prisma.iingresso.delete({
        where: { id_ingresso: Number(id_ingresso) },
      });

      return res.status(204).end();
    } catch (error) {
      console.error("Erro ao deletar ingresso:", error);
      return res.status(500).json({ error: "Erro ao deletar ingresso" });
    }
  }


  // Se o método for diferente 
  return res.status(405).json({ error: "Método não permitido" });
}
