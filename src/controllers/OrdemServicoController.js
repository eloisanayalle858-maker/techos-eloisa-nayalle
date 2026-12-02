const OrdemServico = require('../models/OrdemServico');

class OrdemServicoController {
    // Simula a criação de uma nova Ordem de Serviço
    criarOS(req, res) {
        try {
            const { id, clienteId, equipamentoId, descricaoDefeito } = req.body;
            
            // Instancia o modelo que criamos anteriormente
            const novaOS = new OrdemServico(id, clienteId, equipamentoId, descricaoDefeito);
            
            return {
                sucesso: true,
                mensagem: 'Ordem de Serviço criada com sucesso!',
                dados: novaOS
            };
        } catch (error) {
            return {
                sucesso: false,
                mensagem: error.message
            };
        }
    }
}

module.exports = new OrdemServicoController();class OrdemServicoController {
    constructor() {
        this.ordens = [];
    }

    adicionarOrdem(cliente, equipamento, problema) {
        const novaOS = {
            id: this.ordens.length + 1,
            cliente: cliente,
            equipamento: equipamento,
            problema: problema,
            status: "Aberta",
            data: new Date().toLocaleDateString("pt-BR")
        };
        this.ordens.push(novaOS);
        return novaOS;
    }

    listarOrdens() {
        return this.ordens;
    }
}