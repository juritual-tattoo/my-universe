# Maria nas Nuvens - Coleção NFT

Site moderno e refinado para exibir e conectar com NFTs do OpenSea.

## 📁 Estrutura do Projeto

```
maria-nas-nuvens/
├── assets/
│   ├── css/
│   │   └── styles.css          # Estilos principais
│   ├── js/
│   │   └── app.js              # Lógica da aplicação
│   └── images/                 # Imagens locais (se necessário)
├── config/
│   └── config.js               # Configurações do projeto
├── index.html                  # Página principal
├── .env                        # Variáveis de ambiente
├── .gitignore                  # Arquivos ignorados pelo Git
├── package.json               # Dependências e scripts
└── README.md                   # Este arquivo
```

## 🚀 Como Iniciar

### Opção 1: Servidor HTTP Simples

```bash
# Instalar dependências (opcional)
npm install

# Iniciar servidor local
npm start
# ou
npm run dev
```

O site estará disponível em `http://localhost:8080`

### Opção 2: Python HTTP Server

```bash
# Python 3
python3 -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

### Opção 3: Abrir Diretamente

Simplesmente abra o arquivo `index.html` no seu navegador (algumas funcionalidades podem não funcionar devido a políticas CORS).

## ⚙️ Configuração

### 1. Configurar Endereço do Contrato

Edite o arquivo `assets/js/app.js` e substitua o endereço do contrato:

```javascript
const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000';
```

Ou edite o arquivo `.env`:

```env
YOUR_CONTRACT_ADDRESS=0x1234567890123456789012345678901234567890
```

### 2. Personalizar NFTs

Edite o array `nftImages` no arquivo `assets/js/app.js`:

```javascript
const nftImages = [
    {
        name: "Nome do NFT",
        image: "URL_DA_IMAGEM",
        id: 1
    },
    // ... mais NFTs
];
```

## 🎨 Personalização

### Cores

Edite as variáveis CSS em `assets/css/styles.css`:

```css
:root {
    --primary: #6366f1;
    --primary-dark: #4f46e5;
    --secondary: #8b5cf6;
    /* ... */
}
```

### Textos

Todos os textos podem ser editados diretamente no arquivo `index.html`.

## 🔧 Funcionalidades

- ✅ Conexão com MetaMask
- ✅ Galeria de NFTs responsiva
- ✅ Links diretos para OpenSea
- ✅ Design moderno e limpo
- ✅ Animações suaves
- ✅ Loading states
- ✅ Totalmente responsivo

## 📝 Notas Importantes

1. **CORS**: Para desenvolvimento local, use um servidor HTTP (não abra o arquivo diretamente)
2. **MetaMask**: O site requer MetaMask instalado para conectar carteiras
3. **Contrato**: Certifique-se de que o endereço do contrato está correto antes de fazer deploy

## 🌐 Deploy

### GitHub Pages

1. Faça push do código para um repositório GitHub
2. Vá em Settings > Pages
3. Selecione a branch `main` e pasta `root`
4. Acesse `https://seu-usuario.github.io/maria-nas-nuvens`

### Netlify/Vercel

1. Conecte seu repositório GitHub
2. Configure o build command (não necessário para site estático)
3. Deploy automático a cada push

## 📄 Licença

Todos os direitos reservados.
