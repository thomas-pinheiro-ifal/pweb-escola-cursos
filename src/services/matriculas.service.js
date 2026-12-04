export class MatriculasService {
    constructor(matriculasRepository, alunosRepository, turmasRepository) {
        this.repository = matriculasRepository;
        this.alunosRepository = alunosRepository;
        this.turmasRepository = turmasRepository;
    }
    async criar(dados) {
        const aluno = await this.alunosRepository.buscarPorId(dados.alunoId);
        if (!aluno) throw new Error("Aluno não encontrado"); // 1
        const turma = await this.turmasRepository.buscarPorId(dados.turmaId); //já traz o curso(include)
        if (!turma) throw new Error("Turma não encontrada"); // 2
        if (!turma.curso.ativo) throw new Error("Não é possível matricular em turma de curso inativo"); // 3
        if (await this.repository.buscarPorAlunoTurma(dados.alunoId, dados.turmaId))
            throw new Error("Aluno já matriculado nesta turma"); // 4a
        const ativas = await this.repository.contarAtivasNaTurma(dados.turmaId);
        if (ativas >= turma.vagas) throw new Error("Turma sem vagas disponíveis"); // 4b
        return this.repository.criar({
            alunoId: dados.alunoId, turmaId: dados.turmaId, nota:
                dados.nota ?? null
        });
    }
    // Operar o ATRIBUTO da junção: lançar nota / mudar situação
    async lancarNota(id, { nota, situacao }) {
        const m = await this.repository.buscarPorId(id);
        if (!m) throw new Error("Matrícula não encontrada");
        if (m.situacao === "TRANCADO") throw new Error("Não é possível lançar nota em matrícula trancada");
        const novaSituacao = situacao ?? m.situacao;
        const notaFinal = nota ?? m.nota;
        if (novaSituacao === "APROVADO" && (notaFinal ?? 0) < 6)
            throw new Error("Aprovação exige nota maior ou igual a 6");
        return this.repository.atualizar(id, { nota: notaFinal, situacao: novaSituacao });
    }
}