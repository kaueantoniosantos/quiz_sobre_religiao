//cada alternativa vai ser direcionada a uma categoria, por exemplo, a pergunta é: o que você faria se fosse mordido por um animal? ai tem as alternativa, a primeira é: eu manteria a calma, e a segunda é: eu gritaria, seguindo as alternativas, a primeira seria direcionada para as pessoas mais calmas e a segunda para as pessoas mais estressadas, e por ai vai.

//agora eu vou definir as respostas finais, que foram obtidas a partir das alternativas escolhidas. 

const finalResults = {
    'Catolicismo': {
        titulo: 'Você é católico(a)?',
        descricao: 'Para os católicos, a alma se separa do corpo e vai para o Céu, Inferno ou Purgatório, dependendo das ações e da fé da pessoa. A morte é vista como o início da vida eterna. Curiosidade: O “Dia de Finados” é importante para lembrar e rezar pelos que já se foram.'
    },
    'Espiritismo': {
        titulo: 'Você é espírita?',
        descricao: 'No Espiritismo, morrer é como tirar uma roupa velha — o espírito sai do corpo, mas continua vivo em outro plano. Ele pode aprender, ajudar outros espíritos e reencarnar para continuar evoluindo. Curiosidade: Muitos médiuns dizem conversar com espíritos para transmitir mensagens de amor e aprendizado.'
    },
    'Candomblé': {
        titulo: 'Você é candomblecista?',
        descricao: 'No Candomblé, a morte é uma volta para casa — o espírito retorna ao Orun, o mundo espiritual dos Orixás. A pessoa não deixa de existir: vira um ancestral e pode até proteger seus familiares. Curiosidade: Os rituais de homenagem aos ancestrais mostram respeito e conexão entre os vivos e os mortos.'
    },
    'Islamismo': {
        titulo: 'Você é muçulmano(a)?',
        descricao: 'Os muçulmanos acreditam que a vida na Terra é um teste. Após a morte, o espírito espera o Dia do Julgamento. Os que fizeram o bem vão para o Paraíso, cheio de paz e recompensas; os maus vão para o Inferno. Curiosidade: As orações são feitas voltadas para Meca, e o corpo é lavado e envolto em panos brancos antes do enterro.'
    },
    'Religião Nórdica': {
        titulo: 'Você é ásatrúar?',
        descricao: 'Os vikings viam a morte com coragem. Quem morria em batalha era levado pelas Valquírias para Valhala, o salão de Odin, onde lutavam e festejavam todos os dias. Curiosidade: Eles acreditavam no Ragnarök, o fim do mundo e o início de um novo ciclo.'
    }
};

//agora eu vou fazer um array(lista) de perguntas que vão estar associadas as categorias que eu pré estabeleci

