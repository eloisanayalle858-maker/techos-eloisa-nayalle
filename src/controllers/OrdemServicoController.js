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

module.exports = new OrdemServicoController();