
export class TurmasService {
    constructor(turmasRepository, cursosRepository) {
        this.repository = turmasRepository;
        this.cursosRepository = cursosRepository; // injetado p/ a regra relacional
    }

    async listarTodos() {
        return this.repository.listarTodos();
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