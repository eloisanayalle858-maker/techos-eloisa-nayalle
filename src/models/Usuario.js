class Usuario {
    constructor(id, nome, email, perfil) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.perfil = perfil || 'TECNICO';
    }
}
module.exports = Usuario;