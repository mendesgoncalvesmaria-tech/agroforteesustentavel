/**
 * ============================================
 * RAÍZES LIMPAS - Landing Page Interativa
 * ============================================
 * Funcionalidades:
 * - Renderização dinâmica de conteúdo
 * - Sistema de abas para tipos de contaminação
 * - Carrossel de galeria com controles
 * - Depoimentos rotativos
 * - Acessibilidade: alto contraste e tamanho da fonte
 * - Animação de scroll reveal
 * - Navegação mobile responsiva
 * ============================================
 */

// ===== DADOS DA APLICAÇÃO =====

/**
 * Array de objetos com dados das soluções
 * Cada objeto representa um card com ícone, título e descrição
 */
const solucoes = [
    {
        icone: '🌿',
        titulo: 'Faixas de Vegetação Protetora',
        texto: 'Plantar árvores e arbustos nas margens de rios e córregos cria uma barreira natural que filtra sedimentos e produtos químicos antes que cheguem à água.'
    },
    {
        icone: '🔬',
        titulo: 'Biorremediação Natural',
        texto: 'Uso de microrganismos e plantas específicas que absorvem e degradam contaminantes do solo e da água de forma totalmente natural e segura.'
    },
    {
        icone: '💧',
        titulo: 'Sistemas de Wetlands Construídos',
        texto: 'Pântanos artificiais que funcionam como filtros biológicos, tratando efluentes agrícolas e domésticos através de plantas aquáticas e bactérias benéficas.'
    },
    {
        icone: '🌾',
        titulo: 'Plantio Direto na Palha',
        texto: 'Manter o solo coberto com restos culturais reduz a erosão em até 90%, evitando que toneladas de sedimentos e agroquímicos cheguem aos rios.'
    },
    {
        icone: '🐞',
        titulo: 'Controle Biológico de Pragas',
        texto: 'Substituir agrotóxicos por predadores naturais como joaninhas, vespas e fungos benéficos que controlam pragas sem contaminar a água.'
    },
    {
        icone: '🏞️',
        titulo: 'Terraceamento e Curvas de Nível',
        texto: 'Técnicas de conservação do solo que reduzem a velocidade da água da chuva, forçando sua infiltração e evitando o carregamento de contaminantes.'
    }
];

/**
 * Array de objetos para a galeria
 * Cada objeto contém informações para os slides do carrossel
 */
const galeriaImagens = [
    {
        cor: '#2d6a4f',
        titulo: 'Nascente Protegida',
        descricao: 'Recuperação de mata ciliar em propriedade rural no Paraná'
    },
    {
        cor: '#40916c',
        titulo: 'Wetland Construído',
        descricao: 'Sistema natural de tratamento de água em comunidade rural'
    },
    {
        cor: '#52b788',
        titulo: 'Plantio Direto',
        descricao: 'Técnica que protege o solo e reduz contaminação da água'
    },
    {
        cor: '#2d6a4f',
        titulo: 'Educação Ambiental',
        descricao: 'Crianças aprendendo sobre a importância da água limpa'
    }
];

/**
 * Array de objetos com dados estatísticos
 * Apresenta números impactantes sobre a contaminação da água
 */
const dadosImpacto = [
    {
        numero: '70%',
        label: 'da água doce mundial é usada na agricultura'
    },
    {
        numero: '40%',
        label: 'dos rios e lagos estão contaminados por agrotóxicos'
    },
    {
        numero: '2,2M',
        label: 'de pessoas morrem por ano devido a doenças transmitidas pela água'
    },
    {
        numero: '90%',
        label: 'da contaminação pode ser evitada com práticas simples'
    }
];

/**
 * Array de objetos com depoimentos
 * Histórias reais (adaptadas) de pessoas impactadas pelo projeto
 */