const quizData = [
    {
        pergunta: "O que acontece após a morte?",
        opcoes: [
            { texto: "A alma vai para o céu ou inferno, conforme as ações.", categoria: 'Catolicismo' },
            { texto: "O espírito reencarna para evoluir.", categoria: 'Espiritismo' },
            { texto: "A alma continua no plano espiritual com os orixás.", categoria: 'Candomblé' },
            { texto: "A alma é julgada por Deus e recompensada ou punida.", categoria: 'Islamismo' },
            { texto: "Os guerreiros vão para o Valhala.", categoria: 'Religião Nórdica' }
        ]
    },
    {
        pergunta: "Quem é Deus?",
        opcoes: [
            { texto: "Um único Criador de todas as coisas.", categoria: 'Catolicismo' },
            { texto: "Um espírito supremo de amor e sabedoria.", categoria: 'Espiritismo' },
            { texto: "Diversos deuses e forças da natureza.", categoria: 'Candomblé' },
            { texto: "O Criador supremo e misericordioso.", categoria: 'Islamismo' },
            { texto: "O deus supremo Odin e outros deuses.", categoria: 'Religião Nórdica' }
        ]
    },
    {
        pergunta: "Como se alcança a salvação ou iluminação?",
        opcoes: [
            { texto: "Pela fé e pelas boas obras.", categoria: 'Catolicismo' },
            { texto: "Pela prática do bem e evolução espiritual.", categoria: 'Espiritismo' },
            { texto: "Por devoção e oferendas aos orixás.", categoria: 'Candomblé' },
            { texto: "Pela obediência à vontade de Deus e oração.", categoria: 'Islamismo' },
            { texto: "Pela honra e coragem na vida.", categoria: 'Religião Nórdica' }
        ]
    },
    {
        pergunta: "O que é o bem e o mal?",
        opcoes: [
            { texto: "A obediência ou desobediência às leis de Deus.", categoria: "Catolicismo" },
            { texto: "A evolução ou atraso do espírito.", categoria: "Espiritismo" },
            { texto: "A harmonia ou desequilíbrio espiritual com os orixás.", categoria: "Candomblé" },
            { texto: "A conduta justa ou injusta diante de Deus.", categoria: "Islamismo" },
            { texto: "A honra ou a desonra perante os deuses.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Qual é o propósito da vida?",
        opcoes: [
            { texto: "Amar a Deus e praticar o bem.", categoria: "Catolicismo" },
            { texto: "Aprender e evoluir espiritualmente.", categoria: "Espiritismo" },
            { texto: "Viver em harmonia com os orixás e ancestrais.", categoria: "Candomblé" },
            { texto: "Servir e adorar o Criador.", categoria: "Islamismo" },
            { texto: "Alcançar glória e honra pessoal.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Como se deve tratar os outros seres humanos?",
        opcoes: [
            { texto: "Amar ao próximo como a si mesmo.", categoria: "Catolicismo" },
            { texto: "Ajudar os outros para evoluir espiritualmente.", categoria: "Espiritismo" },
            { texto: "Respeitar todos como parte da natureza e dos orixás.", categoria: "Candomblé" },
            { texto: "Agir com justiça e compaixão.", categoria: "Islamismo" },
            { texto: "Demonstrar lealdade e coragem.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "O que é o pecado?",
        opcoes: [
            { texto: "Desobedecer às leis de Deus.", categoria: "Catolicismo" },
            { texto: "Fazer o mal conscientemente e atrasar o espírito.", categoria: "Espiritismo" },
            { texto: "Causar desequilíbrio espiritual com os orixás.", categoria: "Candomblé" },
            { texto: "Desviar-se da vontade de Deus.", categoria: "Islamismo" },
            { texto: "Trair a honra e os valores dos deuses.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Como se purifica o espírito?",
        opcoes: [
            { texto: "Pela confissão e arrependimento.", categoria: "Catolicismo" },
            { texto: "Pela prática da caridade e aprendizado.", categoria: "Espiritismo" },
            { texto: "Por rituais, banhos e oferendas.", categoria: "Candomblé" },
            { texto: "Por orações e jejuns.", categoria: "Islamismo" },
            { texto: "Por bravura e sacrifício.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Qual é o papel dos líderes religiosos?",
        opcoes: [
            { texto: "Guiar espiritualmente e ensinar a fé.", categoria: "Catolicismo" },
            { texto: "Esclarecer e orientar o espírito.", categoria: "Espiritismo" },
            { texto: "Intermediar o contato com os orixás e ancestrais.", categoria: "Candomblé" },
            { texto: "Ensinar as escrituras e conduzir a comunidade.", categoria: "Islamismo" },
            { texto: "Liderar rituais e inspirar coragem.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "O que é o amor?",
        opcoes: [
            { texto: "O maior mandamento de Deus.", categoria: "Catolicismo" },
            { texto: "A força que une todos os seres.", categoria: "Espiritismo" },
            { texto: "O equilíbrio entre energia e natureza.", categoria: "Candomblé" },
            { texto: "Um dom divino e sinal de misericórdia.", categoria: "Islamismo" },
            { texto: "A lealdade e união entre guerreiros.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "O que é a alma?",
        opcoes: [
            { texto: "O sopro de vida criado por Deus.", categoria: "Catolicismo" },
            { texto: "A essência espiritual que evolui.", categoria: "Espiritismo" },
            { texto: "A energia que liga o corpo aos orixás.", categoria: "Candomblé" },
            { texto: "A criação de Deus que será julgada.", categoria: "Islamismo" },
            { texto: "O espírito que busca honra após a morte.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Qual é a forma correta de se aproximar de Deus?",
        opcoes: [
            { texto: "Pela oração e fé.", categoria: "Catolicismo" },
            { texto: "Pela prática do bem e pensamento elevado.", categoria: "Espiritismo" },
            { texto: "Por oferendas e rituais.", categoria: "Candomblé" },
            { texto: "Por obediência e devoção diária.", categoria: "Islamismo" },
            { texto: "Pela coragem e respeito aos deuses.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "Qual é o destino final da humanidade?",
        opcoes: [
            { texto: "O juízo final e a vida eterna.", categoria: "Catolicismo" },
            { texto: "A evolução espiritual contínua.", categoria: "Espiritismo" },
            { texto: "O retorno à origem divina e ancestral.", categoria: "Candomblé" },
            { texto: "O julgamento por Deus e recompensa.", categoria: "Islamismo" },
            { texto: "A renovação do mundo e o renascimento dos heróis.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "O que significa fazer o bem?",
        opcoes: [
            { texto: "Obedecer aos mandamentos divinos.", categoria: "Catolicismo" },
            { texto: "Ajudar o próximo e purificar o espírito.", categoria: "Espiritismo" },
            { texto: "Honrar os orixás e ajudar os necessitados.", categoria: "Candomblé" },
            { texto: "Ser justo e compassivo.", categoria: "Islamismo" },
            { texto: "Agir com coragem e lealdade.", categoria: "Religião Nórdica" }
        ]
    },
    {
        pergunta: "O que acontece com quem faz o mal?",
        opcoes: [
            { texto: "É condenado ao inferno.", categoria: "Catolicismo" },
            { texto: "Sofre para aprender em próximas vidas.", categoria: "Espiritismo" },
            { texto: "Recebe castigos espirituais dos orixás.", categoria: "Candomblé" },
            { texto: "É julgado e punido por Deus.", categoria: "Islamismo" },
            { texto: "Enfrenta a desonra e a ruína.", categoria: "Religião Nórdica" }
        ]
    }

]

//agora eu vou descobrir qual foi a maior contagem de respostas associadas a uma categoria.

function calcularResultado() {
    //aqui eu vou falar que cada categoria vai iniciar com zero, ou seja sem nenhum peso para interferir na resposta
    const categoryCounts = { 'Catolicismo': 0, 'Espiritismo': 0, 'Candomblé': 0, 'Islamismo': 0, 'Religião Nórdica': 0 };

    //aqui eu vou pegar todas as alternativas que foram escolhidas (radio buttons)
    const checkedOptions = document.querySelectorAll('input[type="radio"]:checked');

    //isso aqui me permite ver se EXISTE alguma coisa escolhida no quiz e caso isso for ao contrario, pode mandar um alerta falando que é para enviar tudo estando selecionado
    if (checkedOptions.length !== quizData.length) {
        alert('Por favor, responda a todas as perguntas!');
        return;
    }

    //o forEach serve para analisar cada item de uma lista. nesse caso ele vai vereficar se existe algum item com valor, e caso esse mesmo item obtenha valor ele vai adicionar mais uma coisa, independente do que for vai existir o número 1 nele
    checkedOptions.forEach(input => {
        const categoriaEscolhida = input.value;
        categoryCounts[categoriaEscolhida]++;
    });

    let resultadoFinal = '';
    let maxContagem = -1;

    //um laço de repetição, para as categorias do categoryCounts, ele só vai repetir se alguma categoria do categoryCounts for maior que a maxContagem, ou seja a categoria foi definida como 0 lá em cima e o maxContagem como -1, ou seja a categoria do categoryCounts é maior que o maxContagem, então é verdadeiro e ele vai rolar o laço de repetição, fazendo o maxContagem alterar seu valor virando 0, e o resultado final é igual a 0
    for (const categoria in categoryCounts) {
        if (categoryCounts[categoria] > maxContagem) {
            maxContagem = categoryCounts[categoria];
            resultadoFinal = categoria;
        }
    }

    //vamos exibir toda essa bagaça 
    const result = finalResults[resultadoFinal];
    document.getElementById('final-result').innerHTML = ` <strong>${result.titulo}</strong>
    <p>${result.descricao}</p>
    `;

    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('submit-button').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
}

document.getElementById('submit-button').addEventListener('click', calcularResultado);

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    let htmlContent = '';

    quizData.forEach((item, index) => {
        htmlContent += `<div class="question-block"><h4>${index + 1}. ${item.pergunta}</h4>`;
        item.opcoes.forEach(opcao => {
            htmlContent += `
            <label class="option-label">
                <input type="radio" name="q${index}" value="${opcao.categoria}">
                ${opcao.texto}
            </label><br>
            `;
        })
        htmlContent += `</div>`;
    });

    container.innerHTML = htmlContent;
    document.getElementById('submit-button').style.display = 'block';
}

renderQuiz();

