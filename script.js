document.addEventListener('DOMContentLoaded', () => {
    const cardsContainer = document.querySelector('.cards');
    
    const nomes = ['Mel', 'Rex', 'Bob', 'Luke', 'Marley', 'Thor', 'Luna', 'Maya', 'Pipoca', 'Caramelo'];
    const descricoes = [
        'Muito dócil, companheiro e adora brincar no quintal.',
        'Super carinhoso, vacinado e procurando um lar amoroso.',
        'Filhote cheio de energia, ideal para quem tem crianças.',
        'Calmo, adora um cochilo e se dá bem com outros animais.',
        'Protetor, inteligente e muito obediente desde pequeno.'
        ];


    
    fetch('https://api.thedogapi.com/v1/images/search?limit=3')
        .then(res => res.json())
        .then(dados => {
            cardsContainer.innerHTML = '';
            dados.forEach(pet => {
            const nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)];
            const descAleatoria = descricoes[Math.floor(Math.random() * descricoes.length)];

                cardsContainer.innerHTML += `
                    <article class="card">
                    <img src="${pet.url}" alt="Cachorro">
                    <h3>${nomeAleatorio}</h3>
                    <p>${descAleatoria}</p>
                <button>Adotar</button>
                    </article>
                `;
            });
            })

        
        .catch(() => {
        cardsContainer.innerHTML = '<p>Erro ao carregar os animais. Tente novamente.</p>';
        });
});
