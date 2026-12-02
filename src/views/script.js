document.addEventListener("DOMContentLoaded", () => {
    const botaoNovaOS = document.querySelector("button");

    if (botaoNovaOS) {
        botaoNovaOS.addEventListener("click", () => {
            alert("Sistema TechOS: Funcionalidade de cadastro de Ordem de Serviço acionada com sucesso via Arquitetura MVC!");
            console.log("Evento de clique registrado e pronto para instanciar a classe OrdemServico.");
        });
    }
});