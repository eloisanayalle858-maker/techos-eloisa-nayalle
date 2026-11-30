class Usuario {
    #senhaHash; // Atributo privado para proteger a senha

    constructor(id, nome, email, senhaHash, perfil) {
        if (!email || !email.includes('@')) {
            throw new Error('E-mail inválido fornecido para o usuário.');
        }
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.#senhaHash = senhaHash;
        this.perfil = perfil || 'TECNICO';
    }

    validarSenha(senhaInformada) {
        return this.#senhaHash === senhaInformada;
    }

    getDadosPublicos() {
        return {
            id: this.id,
            nome: this.nome,
            email: this.email,
            perfil: this.perfil
        };
    }
}

module.exports = Usuario;