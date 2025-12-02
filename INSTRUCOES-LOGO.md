# INSTRUÇÕES PARA ADICIONAR A LOGO

## ✅ O que já foi feito:

1. ✅ Estrutura CSS criada para a logo
2. ✅ Pasta `assets/images/` criada
3. ✅ `index.html` atualizado com logo
4. ✅ `catalogo.html` atualizado com logo

## 📋 O que você precisa fazer:

### 1. Adicionar os arquivos de imagem

Coloque os seguintes arquivos na pasta `assets/images/`:

- **logo-atacamix.svg** (ou .png) - Logo principal com fundo transparente
- **logo-atacamix-white.svg** (ou .png) - Logo branca para fundos escuros
- **favicon.ico** - Ícone para a aba do navegador (32x32px ou 16x16px)

### 2. Arquivos que ainda precisam ser atualizados:

Os seguintes arquivos precisam ter a logo adicionada no header e footer:

- catalogo-completo.html
- sobre.html
- sobre-completo.html
- contato.html
- orcamento.html
- produtos-detalhados.html
- atendimento-servicos.html

### 3. Como atualizar cada arquivo:

**No HEAD (adicionar favicon):**
```html
<link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
```

**No HEADER (substituir logo):**
```html
<div class="logo">
    <a href="index.html">
        <img src="assets/images/logo-atacamix.svg" alt="Atacamix - Embalagens de Qualidade" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline'; this.nextElementSibling.nextElementSibling.style.display='inline';">
        <span class="logo-icon" style="display: none;">📦</span>
        <span class="logo-text">ATACAMIX</span>
    </a>
</div>
```

**No FOOTER (adicionar logo antes do h3):**
```html
<div class="footer-col">
    <div class="footer-logo">
        <img src="assets/images/logo-atacamix-white.svg" alt="Atacamix" onerror="this.style.display='none';">
    </div>
    <h3>Atacamix</h3>
    ...
</div>
```

## 🎨 Onde a logo aparece:

1. **Header** - Logo principal em todas as páginas (azul)
2. **Footer** - Logo branca no rodapé de todas as páginas
3. **Hero Section** - Logo branca no banner da página inicial (opcional)
4. **Favicon** - Ícone na aba do navegador

## 📝 Nota:

O código usa `onerror` para mostrar o texto "ATACAMIX" caso a imagem não carregue. Assim, o site funciona mesmo antes de você adicionar as imagens.


