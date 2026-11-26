console.log("Kaio Pet Shop carregado com sucesso!");

async function imagemApi() {
    const imgElemento = document.querySelector(".img-dog");
    if (!imgElemento) return;

    try {
        const respostaApi = await fetch('https://dog.ceo/api/breeds/image/random');
        const dadosApi = await respostaApi.json();
        imgElemento.src = dadosApi.message;
    } catch (erro) {
        console.error("Erro ao carregar imagem:", erro);
    }
}
imagemApi();

function Whatsapp() {
    const texto = "Olá! Vim pelo site do Kaio Pet Shop e gostaria de agendar um horário para o meu pet.";
    const textoFormatado = encodeURIComponent(texto);
    const url = "https://wa.me/5544999204861?text=" + textoFormatado;
    window.open(url, '_blank');
}

const params = new URLSearchParams(window.location.search);
const itemSelecionado = params.get("item");
const valorSelecionado = params.get("valor");

if (itemSelecionado && document.getElementById("servico-escolhido")) {
    const select = document.getElementById("servico-escolhido");
    const resumo = document.getElementById("resumo-item");
    resumo.textContent = `Você selecionou: ${itemSelecionado} (R$ ${valorSelecionado})`;

    for (let option of select.options) {
        if (option.value.includes(itemSelecionado)) {
            option.selected = true;
            break;
        }
    }
}

function finalizarCompra(event) {
    event.preventDefault();
    const tutor = document.getElementById("nome-tutor").value;
    const pet = document.getElementById("nome-pet").value;
    const servico = document.getElementById("servico-escolhido").value;

    const texto = `Olá! Meu nome é ${tutor} e gostaria de agendar/comprar no Kaio Pet Shop:\n- Pet: ${pet}\n- Serviço/Produto: ${servico}`;
    const url = "https://wa.me/5544999204861?text=" + encodeURIComponent(texto);
    window.open(url, '_blank');
}

function enviarMensagem(event) {
    event.preventDefault();
    alert("Mensagem enviada com sucesso! A equipe do Kaio Pet Shop entrará em contato em breve.");
    event.target.reset();
}
