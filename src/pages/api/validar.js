import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  const { codigo , data } = req.body;

  // GET - Listar validacao
  if (req.method === "GET") {
    try {
      const validacao = await prisma.validacao.findMany();
      return res.status(200).json(validacao);
    } catch (error) {
      console.error("Erro ao buscar validacao:", error);
      return res.status(500).json({ error: "Erro ao buscar validacao" });
    }
  }

  // POST - Criar setor
  if (req.method === "POST") {
    // Validação
    if (!codigo || !data) {
      return res.status(400).json({ error: "Campos obrigatórios ausentes" });
    }


    try {
      const validacaoExistente = await prisma.validacao.findUnique({
        where: { id_validacao:Number(id_validacao)},
      });

      if (!validacaoExistente) {
        return res.status(400).json({ error: "validacao já efetuada!" });
      }

      // Cria nova validacao
      const novaValidacao = await prisma.validacao.create({
        where:{ id_validacao: Number(id_validacao)},
        data: {
        codigo : codigo,
        data: new Date(data),
        },
      });

      return res.status(201).json({ message: "validacao efetuada com sucesso!" });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao efetuar validacao" });
    }
  }

  // DELETE - Deletar validacao
  if (req.method === "DELETE") {
    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: "ID do evento não fornecido" });
    }

    try {
      const validacao = await prisma.validacao.findUnique({
        where:{ id_validacao : Number(id_validacao)},
      });

      if (!validacao) {
        return res.status(404).json({ error: "validacao não encontrado" });
      }

      await prisma.validacao.delete({
        where:{ id_validacao : Number(id_validacao)},
      });

      return res.status(204).end();
    } catch (error) {
      console.error("Erro ao deletar validacao:", error);
      return res.status(500).json({ error: "Erro ao deletar validacao" });
    }
  }

  if (req.method === "PUT") {
    try {
      const { codigo , data } = req.body;

      const validacaoAtualizada = await prisma.setor.update({
        where: { id_validacao: Number(id_validacao) },
        data: {
          codigo:codigo,
          data: new Date(data),
        },
      });

      return res.status(200).json(validacaoAtualizada);
    } catch (error) {
      console.error("Erro ao atualizar setor:", error);
      return res.status(500).json({ error: "Erro ao atualizar setor" });
    }
  }

  
  return res.status(405).json({ error: "Método não permitido" });
}
