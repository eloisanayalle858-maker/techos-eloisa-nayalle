class Equipamento {
    constructor(id, clienteId, modelo, numeroSerie) {
        this.id = id;
        this.clienteId = clienteId;
        this.modelo = modelo;
        this.numeroSerie = numeroSerie;
    }
}
module.exports = Equipamento;