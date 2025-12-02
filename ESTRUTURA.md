# 📂 Estrutura do Projeto - Maria nas Nuvens

## Organização de Arquivos

```
maria-nas-nuvens/
│
├── 📄 index.html                 # Página principal (HTML)
│
├── 📁 assets/                    # Recursos estáticos
│   ├── 📁 css/
│   │   └── styles.css           # Todos os estilos CSS
│   │
│   ├── 📁 js/
│   │   └── app.js               # Lógica JavaScript (NFTs, carteira, etc)
│   │
│   └── 📁 images/               # Imagens locais (se necessário)
│
├── 📁 config/                    # Configurações (pasta vazia por enquanto)
│
├── 📄 .env                       # Variáveis de ambiente (endereço do contrato)
├── 📄 .gitignore                # Arquivos ignorados pelo Git
├── 📄 package.json              # Configuração npm e scripts
├── 📄 README.md                 # Documentação principal
└── 📄 ESTRUTURA.md              # Este arquivo
```

## 📝 Descrição dos Arquivos

### `index.html`
- Arquivo HTML principal
- Contém a estrutura da página
- Importa CSS e JS externos

### `assets/css/styles.css`
- Todos os estilos CSS
- Variáveis CSS para cores e temas
- Responsividade mobile-first
- Animações e transições

### `assets/js/app.js`
- Lógica principal da aplicação
- Lista de NFTs
- Função de conexão com MetaMask
- Renderização da galeria
- Event listeners

### `.env`
- Variáveis de ambiente
- Endereço do contrato NFT
- Configurações sensíveis

### `package.json`
- Metadados do projeto
- Scripts npm para iniciar servidor
- Dependências (se necessário no futuro)

## 🚀 Como Usar

1. **Editar configurações**: 
   - Abra `assets/js/app.js`
   - Altere `CONTRACT_ADDRESS` com o endereço do seu contrato

2. **Iniciar servidor local**:
   ```bash
   npm start
   ```

3. **Abrir no navegador**:
   - Acesse `http://localhost:8080`

## 🔄 Fluxo de Funcionamento

1. Usuário abre `index.html`
2. HTML carrega `styles.css` e `app.js`
3. JavaScript executa ao carregar a página
4. `renderNFTs()` cria os cards de NFTs
5. Usuário pode conectar carteira via MetaMask
6. Links do OpenSea usam o endereço do contrato configurado

## 📌 Próximos Passos

- [ ] Adicionar endereço real do contrato
- [ ] Personalizar textos e cores
- [ ] Adicionar mais NFTs se necessário
- [ ] Configurar deploy (GitHub Pages, Netlify, etc)

