# Banca da Ponte - Site Oficial

> A maior variedade de quadrinhos geek e urbanos de Guaratinguetá

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5 Semântico** - Estrutura moderna e acessível
- **CSS3 com Design System** - Arquitetura modular com CSS Variables
- **Bootstrap 5.3.2** - Framework CSS responsivo
- **JavaScript ES6+** - Interatividade e componentes dinâmicos
- **Web Components** - Sistema de componentes reutilizáveis

### Ferramentas de Desenvolvimento
- **Live Server** - Servidor de desenvolvimento
- **HTTP Server** - Servidor de produção
- **CleanCSS** - Minificação de CSS
- **UglifyJS** - Minificação de JavaScript

## 📁 Estrutura do Projeto

```
BDP/
├── assets/
│   ├── css/
│   │   └── main.css              # CSS principal com design system
│   ├── js/
│   │   └── main.js               # JavaScript principal
│   ├── images/                   # Imagens do site
│   └── fonts/                    # Fontes customizadas
├── components/
│   ├── header.html               # Componente Header
│   ├── hero.html                 # Componente Hero Section
│   └── [outros componentes]      # Componentes reutilizáveis
├── data/
│   └── products.json             # Dados dos produtos
├── pages/                        # Páginas adicionais
├── index.html                    # Página principal
├── package.json                  # Dependências e scripts
└── README.md                     # Documentação
```

## 🎨 Design System

### Cores
- **Primary Dark**: `#0a0a0a`
- **Secondary Dark**: `#1a1a1a`
- **Accent Yellow**: `#facc15`
- **Accent Red**: `#dc2626`
- **Accent Blue**: `#2563eb`

### Tipografia
- **Bebas Neue**: Logotipos e títulos grandes
- **Oswald**: Títulos e destaques
- **Roboto Condensed**: Texto corporativo

### Estilos Visuais
- Bordas pretas grossas (4px)
- Sombras projetadas sem desfoque
- Gradientes sutis
- Animações suaves

## 🛠️ Instalação e Desenvolvimento

### Pré-requisitos
- Node.js 16+ 
- npm ou yarn

### Instalar dependências
```bash
npm install
```

### Scripts Disponíveis

#### Desenvolvimento
```bash
npm run dev          # Inicia servidor de desenvolvimento
npm start            # Alias para npm run dev
```

#### Produção
```bash
npm run build        # Minifica CSS e JS
npm run serve        # Servidor de produção estático
```

#### Build Individual
```bash
npm run minify-css   # Minifica apenas CSS
npm run minify-js    # Minifica apenas JavaScript
```

## 🎯 Funcionalidades Principais

### ✅ Implementadas
- **Header Responsivo** - Menu adaptativo com busca
- **Hero Section** - Destaque principal com animações
- **Sistema de Busca** - Auto-complete e sugestões
- **Carregamento Dinâmico** - Componentes carregados via fetch
- **Design Responsivo** - Mobile-first approach
- **SEO Otimizado** - Meta tags Open Graph e Twitter Cards
- **Acessibilidade** - Skip links e navegação por teclado

### 🚧 Planejadas
- Catálogo de produtos completo
- Sistema de filtros avançados
- Carrinho de compras
- Integração com sistema de pagamento
- Painel administrativo
- API REST para produtos

## 🎨 Inspiração e Referências

O design foi inspirado no site da **Panini Comics**, adaptado com:

- **Estética Urbana/Geek** - Cores vibrantes e visual agressivo
- **Identidade Local** - Referências a Guaratinguetá ("Pedregulho")
- **Experiência Moderna** - Componentes dinâmicos e interativos
- **Performance** - Carregamento otimizado e lazy loading

## 🔧 Customização

### Adicionar Novas Cores
Edite `assets/css/main.css` nas CSS Variables:
```css
:root {
  --nova-cor: #hexadecimal;
}
```

### Criar Novo Componente
1. Crie arquivo em `components/novo-componente.html`
2. Adicione ao `index.html` no loader de componentes
3. Estilize no `assets/css/main.css`

### Adicionar Funcionalidade
1. Edite `assets/js/main.js`
2. Adicione novos métodos à classe `BancaDaPonte`
3. Use eventos e observadores conforme necessário

## 📱 Responsividade

O site segue uma abordagem **mobile-first**:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🚀 Deploy

### Desenvolvimento
```bash
npm run dev
```
Acesse: `http://localhost:3000`

### Produção
```bash
npm run build
npm run serve
```
Acesse: `http://localhost:8080`

## 📈 Performance

- **Lazy Loading** para imagens
- **Preload** de recursos críticos
- **Minificação** automática de CSS/JS
- **Cache** otimizado com headers adequados

## 🤝 Contribuição

1. Fork o projeto
2. Crie branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para o branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📝 Licença

MIT License - Veja o arquivo [LICENSE](LICENSE) para detalhes

## 📞 Contato

- **Local**: Guaratinguetá - SP
- **Telefone**: (xx) xxxx-xxxx
- **Email**: contato@bancadaponte.com.br

---

**Desenvolvido com ❤️ para a comunidade geek de Guaratinguetá**
