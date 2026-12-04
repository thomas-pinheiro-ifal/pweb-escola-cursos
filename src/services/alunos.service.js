
export class AlunosService {
    constructor(repository) { this.repository = repository; }
    async listarTodos() { return this.repository.listarTodos(); }
    async buscarPorId(id) {
        const aluno = await this.repository.buscarPorId(id);
        if (!aluno) throw new Error("Aluno não encontrado");
        return aluno;
    }
    async criar(dados) {
        if (await this.repository.buscarPorEmail(dados.email)) throw new Error("Já existe um aluno com esse e-mail");
        if (await this.repository.buscarPorMatricula(dados.matricula)) throw new Error("Já existe um aluno com essa matrícula");
        return this.repository.criar(dados);
    }
}