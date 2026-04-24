// ===== PARTÍCULAS MATEMÁTICAS FLUTUANTES (Efeito Discreto) =====
const floatCanvas = document.createElement('canvas');
floatCanvas.id = 'math-float-canvas';
document.body.insertBefore(floatCanvas, document.body.firstChild);
const floatCtx = floatCanvas.getContext('2d');
let floatWidth, floatHeight;

// Banco de símbolos matemáticos
const mathSymbols = [
    'a² + b² = c²',
    'e^{iπ} + 1 = 0',
    '∫ₐᵇ f(x)dx = F(b) - F(a)',
    'lim_{x→a} f(x) = L',
    "f'(x) = lim_{h→0} [f(x+h)-f(x)]/h",
    "e^x = ∑_{n=0}^{∞} x^n/n!",
    'Ĥψ = Eψ',
    'E = mc²',
    'F = ma',
    'e^{iθ} = cosθ + i senθ',
    'x = [-b ± √(b²-4ac)]/2a',
    'ln(ab) = ln(a) + ln(b)',
    '(a+b)² = a² + 2ab + b²',
    'Δ = b² - 4ac',
    "d/dx [sen x] = cos x",
    '∫ e^x dx = e^x + C',
    '∑_{i=1}^{n} f(x_i)Δx',
    'e = lim_{n→∞} (1 + 1/n)^n',
    'V = (4/3)πr³',
    'A = πr²',
    'AB/BC = DE/EF',
    '∂²u/∂t² = c² ∂²u/∂x²',
    '∇f = (∂f/∂x, ∂f/∂y, ∂f/∂z)',
    '∇·F = ∂F_x/∂x + ∂F_y/∂y + ∂F_z/∂z',
    '∇²φ = ∂²φ/∂x² + ∂²φ/∂y² + ∂²φ/∂z²'
];
class FloatingSymbol {
    constructor() {
        this.reset();
    }
    
    reset() {
        // Posição aleatória na tela
        this.x = Math.random() * floatWidth;
        this.y = Math.random() * floatHeight;
        
        // Velocidade muito lenta (flutuação suave)
        this.vx = (Math.random() - 0.5) * 0.15;
        this.vy = (Math.random() - 0.5) * 0.1;
        
        // Tamanho pequeno e discreto
        this.size = Math.random() * 14 + 10;
        
        // Símbolo aleatório
        this.symbol = mathSymbols[Math.floor(Math.random() * mathSymbols.length)];
        
        // Opacidade baixa e variável
        this.opacity = Math.random() * 0.25 + 0.1;
        
        // Velocidade de oscilação (para movimento orgânico)
        this.oscAngle = Math.random() * Math.PI * 2;
        this.oscSpeed = Math.random() * 0.02 + 0.01;
    }
    
    update() {
        // Movimento linear suave
        this.x += this.vx;
        this.y += this.vy;
        
        // Movimento oscilatório (flutuação orgânica)
        this.oscAngle += this.oscSpeed;
        this.x += Math.sin(this.oscAngle) * 0.1;
        this.y += Math.cos(this.oscAngle) * 0.1;
        
        // Opacidade que oscila suavemente
        this.currentOpacity = this.opacity + Math.sin(this.oscAngle * 2) * 0.05;
        this.currentOpacity = Math.min(0.7, Math.max(0.08, this.currentOpacity));
        
        // Reset se sair da tela (reaparece do outro lado)
        if (this.x < -50) this.x = floatWidth + 50;
        if (this.x > floatWidth + 50) this.x = -50;
        if (this.y < -50) this.y = floatHeight + 50;
        if (this.y > floatHeight + 50) this.y = -50;
    }
    
