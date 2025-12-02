/**
 * Script para atualizar logo em todos os arquivos HTML
 * Execute: node atualizar-logo.js
 */

const fs = require('fs');
const path = require('path');

const arquivos = [
    'index.html',
    'catalogo.html',
    'catalogo-completo.html',
    'sobre.html',
    'sobre-completo.html',
    'contato.html',
    'orcamento.html',
    'produtos-detalhados.html',
    'atendimento-servicos.html'
];

function atualizarLogo(arquivo) {
    let conteudo = fs.readFileSync(arquivo, 'utf8');
    
    // Adicionar favicon se não existir
    if (!conteudo.includes('favicon.ico')) {
        conteudo = conteudo.replace(
            /<link rel="stylesheet" href="styles.css">/,
            '<link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">\n    <link rel="stylesheet" href="styles.css">'
        );
    }
    
    // Atualizar logo no header
    conteudo = conteudo.replace(
        /<div class="logo">\s*<a href="[^"]*">\s*<span class="logo-icon">[^<]*<\/span>\s*<span class="logo-text">ATACAMIX<\/span>\s*<\/a>\s*<\/div>/,
        `<div class="logo">
                    <a href="index.html">
                        <img src="assets/images/logo-atacamix.svg" alt="Atacamix - Embalagens de Qualidade" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline'; this.nextElementSibling.nextElementSibling.style.display='inline';">
                        <span class="logo-icon" style="display: none;">📦</span>
                        <span class="logo-text">ATACAMIX</span>
                    </a>
                </div>`
    );
    
    // Atualizar footer com logo
    if (conteudo.includes('<div class="footer-col">') && !conteudo.includes('footer-logo')) {
        conteudo = conteudo.replace(
            /<div class="footer-col">\s*<h3>Atacamix<\/h3>/,
            `<div class="footer-col">
                    <div class="footer-logo">
                        <img src="assets/images/logo-atacamix-white.svg" alt="Atacamix" onerror="this.style.display='none';">
                    </div>
                    <h3>Atacamix</h3>`
        );
    }
    
    fs.writeFileSync(arquivo, conteudo, 'utf8');
    console.log(`✓ ${arquivo} atualizado`);
}

arquivos.forEach(arquivo => {
    if (fs.existsSync(arquivo)) {
        atualizarLogo(arquivo);
    }
});

console.log('\n✅ Todos os arquivos foram atualizados!');


