document.addEventListener('DOMContentLoaded', () => {
    const cardsContainer = document.querySelector('.cards');
    
    const nomesPadrao = ['Pipoca', 'Caramelo', 'Chocolate', 'Rex', 'Mel', 'Marley', 'Thor', 'Luna', 'Maya', 'Toby'];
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
                const descAleatoria = descricoes[Math.floor(Math.random() * descricoes.length)];
                
                let nomeExibido = '';
                if (pet.breeds && pet.breeds.length > 0) {
                    nomeExibido = pet.breeds[0].name;
                } else {
                    const indiceAleatorio = Math.floor(Math.random() * nomesPadrao.length);
                    nomeExibido = nomesPadrao.splice(indiceAleatorio, 1)[0];
                }

                const textoWhats = encodeURIComponent(`Olá, tenho interesse em adotar o ${nomeExibido}!`);
                const linkWhatsapp = `https://wa.me/5588997263753?text=${textoWhats}`;

                cardsContainer.innerHTML += `
                    <article class="card">
                        <img src="${pet.url}" alt="Cachorro">
                        <h3>${nomeExibido}</h3>
                        <p>${descAleatoria}</p>
                        <a href="${linkWhatsapp}" target="_blank" class="btn-adotar">Adotar</a>
                    </article>
                `;
            });
        })
        .catch(() => {
            cardsContainer.innerHTML = '<p>Erro ao carregar os animais. Tente novamente.</p>';
        });
});
