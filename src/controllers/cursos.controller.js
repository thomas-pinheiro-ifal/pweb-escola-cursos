
export class CursosController {
    constructor(service) {
        this.service = service;
        this.atualizarCurso = this.atualizarCurso.bind(this);
        this.listarCursos = this.listarCursos.bind(this);
        this.criarCurso = this.criarCurso.bind(this);
        this.buscarCursoPorId = this.buscarCursoPorId.bind(this);
    }

    async listarCursos(req, res) {
        res.json(await this.service.listarTodos());
    }

    async buscarCursoPorId(req, res) {
        const id = Number(req.params.id);
        res.json(await this.service.buscarPorId(id));
    }


     async criarCurso(req, res) {
        const dados = req.body;
        const novo = await this.service.criar(dados);
        res.status(201).json(novo);
    }

    async atualizarCurso(req, res) {
        const id = Number(req.params.id);
        const dados = req.body;
        const cursoAtualizado = await this.service.atualizar(id, dados);
        res.json(cursoAtualizado);
    }
}