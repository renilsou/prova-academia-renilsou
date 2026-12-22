const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA = /^(\d{4})-(\d{2})-(\d{2})$/;

const texto = (v) => typeof v === "string" && v.trim().length > 0;
const inteiroPositivo = (v) => Number.isInteger(v) && v > 0;

function dataReal(valor) {
  const m = typeof valor === "string" ? DATA.exec(valor) : null;
  if (!m) return false;
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  return d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

function concluir(erros, res, next) {
  if (erros.length) return res.status(400).json({ erros });
  next();
}

export function validarStudio(req, res, next) {
  const { nome, bairro } = req.body ?? {};
  const erros = [];
  if (!texto(nome)) erros.push("nome é obrigatório");
  if (!texto(bairro)) erros.push("bairro é obrigatório");
  concluir(erros, res, next);
}

export function validarAula(req, res, next) {
  const { titulo, data, vagas, studioId } = req.body ?? {};
  const erros = [];
  if (!texto(titulo)) erros.push("titulo é obrigatório");
  if (!dataReal(data)) erros.push("data deve estar no formato AAAA-MM-DD");
  if (!inteiroPositivo(vagas)) erros.push("vagas deve ser inteiro maior que zero");
  if (!inteiroPositivo(studioId)) erros.push("studioId é obrigatório (inteiro maior que zero)");
  concluir(erros, res, next);
}

export function validarAluno(req, res, next) {
  const { nome, email } = req.body ?? {};
  const erros = [];
  if (!texto(nome)) erros.push("nome é obrigatório");
  if (typeof email !== "string" || !EMAIL.test(email.trim())) erros.push("email inválido");
  concluir(erros, res, next);
}

export function validarMatricula(req, res, next) {
  const { alunoId, aulaId } = req.body ?? {};
  const erros = [];
  if (!inteiroPositivo(alunoId)) erros.push("alunoId é obrigatório (inteiro maior que zero)");
  if (!inteiroPositivo(aulaId)) erros.push("aulaId é obrigatório (inteiro maior que zero)");
  concluir(erros, res, next);
}

export function validarIdParam(req, res, next) {
  const id = Number(req.params.id);
  concluir(inteiroPositivo(id) ? [] : ["id inválido"], res, next);
}
