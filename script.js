const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Depois da aula, você encontra um pico novo, perfeito para umas manobras. Qual o seu primeiro pensamento?",
        alternativas: [
            {
                texto: "Devo começar com um ollie para sentir o chão.",
                afirmacao: "No início, você se preocupou em se acostumar com o novo pico. "
            },
            {
                texto: "Preciso filmar isso para o meu canal!",
                afirmacao: "Você já pensou em compartilhar a sessão com a galera."
            }
        ]
    },
    {
        enunciado: "Você está tentando acertar um flip há dias e não sai de jeito nenhum. O que você faz?",
        alternativas: [
            {
                texto: "Assiste vários tutoriais no YouTube, prestando atenção nos detalhes da base e do movimento.",
                afirmacao: "Você usou recursos online para aprimorar suas manobras."
            },
            {
                texto: "Pede umas dicas para os skatistas mais experientes da pista e tenta por conta própria.",
                afirmacao: "Você preferiu a troca de experiência com outros skatistas e sua própria persistência."
            }
        ]
    },
    {
        enunciado: "No rolê com a galera, surge uma discussão sobre qual o melhor estilo de skate: street ou vertical. Como você se posiciona?",
        alternativas: [
            {
                texto: "Defende que cada estilo tem sua beleza e desafios, e o importante é se divertir e evoluir.",
                afirmacao: "Você valoriza a diversidade do skate e o prazer de andar, independente do estilo."
            },
            {
                texto: "Acha que o street é mais raiz, mas respeita quem anda de vertical, desde que não seja poser.",
                afirmacao: "Sua paixão pelo street te motiva a sempre buscar novos obstáculos e desafios nas ruas."
            }
        ]
    },
    {
        enunciado: "Você quer customizar seu skate para deixá-lo com a sua cara. Qual a sua ideia?",
        alternativas: [
            {
                texto: "Pintar o shape com um desenho único, feito à mão.",
                afirmacao: "Você curte a arte e o processo manual de criar seu próprio estilo no skate."
            },
            {
                texto: "Comprar uns adesivos irados e montar um setup com peças de marcas que você curte.",
                afirmacao: "Você está antenado nas tendências e gosta de combinar marcas e estilos para montar seu skate."
            }
        ]
    },
    {
        enunciado: "Sua roda está travando em alguns rolês e você percebeu que ela está com um pequeno desgaste. O que você faz?",
        alternativas: [
            {
                texto: "Usa a roda até o fim, é só um pequeno desgaste e dá para aguentar mais um pouco.",
                afirmacao: "Você é daqueles que tira o máximo proveito do equipamento, mesmo com pequenos defeitos."
            },
            {
                texto: "Troca a roda imediatamente, a segurança e o desempenho vêm em primeiro lugar.",
                afirmacao: "Você se preocupa com a segurança e o bom desempenho, e sabe que um equipamento em dia faz toda a diferença."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "No futuro, você...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