const depoimentos = [
    {
        texto: 'Antes, a água do nosso córrego era barrenta e ninguém podia usar. Depois que plantamos as faixas de proteção, a água voltou a ser cristalina. Meus netos podem brincar no rio de novo.',
        autor: 'Dona Maria José',
        local: 'Agricultora familiar - Toledo, PR',
        foto: '👩‍🌾'
    },
    {
        texto: 'Como agrônomo, eu achava que agrotóxico era a única solução. Quando conheci o controle biológico, reduzi em 80% o uso de químicos na minha lavoura. Minha família e meus funcionários agradecem.',
        autor: 'Seu João Carlos',
        local: 'Produtor rural - Cascavel, PR',
        foto: '👨‍🌾'
    },
    {
        texto: 'Na cidade, a gente nem imagina de onde vem a água. Participar desse projeto me fez entender que preciso valorizar e apoiar quem cuida das nascentes no campo.',
        autor: 'Ana Paula',
        local: 'Estudante - Curitiba, PR',
        foto: '👩‍🎓'
    }
];

// ===== INICIALIZAÇÃO =====

/**
 * Função executada quando o DOM está completamente carregado
 * Inicializa todas as funcionalidades da página
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 Raízes Limpas - Inicializando aplicação...');
    
    // Mostra indicador de carregamento (opcional)
    document.body.classList.add('loaded');
    
    // Inicializa todas as funcionalidades
    renderizarSolucoes();
    renderizarGaleria();
    renderizarDados();
    iniciarCarrossel();
    iniciarDepoimentosRotativos();
    iniciarAbas();
    iniciarAnimacoesScroll();
    iniciarMenuMobile();
    iniciarControlesAcessibilidade();
    iniciarNavegacaoSuave();
    
    console.log('✅ Aplicação inicializada com sucesso!');
});

// ===== RENDERIZAÇÃO DINÂMICA =====

/**
 * Renderiza os cards de soluções a partir do array de dados
 * Mantém o HTML limpo e facilita futuras edições
 */
function renderizarSolucoes() {
    const container = document.getElementById('solucao-cards');
    if (!container) return;
    
    // Limpa o container antes de renderizar
    container.innerHTML = '';
    
    // Para cada solução, cria um card
    solucoes.forEach((solucao, index) => {
        const card = document.createElement('article');
        card.className = 'solucao__card animate-on-scroll';
        card.setAttribute('aria-label', `Solução ${index + 1}: ${solucao.titulo}`);
        
        card.innerHTML = `
            <div class="solucao__card-icon" aria-hidden="true">${solucao.icone}</div>
            <h3 class="solucao__card-title">${solucao.titulo}</h3>
            <p class="solucao__card-text">${solucao.texto}</p>
        `;
        
        container.appendChild(card);
    });
    
    // Reaplica animações para os novos elementos
    iniciarAnimacoesScroll();
}

/**
 * Renderiza a galeria de imagens (placeholders coloridos)
 * Cria slides dinamicamente e dots de navegação
 */
