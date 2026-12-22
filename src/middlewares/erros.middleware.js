import { AppError } from "../utils/appError.js";

const ehApi = (req) => req.originalUrl.startsWith("/api");

export const naoEncontrado = (req, res) => {
  if (ehApi(req)) return res.status(404).json({ erro: `rota não encontrada: ${req.path}` });
  res.status(404).render("erros/erro", {
    titulo: "Não encontrado",
    codigo: 404,
    mensagem: `A página "${req.path}" não existe.`,
  });
};

export const middlewareDeErros = (err, req, res, next) => {
  const jsonInvalido = err.type === "entity.parse.failed";
  const codigo = err instanceof AppError ? err.status : jsonInvalido ? 400 : 500;
  if (codigo >= 500) console.error(err);

  const mensagem =
    err instanceof AppError
      ? err.message
      : jsonInvalido
        ? "JSON inválido no corpo da requisição"
        : "Erro interno do servidor";

  if (ehApi(req)) return res.status(codigo).json({ erro: mensagem });
  res.status(codigo).render("erros/erro", { titulo: `Erro ${codigo}`, codigo, mensagem });
};