    draw(ctx) {
        ctx.save();
        
        // Fonte monoespaçada elegante
        ctx.font = `${this.size}px 'Courier New', 'Fira Code', monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Cor branco/cinza com opacidade
        const brightness = 150 + Math.floor(this.currentOpacity * 100);
        ctx.fillStyle = `rgba(${brightness}, ${brightness}, ${brightness}, ${this.currentOpacity})`;
        
        // Sem blur para manter nitidez
        ctx.shadowBlur = 0;
        
        ctx.fillText(this.symbol, this.x, this.y);
        ctx.restore();
    }
}

let symbols = [];
let symbolCount = 35; // Quantidade discreta
let animationId = null;

function initFloatCanvas() {
    floatWidth = window.innerWidth;
    floatHeight = window.innerHeight;
    floatCanvas.width = floatWidth;
    floatCanvas.height = floatHeight;
    
    symbols = [];
    for (let i = 0; i < symbolCount; i++) {
        symbols.push(new FloatingSymbol());
    }
}

function drawFloatCanvas() {
    if (!floatCtx) return;
    
    // Fundo transparente com fade (rastro muito sutil)
    floatCtx.fillStyle = 'rgba(10, 10, 15, 0.08)';
    floatCtx.fillRect(0, 0, floatWidth, floatHeight);
    
    // Atualiza e desenha cada símbolo
    for (let i = 0; i < symbols.length; i++) {
        symbols[i].update();
        symbols[i].draw(floatCtx);
    }
    
    animationId = requestAnimationFrame(drawFloatCanvas);
}

// Redimensionamento otimizado
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        floatWidth = window.innerWidth;
        floatHeight = window.innerHeight;
        floatCanvas.width = floatWidth;
        floatCanvas.height = floatHeight;
        initFloatCanvas();
    }, 150);
});

// Inicialização
initFloatCanvas();
drawFloatCanvas();

// Limpeza
window.addEventListener('beforeunload', () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
});

// ===== PRELOADER =====
const preloader = document.querySelector('.preloader');
if (preloader) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });
}

// ===== NAVEGAÇÃO SUAVE PARA OS CARDS =====
document.querySelectorAll('.card[data-section]').forEach(card => {
    card.addEventListener('click', () => {
        const sectionId = card.getAttribute('data-section');
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== BUSCA NO REPOSITÓRIO (filtra os cards existentes no HTML) =====
function searchMateriais() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const materialCards = document.querySelectorAll('.material-card');
    
    let hasVisible = false;
    
    materialCards.forEach(card => {
        const nome = card.getAttribute('data-nome') || '';
        const disciplina = card.getAttribute('data-disciplina') || '';
        const tipo = card.getAttribute('data-tipo') || '';
        
        const matches = nome.toLowerCase().includes(searchTerm) || 
                        disciplina.toLowerCase().includes(searchTerm) || 
                        tipo.toLowerCase().includes(searchTerm);
        
        if (matches) {
            card.style.display = '';
            hasVisible = true;
        } else {
            card.style.display = 'none';
        }
    });
    
    const container = document.getElementById('repositorio-container');
    const existingMsg = document.querySelector('.no-results-msg');
    
    if (!hasVisible && !existingMsg) {
        const noResultsMsg = document.createElement('p');
        noResultsMsg.className = 'no-results-msg';
        noResultsMsg.style.textAlign = 'center';
        noResultsMsg.style.gridColumn = '1/-1';
        noResultsMsg.style.padding = '2rem';
        noResultsMsg.innerHTML = 'Nenhum material encontrado.';
        container.appendChild(noResultsMsg);
    } else if (hasVisible && existingMsg) {
        existingMsg.remove();
    } else if (!hasVisible && existingMsg) {
        existingMsg.style.display = 'block';
    }
}

// Inicializar busca
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');

if (searchBtn) {
    searchBtn.addEventListener('click', searchMateriais);
}
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchMateriais();
    });
}

// ===== FORMULÁRIO DE CONTATO =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('form-nome').value;
        const email = document.getElementById('form-email').value;
        const mensagem = document.getElementById('form-mensagem').value;
        
        if (!nome || !email || !mensagem) {
            alert('❌ Por favor, preencha todos os campos!');
            return;
        }
        
        const assunto = `Contato do Site - ${nome}`;
        const corpo = `Nome: ${nome}%0A%0AEmail: ${email}%0A%0AMensagem:%0A${mensagem}`;
        const mailtoLink = `mailto:heides.lima@ifba.edu.br?subject=${encodeURIComponent(assunto)}&body=${corpo}`;
        
        window.location.href = mailtoLink;
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Abrindo Email...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
        
        contactForm.reset();
        
        setTimeout(() => {
            alert('📧 Seu cliente de email será aberto!\n\nBasta enviar a mensagem que está pronta.');
        }, 100);
    });
}

// ===== BACK TO TOP =====
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MOBILE MENU =====
const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('.nav-links');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    const allNavLinks = document.querySelectorAll('.nav-links a');
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}