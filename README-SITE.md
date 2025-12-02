# Site Atacamix

Site institucional e comercial da Atacamix - Distribuidora de Embalagens.

## 📁 Estrutura do Site

```
atacamix/
│
├── index.html          # Página inicial
├── catalogo.html       # Catálogo de produtos
├── sobre.html          # Sobre a empresa
├── contato.html        # Página de contato
├── orcamento.html      # Formulário de orçamento
├── styles.css          # Estilos principais
├── script.js           # JavaScript
└── README-SITE.md      # Este arquivo
```

## 🎨 Características

- **Design Responsivo:** Adaptado para desktop, tablet e mobile
- **Identidade Visual:** Aplicação da paleta de cores e tipografia definidas
- **Performance:** Código otimizado e leve
- **Acessibilidade:** Estrutura semântica e navegação intuitiva
- **SEO:** Meta tags e estrutura otimizada

## 📄 Páginas

### Home (index.html)
- Banner hero com slogan
- Seção de diferenciais
- Produtos principais
- Áreas atendidas
- CTA final

### Catálogo (catalogo.html)
- Catálogo completo de produtos
- Organizado por categorias
- Informações detalhadas de cada produto
- Links diretos para orçamento

### Sobre (sobre.html)
- História da empresa
- Missão, visão e valores
- Diferenciais detalhados
- CTAs para contato

### Contato (contato.html)
- Informações de contato
- Formulário de contato
- Mapa de localização
- Horários de atendimento

### Orçamento (orcamento.html)
- Formulário completo de orçamento
- Campos para dados do cliente
- Seleção de produtos
- Informações sobre personalização

## 🎯 Elementos Obrigatórios Implementados

✅ Botão fixo do WhatsApp
✅ Formulário para orçamento/pedido
✅ Cabeçalho com menu
✅ Banner com slogan
✅ Seção com diferenciais
✅ Seção com principais produtos
✅ Seção de áreas atendidas

## 📱 Funcionalidades

- Menu responsivo (mobile)
- Formulários com validação
- Máscaras de telefone e CEP
- Scroll suave
- Animações de entrada
- Botão WhatsApp flutuante

## 🚀 Como Usar

1. Abra o arquivo `index.html` no navegador
2. Navegue pelas páginas através do menu
3. Preencha os formulários (atualmente exibem alertas)
4. Use o botão WhatsApp para contato direto

## ⚙️ Personalização

### Cores
As cores estão definidas em variáveis CSS no início do arquivo `styles.css`:
```css
:root {
  --primary: #1E3A5F;
  --secondary: #4A90E2;
  --accent: #FF6B35;
  /* ... */
}
```

### Imagens
Substitua as imagens placeholder pelos produtos reais:
- Atualize os `src` das tags `<img>`
- Mantenha proporções adequadas
- Use formatos otimizados (WebP, JPG)

### Formulários
Para conectar os formulários a um backend:
1. Configure EmailJS, Formspree ou seu próprio servidor
2. Atualize a função `enviarFormulario()` em `script.js`
3. Adicione validações adicionais se necessário

## 📞 Informações de Contato

- **Endereço:** R. José Oscar Torezan, 575, Park Empresarial de Iracemápolis II, Iracemápolis - SP, CEP: 13.498-290
- **WhatsApp:** (19) 3444-4444
- **E-mail:** contato@atacamix.com
- **CNPJ:** 50.445.934/0001-05

## 🔧 Próximos Passos

1. Substituir imagens placeholder por fotos reais dos produtos
2. Configurar backend para formulários (EmailJS, Formspree, etc.)
3. Adicionar Google Analytics
4. Configurar Google Maps com coordenadas corretas
5. Otimizar imagens (compressão, WebP)
6. Adicionar mais produtos ao catálogo
7. Implementar busca de produtos (opcional)
8. Adicionar blog/notícias (opcional)

## 📝 Notas

- Os formulários atualmente exibem alertas. Configure o backend para envio real.
- O mapa do Google Maps precisa das coordenadas corretas.
- As imagens são placeholders - substitua pelas fotos reais dos produtos.
- O site está pronto para produção após substituir imagens e configurar formulários.

---

*Site desenvolvido para Atacamix - 2024*






