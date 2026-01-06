// ============================================
// CONTROLE DO MENU MÓVEL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const menu = document.getElementById('menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle do menu
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('ativo');
    });

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menu.classList.remove('ativo');
        });
    });

    // ============================================
    // CONTROLE DO MODAL/POPUP
    // ============================================
    const openPopupBtn = document.getElementById('openPopupBtn');
    const closePopupBtn = document.getElementById('closePopupBtn');
    const closePopupBtnAlt = document.getElementById('closePopupBtnAlt');
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');

    // Abrir popup
    openPopupBtn.addEventListener('click', function() {
        abrirModal();
    });

    // Fechar popup - botão X
    closePopupBtn.addEventListener('click', function() {
        fecharModal();
    });

    // Fechar popup - botão secundário
    closePopupBtnAlt.addEventListener('click', function() {
        fecharModal();
    });

    // Fechar popup - clique no overlay
    modalOverlay.addEventListener('click', function() {
        fecharModal();
    });

    // Fechar popup com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('ativo')) {
            fecharModal();
        }
    });

    function abrirModal() {
        modal.classList.add('ativo');
        modalOverlay.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    }

    function fecharModal() {
        modal.classList.remove('ativo');
        modalOverlay.classList.remove('ativo');
        document.body.style.overflow = 'auto';
    }

    // ============================================
    // ANIMAÇÃO AO ROLAR A PÁGINA
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplicar observador aos cartões de serviço
    document.querySelectorAll('.servico-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });

    // ============================================
    // RECUPERAÇÃO DE DADOS GET
    // ============================================
    window.recuperarDadosFormulario = function() {
        const urlParams = new URLSearchParams(window.location.search);
        
        if (urlParams.size > 0) {
            console.log('=== DADOS RECEBIDOS VIA GET ===');
            
            let mensagem = 'Dados recebidos:\n\n';
            
            for (let [chave, valor] of urlParams) {
                console.log(`${chave}: ${valor}`);
                mensagem += `${chave}: ${valor}\n`;
            }
            
            console.log('================================');
            
            if (urlParams.has('nome')) {
                alert(`Obrigado ${urlParams.get('nome')}! Sua mensagem foi recebida com sucesso!\n\n${mensagem}`);
            }
        }
    };

    // Executar ao carregar a página
    window.recuperarDadosFormulario();
});
