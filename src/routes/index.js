import { Router } from "express";

import { StudiosRepositoryPrisma } from "../repositories/studios.repository.prisma.js";
import { AulasRepositoryPrisma } from "../repositories/aulas.repository.prisma.js";
import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";

import { StudiosService } from "../services/studios.service.js";
import { AulasService } from "../services/aulas.service.js";
import { AlunosService } from "../services/alunos.service.js";
import { MatriculasService } from "../services/matriculas.service.js";

import { StudiosController } from "../controllers/studios.controller.js";
import { AulasController } from "../controllers/aulas.controller.js";
import { AlunosController } from "../controllers/alunos.controller.js";
import { MatriculasController } from "../controllers/matriculas.controller.js";

import {
  validarStudio,
  validarAula,
  validarAluno,
  validarMatricula,
  validarIdParam,
} from "../middlewares/validacao.middleware.js";

export function criarRotas() {

  const studiosRepo = new StudiosRepositoryPrisma();
  const aulasRepo = new AulasRepositoryPrisma();
  const alunosRepo = new AlunosRepositoryPrisma();
  const matriculasRepo = new MatriculasRepositoryPrisma();

  const studiosService = new StudiosService(studiosRepo);
  const aulasService = new AulasService(aulasRepo, studiosRepo);
  const alunosService = new AlunosService(alunosRepo);
  const matriculasService = new MatriculasService(matriculasRepo, alunosRepo, aulasRepo);

  const studios = new StudiosController(studiosService);
  const aulas = new AulasController(aulasService);
  const alunos = new AlunosController(alunosService);
  const matriculas = new MatriculasController(matriculasService);

  const router = Router();

  router.get("/", (req, res) => res.redirect("/aulas"));
  router.get("/aulas", aulas.pagina);

  router.post("/api/studios", validarStudio, studios.criar);
  router.get("/api/studios", studios.listar);
  router.post("/api/aulas", validarAula, aulas.criar);
  router.get("/api/aulas", aulas.listar);

  router.post("/api/alunos", validarAluno, alunos.criar);
  router.post("/api/matriculas", validarMatricula, matriculas.criar);
  router.get("/api/aulas/:id/alunos", validarIdParam, matriculas.alunosDaAula);

  return router;
}
