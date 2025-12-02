/**
 * ATACAMIX - JavaScript
 * Funcionalidades interativas do site
 */

// Menu Mobile Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            // Anima o ícone do menu
            const spans = menuToggle.querySelectorAll('span');
            menuToggle.classList.toggle('active');
        });

        // Fecha o menu ao clicar em um link
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Fecha o menu ao clicar fora
        document.addEventListener('click', function(event) {
            if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // Formulário de Contato
    const contatoForm = document.getElementById('contatoForm');
    if (contatoForm) {
        contatoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aqui você pode adicionar a lógica de envio do formulário
            // Por exemplo, usando Fetch API ou enviando para um servidor
            
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            contatoForm.reset();
        });
    }

    // Formulário de Orçamento
    const orcamentoForm = document.getElementById('orcamentoForm');
    if (orcamentoForm) {
        orcamentoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aqui você pode adicionar a lógica de envio do formulário
            // Por exemplo, usando Fetch API ou enviando para um servidor
            
            alert('Solicitação de orçamento enviada com sucesso! Retornaremos em até 24 horas.');
            orcamentoForm.reset();
        });

        // Preencher produto se vier da URL
        const urlParams = new URLSearchParams(window.location.search);
        const produto = urlParams.get('produto');
        if (produto) {
            const produtoSelect = document.getElementById('produto');
            if (produtoSelect) {
                produtoSelect.value = produto;
            }
        }
    }

    // Máscara de telefone
    const telefoneInputs = document.querySelectorAll('input[type="tel"]');
    telefoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
            e.target.value = value;
        });
    });

    // Máscara de CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{5})(\d{0,3})/, '$1-$2');
            e.target.value = value;
        });
    }

    // Smooth scroll para links âncora
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Adiciona animação de scroll suave para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observa elementos para animação
    const animateElements = document.querySelectorAll('.diferencial-card, .produto-card, .catalogo-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Função para enviar formulário (exemplo com EmailJS ou outro serviço)
function enviarFormulario(formData, tipo) {
    // Exemplo de integração com EmailJS
    // Você precisará configurar o EmailJS com suas credenciais
    
    /*
    emailjs.send('seu_service_id', 'seu_template_id', formData)
        .then(function(response) {
            console.log('Sucesso!', response.status, response.text);
            return true;
        }, function(error) {
            console.log('Erro:', error);
            return false;
        });
    */
    
    // Ou você pode usar Fetch API para enviar para seu servidor
    /*
    fetch('/api/enviar-formulario', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Sucesso:', data);
        return true;
    })
    .catch(error => {
        console.error('Erro:', error);
        return false;
    });
    */
    
    return true;
}






