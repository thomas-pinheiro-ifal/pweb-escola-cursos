
export class MatriculasController {
    constructor(service) {
        this.service = service;
        this.lancarNota = this.lancarNota.bind(this);
        this.criar = this.criar.bind(this);
    }

    async lancarNota(req, res) {
        res.json(await this.service.lancarNota());
    }

    async criar(req, res) {
        const dados = req.body;
        const novo = await this.service.criar(dados);
        res.status(201).json(novo);
    }
}