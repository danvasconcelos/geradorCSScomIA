let botao = document.querySelector(".botao-gerar");

async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value;
    let blocoCodigo = document.querySelector(".bloco-codigo");
    let resultadoCodigo = document.querySelector(".resultado-codigo");

    if (!textoUsuario) {
        alert("Digite algo primeiro!");
        return;
    }

    blocoCodigo.textContent = "Gerando...";
    resultadoCodigo.srcdoc = "";

    try {
        let resposta = await fetch("/gerar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                texto: textoUsuario
            })
        });

        if (!resposta.ok) {
            blocoCodigo.textContent = "Erro ao gerar código.";
            return;
        }

        let dados = await resposta.json();
        let resultado = dados.choices[0].message.content;

        blocoCodigo.textContent = resultado;
        resultadoCodigo.srcdoc = resultado;
    } catch (erro) {
        blocoCodigo.textContent = "Erro de conexão com o servidor.";
    }
}

botao.addEventListener("click", gerarCodigo);