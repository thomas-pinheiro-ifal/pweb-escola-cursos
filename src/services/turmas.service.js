
export class TurmasService {
    constructor(turmasRepository, cursosRepository, matriculasRepository) {
        this.repository = turmasRepository;
        this.cursosRepository = cursosRepository; // injetado p/ a regra relacional
        this.matriculasRepository = matriculasRepository;
    }

    async listarTodos() {
        return this.repository.listarTodos();
    }

    async listarAlunos(turmaId) {
        const turma = await this.repository.buscarPorId(turmaId);
        if (!turma) throw new Error("Turma não encontrada");
        const matriculas = await this.matriculasRepository.listarPorTurma(turmaId);
        return matriculas.map((m) => ({
            matriculaId: m.id, situacao: m.situacao, nota: m.nota,
            aluno: m.aluno
        }));
    }

    async criar(dados) {
        // Regra 1: o curso tem de EXISTIR...
        const curso = await this.cursosRepository.buscarPorId(dados.cursoId);
        if (!curso) throw new Error("Curso não encontrado", 404);
        // ...e estar ATIVO.
        if (!curso.ativo) throw new Error("Não é possível criar turma para um curso inativo", 422);
        // Regra 2: (codigo, semestre) é único.
        const jaExiste = await this.repository.buscarPorCodigoSemestre(dados.codigo,
            dados.semestre);
        if (jaExiste) throw new Error("Já existe uma turma com esse código neste semestre", 409);
        return this.repository.criar(dados);
    }
}