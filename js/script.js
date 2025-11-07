// Aguarda a página carregar completamente
document.addEventListener("DOMContentLoaded", function () {
    const nascInput = document.getElementById("nasc");
    const idadeInput = document.getElementById("idade");
    const addExpBtn = document.getElementById("addExp");
    const experienciasDiv = document.getElementById("experiencias");

    if (!nascInput || !idadeInput) {
        console.warn('Inputs #nasc ou #idade não encontrados');
        return;
    }

    // Atualiza a idade quando muda a data
    function atualizarIdade() {
        const v = nascInput.value;
        if (!v) {
            idadeInput.value = "";
            return;
        }
        const parts = v.split("-");
        if (parts.length !== 3) {
            idadeInput.value = "";
            return;
        }
        const ano = parseInt(parts[0], 10);
        const mes = parseInt(parts[1], 10) - 1;
        const dia = parseInt(parts[2], 10);
        const nasc = new Date(ano, mes, dia);
        const hoje = new Date();
        let idade = hoje.getFullYear() - nasc.getFullYear();
        const diffMes = hoje.getMonth() - nasc.getMonth();
        if (diffMes < 0 || (diffMes === 0 && hoje.getDate() < nasc.getDate())) {
            idade--;
        }
        idadeInput.value = idade >= 0 ? idade : "";
    }

    nascInput.addEventListener("change", atualizarIdade);
    nascInput.addEventListener("input", atualizarIdade);

    // inicializa (se já tiver valor)
    atualizarIdade();

    // adicionar experiências
    if (addExpBtn && experienciasDiv) {
        addExpBtn.addEventListener("click", function () {
            const card = document.createElement("div");
            card.className = "card p-3 mt-2";
            card.innerHTML = `
                <label>Empresa:</label>
                <input class="form-control" name="empresa[]" required>

                <label>Cargo:</label>
                <input class="form-control" name="cargo[]" required>

                <label>Ano Início:</label>
                <input class="form-control" name="inicio[]" required>

                <label>Ano Fim:</label>
                <input class="form-control" name="fim[]" required>
            `;
            experienciasDiv.appendChild(card);
        });
    }
});
