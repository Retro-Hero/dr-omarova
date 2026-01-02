// ===== Система партикл =====
class SterileParticles {
    constructor() {
        this.canvas = document.getElementById('particlesCanvas');
        if (!this.canvas) {
            console.warn('Canvas для частиц не найден');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        
        // Проверка производительности
        const isLowPerformance = this.checkPerformance();
        this.particleCount = isLowPerformance ? 15 : (window.innerWidth < 768 ? 25 : 50);
        
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }
    
    checkPerformance() {
        // Проверяем если моб и слабые
        if ('hardwareConcurrency' in navigator && navigator.hardwareConcurrency < 4) {
            return true;
        }
        
        // Проверка на мобильные устройства
        const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
        return mobileRegex.test(navigator.userAgent);
    }
    
    init() {
        this.resize();
        this.createParticles();
    }
    
    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.createParticles();
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 1.5 + 0.5,
                speedX: (Math.random() * 0.12 - 0.06) * (window.innerWidth < 768 ? 0.7 : 1),
                speedY: (Math.random() * 0.12 - 0.06) * (window.innerWidth < 768 ? 0.7 : 1),
                opacity: Math.random() * 0.15 + 0.05,
                color: `rgba(173, 216, 230, ${Math.random() * 0.2 + 0.08})`
            });
        }
    }
    
    animate() {
        if (!this.canvas) return;
        
        // Чистка канваса
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let particle of this.particles) {
            // Плавное движение
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Мягкое отражение от границ
            if (particle.x < 0 || particle.x > this.canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.speedY *= -1;
            
            // точка с эффектом свечения
            this.ctx.beginPath();
            const gradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 2
            );
            gradient.addColorStop(0, particle.color);
            gradient.addColorStop(1, 'rgba(173, 216, 230, 0)');
            
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fill();
        }
        
        this.ctx.globalAlpha = 1;
        requestAnimationFrame(() => this.animate());
    }
}

