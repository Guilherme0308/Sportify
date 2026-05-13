const user_name = "Guilherme";
const playlist_name = "Musicas curtidas";



const playlists = [
    {
        titulo: "Top Hits 2026",
        autor: "Guilherme Alves",
        capa: "/img/baixados.jpg"
    },
    {
        titulo: "Estudos & Code",
        autor: "Guilherme Alves",
        capa: "img/user.jpg"
    },
    {
        titulo: "Melhores do Rock",
        autor: "Guilherme Alves",
        capa: "/img/rock.jpg"
    },
    {
        titulo: "Brazilian Phonk",
        autor: "Guilherme Alves",
        capa: "/img/ale.jpeg"
    }
];

const library = document.getElementById('library-list-container')
const container = document.getElementById('playlist-container');


// ... (mantenha seus arrays de playlists e constantes de nome no topo)

function carregarBannerAleatorio() {
    const bannerTitulo = document.getElementById("playlist-title-main");
    const bannerUser = document.getElementById("user-name");
    const bannerImg = document.getElementById("banner-img"); // Novo elemento

    if (!bannerTitulo || !bannerUser || !bannerImg) return;

    // 1. Sorteia a playlist
    const indiceAleatorio = Math.floor(Math.random() * playlists.length);
    const playlistEscolhida = playlists[indiceAleatorio];

    // 2. Atualiza os Textos
    bannerTitulo.innerText = playlistEscolhida.titulo;
    bannerUser.innerText = ` ouça agora, ${user_name}`;
    
    // 3. Atualiza a Imagem do Banner
    bannerImg.src = playlistEscolhida.capa;
    bannerImg.alt = `Capa da playlist ${playlistEscolhida.titulo}`;
}

// Chame a nova função junto com as outras
carregarLibrary();
carregarPlaylists();
carregarBannerAleatorio();

// Atualiza apenas o texto de boas-vindas fixo
document.getElementById("user_nameHome").innerText = `Bem-vindo, ${user_name}!`;


function carregarLibrary() {
    // 1. Limpa o conteúdo antes de começar
    library.innerHTML = "";

    // 2. O loop deve ser no array 'playlists'
    playlists.forEach(p => { 
        const libraryHTML = `
            <div class="playlist-item">
                <img src="${p.capa}" alt="Capa">
                <div class="playlist-info">
                    <span class="playlist-title">${p.titulo}</span>
                    <span class="subtitle">📌 Playlist • ${p.autor}</span>
                </div>
            </div>
        `;
        // 3. Adiciona ao elemento da biblioteca
        library.innerHTML += libraryHTML;
    });
}

function carregarPlaylists() {
    // Limpa o container antes de carregar
    container.innerHTML = "";

    playlists.forEach(playlist => {
        // Criamos a estrutura do card usando Template Literals
        const cardHTML = `
            <div class="playlist-card">
                <div class="card-image">
                    <img src="${playlist.capa}" alt="Capa de ${playlist.titulo}">
                    <button class="play-button">▶</button>
                </div>
                <div class="card-text">
                    <strong>${playlist.titulo}</strong>
                    <p>Playlist • ${playlist.autor}</p>
                </div>
            </div>
        `;

        // Adiciona o card ao container
        container.innerHTML += cardHTML;
    });
}

// Chama a função ao carregar a página
carregarLibrary();
carregarPlaylists();

document.getElementById("user_nameHome").innerText = `Bem-vindo, ${user_name}!`;
document.getElementById("user-name").innerText = ` ouça agora, ${user_name}`;
document.getElementById("playlist-title-main").innerText =`${playlist_name}`