function renderizarGaleria() {
    const track = document.getElementById('galeria-track');
    const dotsContainer = document.getElementById('galeria-dots');
    if (!track || !dotsContainer) return;
    
    // Limpa os containers
    track.innerHTML = '';
    dotsContainer.innerHTML = '';
    
    // Cria slides e dots para cada imagem
    galeriaImagens.forEach((imagem, index) => {
        // Cria slide
        const slide = document.createElement('div');
        slide.className = 'galeria__slide';
        slide.style.backgroundColor = imagem.cor;
        slide.setAttribute('role', 'tabpanel');
        slide.setAttribute('aria-label', `Slide ${index + 1} de ${galeriaImagens.length}`);
        
        slide.innerHTML = `
            <div class="galeria__slide-content">
                <h3>${imagem.titulo}</h3>
                <p>${imagem.descricao}</p>
            </div>
        `;
        
        track.appendChild(slide);
        
        // Cria dot de navegação
        const dot = document.createElement('button');
        dot.className = `galeria__dot ${index === 0 ? 'galeria__dot--active' : ''}`;
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Ir para slide ${index + 1}`);
        dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        dot.dataset.index = index;
        
        // Adiciona evento de clique no dot
        dot.addEventListener('click', () => {
            irParaSlide(index);
        });
        
        dotsContainer.appendChild(dot);
    });
}

/**
 * Renderiza os cards de dados estatísticos
 */
function renderizarDados() {
    const container = document.getElementById('dados-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    dadosImpacto.forEach((dado) => {
        const card = document.createElement('div');
        card.className = 'dados__card animate-on-scroll';
        
        card.innerHTML = `
            <div class="dados__numero">${dado.numero}</div>
            <div class="dados__label">${dado.label}</div>
        `;
        
        container.appendChild(card);
    });
    
    iniciarAnimacoesScroll();
}

// ===== CARROSSEL =====

let slideAtual = 0;
let intervaloCarrossel;

/**
 * Inicia o carrossel automático
 */
function iniciarCarrossel() {
    // Configura botões de navegação
    const btnPrev = document.querySelector('.galeria__btn--prev');
    const btnNext = document.querySelector('.galeria__btn--next');
    
    if (btnPrev && btnNext) {
        btnPrev.addEventListener('click', () => {
            irParaSlide(slideAtual - 1);
            reiniciarIntervalo();
        });
        
        btnNext.addEventListener('click', () => {
            irParaSlide(slideAtual + 1);
            reiniciarIntervalo();
        });
    }
    
    // Inicia rotação automática a cada 5 segundos
    intervaloCarrossel = setInterval(() => {
        irParaSlide(slideAtual + 1);
    }, 5000);
}

/**
 * Navega para um slide específico
 * @param {number} index - Índice do slide de destino
 */
function irParaSlide(index) {
    const track = document.getElementById('galeria-track');
    const slides = document.querySelectorAll('.galeria__slide');
    const dots = document.querySelectorAll('.galeria__dot');
    
    if (!track || slides.length === 0) return;
    
    // Lógica circular: vai para o primeiro se estiver no último e vice-versa
    if (index >= slides.length) {
        slideAtual = 0;
    } else if (index < 0) {
        slideAtual = slides.length - 1;
    } else {
        slideAtual = index;
    }
    
    // Move o track para mostrar o slide atual
    track.style.transform = `translateX(-${slideAtual * 100}%)`;
    
    // Atualiza dots de navegação
    dots.forEach((dot, i) => {
        dot.classList.toggle('galeria__dot--active', i === slideAtual);
        dot.setAttribute('aria-selected', i === slideAtual ? 'true' : 'false');
    });
}

/**
 * Reinicia o intervalo do carrossel quando o usuário interage
 */
function reiniciarIntervalo() {
    clearInterval(intervaloCarrossel);
    intervaloCarrossel = setInterval(() => {
        irParaSlide(slideAtual + 1);
    }, 5000);
}

// ===== DEPOIMENTOS ROTATIVOS =====

let depoimentoAtual = 0;
let intervaloDepoimentos;

/**
 * Inicia a rotação automática de depoimentos
 */
function iniciarDepoimentosRotativos() {
    renderizarDepoimento(0);
    
    intervaloDepoimentos = setInterval(() => {
        depoimentoAtual = (depoimentoAtual + 1) % depoimentos.length;
        renderizarDepoimento(depoimentoAtual);
    }, 8000);
}

/**
 * Renderiza um depoimento específico
 * @param {number} index - Índice do depoimento no array
 */
function renderizarDepoimento(index) {
    const container = document.getElementById('depoimento-container');
    if (!container || !depoimentos[index]) return;
    
    const depoimento = depoimentos[index];
    
    // Aplica animação de fade
    container.style.opacity = '0';
    
    setTimeout(() => {
        container.innerHTML = `
            <div class="depoimentos__foto" aria-hidden="true" style="font-size: 3rem; display: flex; align-items: center; justify-content: center;">${depoimento.foto}</div>
            <blockquote class="depoimentos__texto">"${depoimento.texto}"</blockquote>
            <cite class="depoimentos__autor">${depoimento.autor}</cite>
            <p class="depoimentos__local">${depoimento.local}</p>
        `;
        container.style.opacity = '1';
    }, 300);
}

// ===== SISTEMA DE ABAS =====

/**
 * Inicia o sistema de abas para a seção de problemas
 */
function iniciarAbas() {
    const tabs = document.querySelectorAll('.problema__tab');
    const panels = document.querySelectorAll('.problema__panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('aria-controls');
            const targetPanel = document.getElementById(targetId);
            
            // Desativa todas as abas e painéis
            tabs.forEach(t => {
                t.classList.remove('problema__tab--active');
                t.setAttribute('aria-selected', 'false');
            });
            
            panels.forEach(p => {
                p.classList.remove('problema__panel--active');
            });
            
            // Ativa a aba clicada e seu painel correspondente
            tab.classList.add('problema__tab--active');
            tab.setAttribute('aria-selected', 'true');
            
            if (targetPanel) {
                targetPanel.classList.add('problema__panel--active');
            }
        });
    });
}

// ===== ANIMAÇÕES DE SCROLL =====

/**
 * Inicia o observer para animar elementos quando entram na viewport
 */
function iniciarAnimacoesScroll() {
    const elementos = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Para de observar depois que já foi animado
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elementos.forEach(elemento => {
        observer.observe(elemento);
    });
}

// ===== MENU MOBILE =====

/**
 * Inicia a funcionalidade do menu hamburguer para dispositivos móveis
 */
function iniciarMenuMobile() {
    const toggle = document.querySelector('.nav__toggle');
    const menu = document.querySelector('.nav__menu');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        
        // Alterna estado do menu
        toggle.setAttribute('aria-expanded', !isExpanded);
        menu.classList.toggle('active');
    });
    
    // Fecha o menu ao clicar em um link
    const links = menu.querySelectorAll('.nav__link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ===== CONTROLES DE ACESSIBILIDADE =====

/**
 * Inicia os controles de acessibilidade: alto contraste e tamanho da fonte
 */
function iniciarControlesAcessibilidade() {
    const btnContraste = document.getElementById('btn-alto-contraste');
    const btnFonteMenos = document.getElementById('btn-fonte-menos');
    const btnFonteMais = document.getElementById('btn-fonte-mais');
    
    let tamanhoFonte = 100; // Percentual do tamanho base
    
    // Carrega preferências salvas
    if (localStorage.getItem('altoContraste') === 'true') {
        document.body.classList.add('alto-contraste');
        if (btnContraste) {
            btnContraste.setAttribute('aria-pressed', 'true');
        }
    }
    
    if (localStorage.getItem('tamanhoFonte')) {
        tamanhoFonte = parseInt(localStorage.getItem('tamanhoFonte'));
        aplicarTamanhoFonte(tamanhoFonte);
    }
    
    // Toggle alto contraste
    if (btnContraste) {
        btnContraste.addEventListener('click', () => {
            const isActive = document.body.classList.toggle('alto-contraste');
            btnContraste.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            localStorage.setItem('altoContraste', isActive);
        });
    }
    
    // Diminuir fonte
    if (btnFonteMenos) {
        btnFonteMenos.addEventListener('click', () => {
            if (tamanhoFonte > 80) {
                tamanhoFonte -= 10;
                aplicarTamanhoFonte(tamanhoFonte);
                localStorage.setItem('tamanhoFonte', tamanhoFonte);
            }
        });
    }
    
    // Aumentar fonte
    if (btnFonteMais) {
        btnFonteMais.addEventListener('click', () => {
            if (tamanhoFonte < 150) {
                tamanhoFonte += 10;
                aplicarTamanhoFonte(tamanhoFonte);
                localStorage.setItem('tamanhoFonte', tamanhoFonte);
            }
        });
    }
}

/**
 * Aplica o tamanho da fonte ao documento
 * @param {number} percentual - Percentual do tamanho base
 */
function aplicarTamanhoFonte(percentual) {
    document.documentElement.style.fontSize = `${(percentual / 100) * 16}px`;
}

// ===== NAVEGAÇÃO SUAVE =====

/**
 * Inicia a navegação suave para links internos
 */
function iniciarNavegacaoSuave() {
    // Adiciona comportamento suave a todos os links que apontam para IDs
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Ignora se for apenas "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Scroll suave com offset para o header fixo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Feedback visual de clique em elementos interativos
 */
document.addEventListener('click', (e) => {
    const elementoInterativo = e.target.closest('button, .btn, .nav__link, .galeria__dot');
    
    if (elementoInterativo) {
        // Adiciona classe temporária para feedback visual
        elementoInterativo.style.transform = 'scale(0.95)';
        setTimeout(() => {
            elementoInterativo.style.transform = '';
        }, 150);
    }
});

console.log('📚 Script Raízes Limpas carregado! Pronto para educar e transformar.');