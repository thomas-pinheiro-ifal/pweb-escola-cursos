
export class AlunosController {
    constructor(service) {
        this.service = service;
        this.listarTodos = this.listarTodos.bind(this);
        this.criar = this.criar.bind(this);
        this.buscarPorId = this.buscarPorId.bind(this);
    }

    async listarTodos(req, res) {
        res.json(await this.service.listarTodos());
    }

    async buscarPorId(req, res) {
        const id = Number(req.params.id);
        res.json(await this.service.buscarPorId(id));
    }

    async criar(req, res) {
        const dados = req.body;
        const novo = await this.service.criar(dados);
        res.status(201).json(novo);
    }
}