// Сакура
function createPetals() {
    const container = document.getElementById('petalsContainer');
    if (!container) {
        console.warn('Контейнер для лепестков не найден');
        return;
    }
    
    const petalCount = window.innerWidth < 768 ? 20 : 35;
    container.innerHTML = '';
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');

        const size = Math.random() * 12 + 6;
        const startX = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        const rotation = Math.random() * 360;

        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.7}px`;
        petal.style.left = `${startX}vw`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.transform = `rotate(${rotation}deg)`;

        const hue = Math.floor(Math.random() * 20 + 330);
        const saturation = Math.floor(Math.random() * 30 + 70);
        const lightness = Math.floor(Math.random() * 25 + 75);
        
        petal.style.background = `linear-gradient(145deg, 
            hsl(${hue}, ${saturation}%, ${lightness}%), 
            hsl(${hue}, ${saturation}%, ${lightness-15}%))`;
        
        petal.style.opacity = Math.random() * 0.3 + 0.3;
        petal.style.filter = `blur(${Math.random() * 0.6 + 0.2}px)`;

        container.appendChild(petal);
    }
    
    console.log(`Создано ${petalCount} лепестков сакуры`);
}

// ===== РАБОТА КНОПКИ-МИГАЛКИ =====
function initSirenButton() {
    const sirenBtn = document.getElementById('sirenBtn');
    if (!sirenBtn) {
        console.warn('Кнопка сирены не найдена');
        return;
    }
    
    let isVisible = false;

    sirenBtn.addEventListener('click', function() {
        isVisible = !isVisible;
        this.classList.toggle('active', isVisible);
        
        if (isVisible && 'vibrate' in navigator) {
            navigator.vibrate([30, 30, 30]);
        }
    });
    
    // Авто-скрытие номера при клике вне кнопки
    document.addEventListener('click', function(event) {
        if (!sirenBtn.contains(event.target) && isVisible) {
            isVisible = false;
            sirenBtn.classList.remove('active');
        }
    });
}

// ===== СИСТЕМА ВКЛАДОК =====
class TabSystem {
    constructor() {
        this.tabs = document.querySelectorAll('.tab-section');
        this.contentDisplay = document.getElementById('contentDisplay');
        this.activeTab = null;
        
        this.init();
    }
    
    init() {
        // Добавляем обработчики кликов на вкладки
        this.tabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.handleTabClick(e, tab));
        });
        
        // Обработка хеша URL при загрузке
        this.handleInitialHash();
    }
    
    handleTabClick(e, clickedTab) {
        e.preventDefault();
        const tabName = clickedTab.dataset.tab;
        
        // Если кликнули на активную вкладку - закрываем
        if (this.activeTab === tabName) {
            this.closeActiveTab();
            return;
        }
        
        // Деактивируем все вкладки
        this.deactivateAllTabs();
        
        // Активируем выбранную вкладку
        clickedTab.classList.add('active');
        this.activeTab = tabName;
        
        // Загружаем контент
        this.loadContent(tabName);
        
        // Обновляем URL хеш
        this.updateUrlHash(tabName);
        
        // Тактильная обратная связь
        if ('vibrate' in navigator) {
            navigator.vibrate(20);
        }
        
        // Прокрутка к контенту на мобильных
        if (window.innerWidth < 768) {
            setTimeout(() => {
                this.contentDisplay.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest'
                });
            }, 300);
        }
    }
    
    deactivateAllTabs() {
        this.tabs.forEach(tab => {
            tab.classList.remove('active');
        });
    }
    
    loadContent(tabName) {
        const template = document.getElementById(`${tabName}-content`);
        if (!template) {
            console.error(`Шаблон контента для "${tabName}" не найден`);
            return;
        }
        
        // Очищаем и наполняем область контента
        this.contentDisplay.innerHTML = '';
        const content = template.content.cloneNode(true);
        this.contentDisplay.appendChild(content);
        
        // Активируем область контента
        this.contentDisplay.classList.add('active');
        
        // Проверка загрузки изображений
        this.checkImages();
        
        console.log(`Загружен контент для вкладки: ${tabName}`);
    }
    
    closeActiveTab() {
        this.deactivateAllTabs();
        this.contentDisplay.innerHTML = '';
        this.contentDisplay.classList.remove('active');
        this.activeTab = null;
        this.clearUrlHash();
    }
    
    checkImages() {
        const images = this.contentDisplay.querySelectorAll('img');
        images.forEach(img => {
            img.onerror = function() {
                console.warn(`Не удалось загрузить изображение: ${this.src}`);
                this.style.display = 'none';
                
                if (this.classList.contains('doctor-photo')) {
                    const parent = this.parentElement;
                    const placeholder = document.createElement('div');
                    placeholder.className = 'photo-placeholder';
                    placeholder.innerHTML = 'DR<br>Фото врача';
                    parent.appendChild(placeholder);
                }
            };
        });
    }
    
    updateUrlHash(tabName) {
        if (history.pushState) {
            history.pushState(null, null, `#${tabName}`);
        } else {
            window.location.hash = `#${tabName}`;
        }
    }
    
    clearUrlHash() {
        if (history.pushState) {
            history.pushState(null, null, ' ');
        } else {
            window.location.hash = '';
        }
    }
    
    handleInitialHash() {
        const hash = window.location.hash.substring(1);
        if (hash && ['about', 'services', 'contacts'].includes(hash)) {
            const targetTab = document.querySelector(`[data-tab="${hash}"]`);
            if (targetTab) {
                setTimeout(() => {
                    targetTab.click();
                }, 100);
            }
        }
    }
}

// Плавная прокрутка для навигации
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Исключаем обработку обычных ссылок и пустых хешей
            if (href === '#' || href.startsWith('#!') || href.startsWith('http')) {
                return;
            }
            
            e.preventDefault();
            
            const targetId = href;
            const targetElement = document.querySelector(targetId);
            
            if (!targetElement) {
                console.warn(`Элемент ${targetId} не найден`);
                return;
            }
            
            // Если это вкладка - кликаем по ней
            if (targetElement.classList.contains('tab-section')) {
                targetElement.click();
                
                // На мобильных дополнительно скроллим
                if (window.innerWidth < 768) {
                    setTimeout(() => {
                        const contentDisplay = document.getElementById('contentDisplay');
                        if (contentDisplay.classList.contains('active')) {
                            contentDisplay.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start',
                                inline: 'nearest'
                            });
                        }
                    }, 400);
                }
            } else {
                // Обычная плавная прокрутка
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest'
                });
            }
        });
    });
}

