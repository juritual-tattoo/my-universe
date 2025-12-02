// Configuração - usando valor do .env ou padrão
const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';

// Lista de imagens do IPFS
const nftImages = [
    {
        name: "NFT #1",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/438144CC-2FE8-4DC0-BCBA-331BBBECABD4.PNG",
        id: 1
    },
    {
        name: "NFT #2",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/68932CB5-0773-4C66-84E5-775833688FD4.PNG",
        id: 2
    },
    {
        name: "NFT #3",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/7260D217-5D7E-4A28-9E79-7D0A2B86090F.PNG",
        id: 3
    },
    {
        name: "NFT #4",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/82CA9B66-5C14-4114-89BD-B2820578A869.PNG",
        id: 4
    },
    {
        name: "NFT #5",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/8448EF7D-F795-4E99-9659-2F3AF6DF8B4B.PNG",
        id: 5
    },
    {
        name: "NFT #6",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/8C532376-E17E-469C-AF9D-B8AE483E28FD.PNG",
        id: 6
    },
    {
        name: "NFT #7",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/96ABE1EB-B857-4BC5-BCB5-3717F6CE4804.PNG",
        id: 7
    },
    {
        name: "NFT #8",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/976DB44E-DEE4-4D8C-86AA-748444B512CF.PNG",
        id: 8
    },
    {
        name: "NFT #9",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/9B462F2F-5F4B-4403-B4E0-89CD39F4D647.PNG",
        id: 9
    },
    {
        name: "NFT #10",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/A444519A-F3E8-472A-9785-BBEC757EF7DF.PNG",
        id: 10
    },
    {
        name: "NFT #11",
        image: "https://white-leading-wasp-767.mypinata.cloud/ipfs/bafybeidooumpupc6t2366ewyqyvsnkimodr5dolv2elacbs3cae5eb3v4m/BC51924B-239A-46AC-AC9B-6D9DE3AF363F.PNG",
        id: 11
    }
];

// Função para renderizar NFTs
function renderNFTs() {
    const container = document.getElementById('nftContainer');
    
    if (!nftImages || nftImages.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum NFT encontrado.</p></div>';
        return;
    }

    container.innerHTML = '<div class="nft-grid"></div>';
    const grid = container.querySelector('.nft-grid');

    nftImages.forEach((nft, index) => {
        const card = document.createElement('div');
        card.className = 'nft-card';
        card.style.animationDelay = `${index * 0.1}s`;

        // URL do OpenSea usando endereço do contrato
        const openseaUrl = `https://opensea.io/assets/ethereum/${CONTRACT_ADDRESS}/${nft.id}`;

        card.innerHTML = `
            <div class="nft-image-wrapper">
                <img src="${nft.image}" alt="${nft.name}" class="nft-image" loading="lazy">
            </div>
            <div class="nft-info">
                <h3 class="nft-name">${nft.name}</h3>
                <p class="nft-id">ID: ${nft.id}</p>
                <div class="nft-actions">
                    <a href="${openseaUrl}" target="_blank" rel="noopener noreferrer" class="btn-opensea">
                        Ver no OpenSea
                    </a>
                </div>
            </div>
        `;

        // Adicionar efeito de clique divertido
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });

        grid.appendChild(card);
    });
}

// Função para conectar carteira
async function connectWallet() {
    const button = document.getElementById('connectWallet');
    
    if (typeof window.ethereum !== 'undefined') {
        try {
            const accounts = await window.ethereum.request({
                method: 'eth_requestAccounts'
            });
            
            if (accounts.length > 0) {
                const address = accounts[0];
                const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;
                button.textContent = shortAddress;
                button.classList.add('wallet-connected');
                button.onclick = () => {
                    alert(`Carteira conectada: ${address}`);
                };
            }
        } catch (error) {
            console.error('Erro ao conectar carteira:', error);
            alert('Erro ao conectar carteira. Por favor, tente novamente.');
        }
    } else {
        alert('MetaMask não encontrado. Por favor, instale a extensão MetaMask.');
    }
}

// Função para criar efeitos de partículas ao clicar
function createParticles(x, y) {
    const emojis = ['✨', '⭐', '🌟', '💫', '🎉'];
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '2rem';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.animation = `particleFloat 1s ease-out forwards`;
        particle.style.animationDelay = `${i * 0.1}s`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Adicionar animação de partículas ao CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0.5) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Conectar carteira
    const connectBtn = document.getElementById('connectWallet');
    if (connectBtn) {
        connectBtn.addEventListener('click', (e) => {
            createParticles(e.clientX, e.clientY);
            connectWallet();
        });
    }

    // Carregar NFTs
    setTimeout(() => {
        renderNFTs();
    }, 500);

    // Verificar se já está conectado
    if (typeof window.ethereum !== 'undefined') {
        window.ethereum.request({ method: 'eth_accounts' })
            .then(accounts => {
                if (accounts.length > 0) {
                    const button = document.getElementById('connectWallet');
                    const address = accounts[0];
                    const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;
                    button.textContent = shortAddress;
                    button.classList.add('wallet-connected');
                }
            });
    }

    // Adicionar efeito de partículas em cliques gerais
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-opensea') || e.target.classList.contains('nft-card')) {
            createParticles(e.clientX, e.clientY);
        }
    });
});

// Exportar funções para uso global se necessário
window.renderNFTs = renderNFTs;
window.connectWallet = connectWallet;
