/**
 * ==========================================================================
 * NEXTBRND PORTAIS DE CLIENTE - LOGICA DO SIMULADOR INTERATIVO
 * Linguagem: Português de Portugal (PT-PT)
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Definições de Elementos
    const selectorCards = document.querySelectorAll('.selector-card');
    const mockDashboards = document.querySelectorAll('.mock-dashboard');
    const windowUrlText = document.getElementById('window-url-text');
    
    // Elementos do Overlay de Feedback
    const feedbackOverlay = document.getElementById('feedback-overlay');
    const feedbackLoader = document.getElementById('feedback-loader');
    const feedbackSuccessIcon = document.getElementById('feedback-success-icon');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackDesc = document.getElementById('feedback-desc');
    const btnCloseFeedback = document.getElementById('btn-close-feedback');
    
    // Botões de Upload e Caixas de Ação Interativa
    const actions = {
        paciente: {
            trigger: document.getElementById('action-upload-paciente'),
            url: 'https://portal.clinicasaude.pt',
            loadingText: 'A encriptar exame clínico...',
            successText: 'Exame Submetido!',
            successDesc: 'O ficheiro foi encriptado com sucesso no Supabase Storage (UE) e já está disponível no painel privado da equipa médica.'
        },
        condomino: {
            trigger: document.getElementById('action-upload-condomino'),
            url: 'https://portal.castelooliveiras.pt',
            loadingText: 'A submeter ocorrência...',
            successText: 'Ocorrência Registada!',
            successDesc: 'O alerta de avaria foi submetido. O gestor do condomínio e o piquete técnico receberam um aviso imediato por e-mail.'
        },
        escritorio: {
            trigger: document.getElementById('action-upload-escritorio'),
            url: 'https://portal.contabilidadelegal.pt',
            loadingText: 'A processar SAF-T mensal...',
            successText: 'Faturação Submetida!',
            successDesc: 'As despesas mensais foram validadas e guardadas de forma segura na base de dados com Row Level Security (RLS).'
        }
    };

    let activeNicho = 'paciente';

    // 2. Comutação de Nichos no Simulador
    selectorCards.forEach(card => {
        card.addEventListener('click', () => {
            const nicho = card.getAttribute('data-nicho');
            if (nicho === activeNicho) return;

            // Atualizar classes dos seletores
            selectorCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            // Atualizar dashboards visíveis
            mockDashboards.forEach(dash => {
                dash.classList.remove('active');
                if (dash.id === `mock-${nicho}`) {
                    // Pequeno delay para transição elegante
                    setTimeout(() => {
                        dash.classList.add('active');
                    }, 50);
                }
            });

            // Atualizar URL virtual do browser simulado
            if (actions[nicho]) {
                windowUrlText.textContent = actions[nicho].url;
            }

            activeNicho = nicho;
        });
    });

    // 3. Simulação de Ação de Upload com Feedback do Supabase
    function simulateUpload(nicho) {
        const config = actions[nicho];
        if (!config) return;

        // Repor estado inicial do overlay
        feedbackLoader.style.display = 'block';
        feedbackSuccessIcon.style.display = 'none';
        btnCloseFeedback.style.display = 'none';
        
        feedbackTitle.textContent = config.loadingText;
        feedbackDesc.textContent = 'A processar e a encriptar dados nos servidores europeus da AWS (Frankfurt)...';
        
        // Ativar overlay
        feedbackOverlay.classList.add('active');

        // Simular processamento assíncrono (2 segundos)
        setTimeout(() => {
            feedbackLoader.style.display = 'none';
            feedbackSuccessIcon.style.display = 'flex';
            
            feedbackTitle.textContent = config.successText;
            feedbackDesc.textContent = config.successDesc;
            
            // Mostrar botão de fechar
            btnCloseFeedback.style.display = 'inline-block';
        }, 2200);
    }

    // Adicionar Event Listeners para os botões de simulação
    Object.keys(actions).forEach(nicho => {
        const item = actions[nicho];
        if (item.trigger) {
            item.trigger.addEventListener('click', (e) => {
                e.preventDefault();
                simulateUpload(nicho);
            });
        }
    });

    // Fechar overlay de feedback
    btnCloseFeedback.addEventListener('click', () => {
        feedbackOverlay.classList.remove('active');
    });

    // 4. Scroll Suave para Botões de Âncora (CTA)
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
