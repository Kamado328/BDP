// Banca da Ponte - Main JavaScript
class BancaDaPonte {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupAnimations();
        this.setupSearch();
    }

    init() {
        console.log('🚀 Banca da Ponte - Inicializando...');
        
        // Verificar se o DOM está pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
        } else {
            this.onDOMReady();
        }
    }

    onDOMReady() {
        console.log('✅ DOM Carregado');
        this.setupComponents();
        this.loadFeaturedContent();
        this.setupLazyLoading();
    }

    setupEventListeners() {
        // Mobile Menu Toggle
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                mobileToggle.textContent = navMenu.classList.contains('active') ? 'FECHAR' : 'MENU';
            });
        }

        // Search functionality
        const searchInput = document.querySelector('.search-input');
        const searchButton = document.querySelector('.search-button');
        
        if (searchInput && searchButton) {
            searchButton.addEventListener('click', () => this.performSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }

        // Smooth scroll para links internos
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Header scroll effect
        this.setupHeaderScroll();
    }

    setupHeaderScroll() {
        const header = document.querySelector('.header-main');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                header.style.background = 'rgba(26, 26, 26, 0.98)';
                header.style.backdropFilter = 'blur(15px)';
            } else {
                header.style.background = 'rgba(26, 26, 26, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            }

            lastScroll = currentScroll;
        });
    }

    setupAnimations() {
        // Intersection Observer para animações ao scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observar elementos para animação
        document.querySelectorAll('.hero-text, .hero-image, .featured-badge').forEach(el => {
            observer.observe(el);
        });
    }

    setupComponents() {
        // Inicializar tooltips
        this.setupTooltips();
        
        // Inicializar carrossel de destaques
        this.setupFeaturedCarousel();
        
        // Inicializar sistema de notificações
        this.setupNotifications();
    }

    setupTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.getAttribute('data-tooltip'));
            });
            
            element.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--accent-yellow);
            color: var(--primary-dark);
            padding: 8px 12px;
            border: 3px solid var(--border-color);
            font-family: var(--font-oswald);
            font-weight: 700;
            font-size: 14px;
            z-index: 10000;
            pointer-events: none;
            box-shadow: var(--shadow-hard);
        `;

        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    }

    hideTooltip() {
        const tooltip = document.querySelector('.tooltip');
        if (tooltip) tooltip.remove();
    }

    setupSearch() {
        this.searchData = {
            categories: ['Marvel', 'DC', 'Mangás', 'Lançamentos', 'Independentes'],
            suggestions: ['Homem de Ferro', 'Batman', 'One Piece', 'Vingadores', 'Spider-Man'],
            recent: []
        };

        // Auto-complete para busca
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.showSearchSuggestions(e.target.value);
            });
        }
    }

    showSearchSuggestions(query) {
        if (query.length < 2) {
            this.hideSearchSuggestions();
            return;
        }

        const suggestions = this.searchData.suggestions.filter(item => 
            item.toLowerCase().includes(query.toLowerCase())
        );

        if (suggestions.length > 0) {
            this.displaySearchSuggestions(suggestions);
        } else {
            this.hideSearchSuggestions();
        }
    }

    displaySearchSuggestions(suggestions) {
        this.hideSearchSuggestions();

        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'search-suggestions';
        suggestionsContainer.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--text-white);
            border: 3px solid var(--border-color);
            border-top: none;
            max-height: 200px;
            overflow-y: auto;
            z-index: 1000;
        `;

        suggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.textContent = suggestion;
            item.style.cssText = `
                padding: 10px 15px;
                color: var(--primary-dark);
                font-family: var(--font-oswald);
                font-weight: 500;
                cursor: pointer;
                border-bottom: 1px solid #e5e5e5;
            `;

            item.addEventListener('click', () => {
                document.querySelector('.search-input').value = suggestion;
                this.performSearch();
            });

            suggestionsContainer.appendChild(item);
        });

        document.querySelector('.search-container').appendChild(suggestionsContainer);
    }

    hideSearchSuggestions() {
        const suggestions = document.querySelector('.search-suggestions');
        if (suggestions) suggestions.remove();
    }

    performSearch() {
        const searchInput = document.querySelector('.search-input');
        const query = searchInput.value.trim();

        if (!query) {
            this.showNotification('Digite algo para buscar!', 'warning');
            return;
        }

        // Adicionar às buscas recentes
        this.addToRecentSearches(query);

        // Simular busca
        console.log(`🔍 Buscando por: ${query}`);
        this.showNotification(`Buscando por "${query}"...`, 'info');

        // Aqui você faria a chamada real à API
        setTimeout(() => {
            this.showNotification(`Encontrados 42 resultados para "${query}"`, 'success');
        }, 1000);
    }

    addToRecentSearches(query) {
        if (!this.searchData.recent.includes(query)) {
            this.searchData.recent.unshift(query);
            if (this.searchData.recent.length > 5) {
                this.searchData.recent.pop();
            }
        }
    }

    setupFeaturedCarousel() {
        // Implementar carrossel de produtos em destaque
        const featuredItems = [
            { title: 'Homem de Ferro #1', price: 'R$ 89,90', image: 'iron-man-1.jpg' },
            { title: 'Batman Ano Um', price: 'R$ 79,90', image: 'batman-year-one.jpg' },
            { title: 'One Piece #105', price: 'R$ 45,90', image: 'one-piece-105.jpg' }
        ];

        // Aqui você implementaria o carrossel real
        console.log('🎠 Carrossel configurado com', featuredItems.length, 'itens');
    }

    setupNotifications() {
        // Criar container para notificações
        const notificationContainer = document.createElement('div');
        notificationContainer.id = 'notification-container';
        notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            pointer-events: none;
        `;
        document.body.appendChild(notificationContainer);
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const colors = {
            info: 'var(--accent-blue)',
            success: '#22c55e',
            warning: '#f59e0b',
            error: 'var(--accent-red)'
        };

        notification.style.cssText = `
            background: ${colors[type]};
            color: white;
            padding: 15px 20px;
            margin-bottom: 10px;
            border: 3px solid var(--border-color);
            font-family: var(--font-oswald);
            font-weight: 700;
            box-shadow: var(--shadow-hard-lg);
            pointer-events: auto;
            animation: slideInRight 0.3s ease-out;
            max-width: 300px;
        `;

        notification.textContent = message;
        container.appendChild(notification);

        // Auto-remove após 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    loadFeaturedContent() {
        // Simular carregamento de conteúdo em destaque
        console.log('📦 Carregando conteúdo em destaque...');
        
        // Aqui você faria chamadas à API real
        setTimeout(() => {
            console.log('✅ Conteúdo em destaque carregado');
        }, 500);
    }

    setupLazyLoading() {
        // Lazy loading para imagens
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Utilitários
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Inicializar a aplicação
new BancaDaPonte();

// Exportar para uso global
window.BancaDaPonte = BancaDaPonte;
