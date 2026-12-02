document.addEventListener("DOMContentLoaded", () => {
    const controller = new OrdemServicoController();
    const formOS = document.getElementById("form-os");
    const containerOrdens = document.getElementById("container-ordens");

    formOS.addEventListener("submit", (event) => {
        event.preventDefault();

        const cliente = document.getElementById("cliente").value;
        const equipamento = document.getElementById("equipamento").value;
        const problema = document.getElementById("problema").value;

        controller.adicionarOrdem(cliente, equipamento, problema);
        atualizarTela();
        formOS.reset();
    });

    window.concluirOS = (id) => {
        controller.concluirOrdem(id);
        atualizarTela();
    };

    window.excluirOS = (id) => {
        controller.excluirOrdem(id);
        atualizarTela();
    };

    function atualizarTela() {
        const lista = controller.listarOrdens();
        containerOrdens.innerHTML = "";

        if (lista.length === 0) {
            containerOrdens.innerHTML = '<p class="vazio">Nenhuma Ordem de Serviço registrada ainda.</p>';
            return;
        }

        lista.forEach((os) => {
            const isConcluida = os.status === "Concluída";
            const card = document.createElement("div");
            card.classList.add("item-os");
            card.innerHTML = `
                <h3>OS #${os.id.toString().slice(-4)} - ${os.equipamento}</h3>
                <p><strong>Cliente:</strong> ${os.cliente}</p>
                <p><strong>Problema:</strong> ${os.problema}</p>
                <span class="badge ${isConcluida ? 'concluida' : ''}">${os.status} • ${os.data}</span>
                <div class="acoes-os">
                    ${!isConcluida ? `<button type="button" class="btn-concluir" onclick="concluirOS(${os.id})">Concluir</button>` : ''}
                    <button type="button" class="btn-excluir" onclick="excluirOS(${os.id})">Excluir</button>
                </div>
            `;
            containerOrdens.appendChild(card);
        });
    }

    atualizarTela();
});