// Мобильная оптимизация
function optimizeForMobile() {
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        document.body.style.overscrollBehavior = 'contain';
        
        // Улучшаем отзывчивость касаний
        document.querySelectorAll('button, .nav-link, .tab-header').forEach(el => {
            el.style.cursor = 'pointer';
            el.style.touchAction = 'manipulation';
        });
        
        // Минимальные размеры для удобства касания
        document.querySelectorAll('a, button').forEach(el => {
            el.style.minHeight = '44px';
            el.style.minWidth = '44px';
            el.style.display = 'inline-flex';
            el.style.alignItems = 'center';
            el.style.justifyContent = 'center';
        });
    }
}

// Оптимизация при изменении размера окна
let resizeTimeout;
let lastWidth = window.innerWidth;
let lastHeight = window.innerHeight;
const RESIZE_THRESHOLD = 50;

function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const widthDiff = Math.abs(window.innerWidth - lastWidth);
        const heightDiff = Math.abs(window.innerHeight - lastHeight);
        
        if (widthDiff > RESIZE_THRESHOLD || heightDiff > RESIZE_THRESHOLD) {
            lastWidth = window.innerWidth;
            lastHeight = window.innerHeight;
            
            // Пересоздаем лепестки при значительном изменении размера
            createPetals();
            
            // Обновляем канвас частиц
            const particlesCanvas = document.getElementById('particlesCanvas');
            if (particlesCanvas) {
                particlesCanvas.width = window.innerWidth;
                particlesCanvas.height = window.innerHeight;
            }
            
            console.log('Адаптация под новое разрешение');
        }
    }, 250);
}

// Предотвращение масштабирования на мобильных при двойном тапе
let lastTouchEnd = 0;
function preventDoubleTapZoom(e) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Инициализация сайта Доктора Омаровой Н.А.');
    
    try {
        // Основные системы
        new SterileParticles();
        createPetals();
        initSirenButton();
        optimizeForMobile();
        initSmoothScroll();
        
        // Система вкладок
        const tabSystem = new TabSystem();
        
        // Оптимизация для медленных соединений
        if ('connection' in navigator) {
            const connection = navigator.connection;
            if (connection.saveData || connection.effectiveType.includes('2g')) {
                document.querySelectorAll('.petal').forEach(petal => petal.style.display = 'none');
                console.log('Оптимизация для медленного соединения');
            }
        }
        
        // Установка светлого фона
        document.body.style.backgroundColor = '#f0f5ff';
        
        // Добавляем обработчик двойного тапа
        document.addEventListener('touchend', preventDoubleTapZoom, false);
        
        console.log('✅ Сайт готов к работе');
        
        // Экспортируем tabSystem для отладки
        window.tabSystem = tabSystem;
        
    } catch (error) {
        console.error('❌ Ошибка инициализации:', error);
        
        // Резервная инициализация вкладок
        try {
            document.querySelectorAll('.tab-section').forEach(tab => {
                tab.onclick = function() {
                    alert('Вкладка: ' + this.dataset.tab);
                };
            });
        } catch (fallbackError) {
            console.error('Не удалось инициализировать резервную систему');
        }
    }
});

// Обработка ошибок
window.addEventListener('error', function(e) {
    console.error('⚠️ Ошибка:', e.message);
    
    // Резервная инициализация кнопки сирены
    const sirenBtn = document.getElementById('sirenBtn');
    if (sirenBtn && !sirenBtn.onclick) {
        sirenBtn.onclick = function() {
            this.classList.toggle('active');
        };
    }
});

// Обработчик изменения размера окна
window.addEventListener('resize', handleResize);

// Обработка навигации по истории браузера
window.addEventListener('popstate', function() {
    const hash = window.location.hash.substring(1);
    if (!hash) {
        const tabSystem = window.tabSystem;
        if (tabSystem) {
            tabSystem.closeActiveTab();
        }
    }
});

// Глобальные хелперы для отладки
window.debugTabs = function() {
    console.log('Активная вкладка:', window.tabSystem?.activeTab);
    console.log('Все вкладки:', document.querySelectorAll('.tab-section'));
};