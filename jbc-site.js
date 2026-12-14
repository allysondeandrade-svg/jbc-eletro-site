(function () {
  var DESCONTO_PIX = 0.05;

  // 1. Carrega a fonte Montserrat
  if (!document.getElementById('jbc-font-montserrat')) {
    var fontLink = document.createElement('link');
    fontLink.id = 'jbc-font-montserrat';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(fontLink);
  }

  // 2. Injeta o CSS personalizado
  if (!document.getElementById('jbc-custom-css')) {
    var style = document.createElement('style');
    style.id = 'jbc-custom-css';
    style.textContent = [
      '.js-item-product.has-pix-custom .item-installments,',
      '.js-item-product.has-pix-custom .item-price-container {',
      '  display: none !important;',
      '}',
      '/* Badge de desconto (ex: 11% OFF) mais compacta e moderna */',
      '.labels {',
      '  top: 8px !important;',
      '  right: 8px !important;',
      '}',
      '.labels .label {',
      '  padding: 4px 8px !important;',
      '  font-size: 10px !important;',
      '  font-weight: 600 !important;',
      '  line-height: 1.2 !important;',
      '  border-radius: 4px !important;',
      '  margin-bottom: 4px !important;',
      '  font-family: "Montserrat", sans-serif !important;',
      '  letter-spacing: 0.3px;',
      '}',
      '.js-product-table, .js-item-product-row {',
      '  display: flex !important;',
      '  flex-wrap: wrap !important;',
      '  align-items: stretch !important;',
      '}',
      '.js-item-product {',
      '  display: flex !important;',
      '  flex-direction: column !important;',
      '  align-self: stretch !important;',
      '}',
      '.js-item-product .js-product-container {',
      '  height: 100% !important;',
      '  width: 100% !important;',
      '  display: flex !important;',
      '  flex-direction: column !important;',
      '}',
      '.js-item-product .item-image {',
      '  position: relative !important;',
      '  height: auto !important;',
      '}',
      '.js-item-product .item-description {',
      '  min-height: 0 !important;',
      '  height: auto !important;',
      '  flex: 1 1 auto !important;',
      '  padding-bottom: 48px !important;',
      '  position: static !important;',
      '}',
      '.js-item-product .item-name {',
      '  min-height: 2.5em !important;',
      '  margin-bottom: 4px !important;',
      '}',
      '.js-item-product .item-description-container {',
      '  position: static !important;',
      '  bottom: auto !important;',
      '  top: auto !important;',
      '}',
      '.js-item-product .item-link {',
      '  position: static !important;',
      '  height: auto !important;',
      '}',
      '.pix-custom-block {',
      '  margin-top: 0;',
      '  text-align: left;',
      '  line-height: 1.25;',
      '  font-family: "Montserrat", sans-serif;',
      '}',
      '.pix-custom-line1 {',
      '  display: flex !important;',
      '  flex-wrap: nowrap !important;',
      '  align-items: baseline !important;',
      '  white-space: nowrap !important;',
      '  gap: 5px;',
      '}',
      '.pix-custom-value {',
      '  font-size: 22px;',
      '  font-weight: 600 !important;',
      '  color: #008060;',
      '  letter-spacing: -0.3px;',
      '}',
      '.pix-custom-suffix {',
      '  font-size: 13px;',
      '  font-weight: 400;',
      '  color: #333333;',
      '}',
      '.pix-custom-line2 {',
      '  margin-top: 2px;',
      '  font-size: 13px;',
      '  font-weight: 400;',
      '  color: #333333;',
      '}',
      '.pix-promo-line {',
      '  white-space: nowrap;',
      '  font-size: 12px;',
      '}',
      '.pix-promo-word {',
      '  font-size: 10px;',
      '  font-weight: 400;',
      '  color: #555555;',
      '}',
      '.pix-compare-strike {',
      '  text-decoration: line-through;',
      '  white-space: nowrap;',
      '}',
      '.pix-por-bold {',
      '  font-weight: 700;',
      '  color: #000000;',
      '  white-space: nowrap;',
      '}',
      '/* Página do produto */',
      '.has-pix-detail-custom #price_display,',
      '.has-pix-detail-custom #compare_price_display,',
      '.js-product-payments-container .js-max-installments-container,',
      '.js-product-payments-container [class*="js-product-discount"] {',
      '  display: none !important;',
      '}',
      '.pix-detail-block {',
      '  margin: 0 0 10px 0;',
      '  text-align: left;',
      '  line-height: 1.25;',
      '  font-family: "Montserrat", sans-serif;',
      '}',
      '.pix-detail-block .pix-custom-value {',
      '  font-size: 32px;',
      '  font-weight: 600 !important;',
      '  color: #008060;',
      '  letter-spacing: -0.5px;',
      '}',
      '.pix-detail-block .pix-custom-suffix {',
      '  font-size: 16px;',
      '  font-weight: 400;',
      '  color: #333333;',
      '}',
      '.pix-detail-block .pix-custom-line2 {',
      '  margin-top: 4px;',
      '  font-size: 15px;',
      '  font-weight: 400;',
      '  color: #333333;',
      '}',
      '.pix-detail-block .pix-promo-line {',
      '  font-size: 14px;',
      '}',
      '.pix-detail-block .pix-promo-word {',
      '  font-size: 11px;',
      '}',
      '/* Cabeçalho do produto mais compacto, título Montserrat e sem breadcrumbs */',
      '.page-header[data-store="page-title"] {',
      '  padding: 14px 0 !important;',
      '}',
      '#product-name {',
      '  font-family: "Montserrat", sans-serif !important;',
      '  font-size: 24px !important;',
      '  font-weight: 600 !important;',
      '  line-height: 1.25 !important;',
      '  margin-bottom: 0 !important;',
      '}',
      '.page-header .breadcrumbs,',
      '.page-header .breadcrumb,',
      '[data-store="breadcrumbs"] {',
      '  display: none !important;',
      '}',
      '/* Botões arredondados e botão Comprar verde (#008060) em negrito */',
      '[data-store="product-buy-button"] {',
      '  background-color: #008060 !important;',
      '  border-color: #008060 !important;',
      '  color: #ffffff !important;',
      '  font-family: "Montserrat", sans-serif !important;',
      '  font-weight: 700 !important;',
      '  border-radius: 10px !important;',
      '  transition: background-color 0.2s ease !important;',
      '}',
      '[data-store="product-buy-button"]:hover {',
      '  background-color: #006b50 !important;',
      '  border-color: #006b50 !important;',
      '}',
      '.js-product-payments-container .btn,',
      '.js-product-payments-container a.btn,',
      '.js-modal-open[data-toggle="#installments-modal"] .btn {',
      '  border-radius: 10px !important;',
      '  font-family: "Montserrat", sans-serif !important;',
      '}',
      '.js-calculate-shipping {',
      '  border-radius: 0 10px 10px 0 !important;',
      '  font-family: "Montserrat", sans-serif !important;',
      '}',
      '.js-shipping-input {',
      '  border-radius: 10px 0 0 10px !important;',
      '}',
      '.js-quantity,',
      '.js-quantity .form-control {',
      '  border-radius: 10px !important;',
      '}',
      '.btn-variant,',
      '.js-insta-variant {',
      '  border-radius: 10px !important;',
      '  font-family: "Montserrat", sans-serif !important;',
      '}',
      '#product_form.jbc-reordered {',
      '  margin-top: 6px !important;',
      '  padding-top: 0 !important;',
      '}',
      '.jbc-buy-row-top {',
      '  margin-bottom: 16px !important;',
      '}',
      '.jbc-payments-after-cep {',
      '  margin-top: 16px !important;',
      '}',
      '@media (max-width: 767px) {',
      '  .page-header[data-store="page-title"] {',
      '    padding: 10px 0 !important;',
      '  }',
      '  #product-name {',
      '    font-size: 18px !important;',
      '    line-height: 1.2 !important;',
      '  }',
      '}',
      '/* Estrelas de avaliação clicáveis na página do produto */',
      '.jbc-rating-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  margin: 0 0 2px 0;',
      '  padding: 0;',
      '  background: none;',
      '  border: none;',
      '  cursor: pointer;',
      '  font-family: "Montserrat", sans-serif;',
      '  text-decoration: none;',
      '}',
      '.jbc-rating-badge:hover .jbc-rating-count {',
      '  text-decoration: underline;',
      '}',
      '.jbc-rating-stars {',
      '  color: #f59e0b;',
      '  font-size: 16px;',
      '  letter-spacing: 1px;',
      '  line-height: 1;',
      '}',
      '.jbc-rating-score {',
      '  font-size: 14px;',
      '  font-weight: 600;',
      '  color: #1e293b;',
      '}',
      '.jbc-rating-count {',
      '  font-size: 13px;',
      '  font-weight: 400;',
      '  color: #64748b;',
      '}',
      '/* Estrelas na vitrine / tela inicial (altura fixa para manter todos os cards alinhados) */',
      '.jbc-card-rating-slot {',
      '  height: 20px;',
      '  display: flex;',
      '  align-items: center;',
      '  margin: 6px 0 6px 0;',
      '}',
      '.jbc-card-rating {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '  margin: 0;',
      '  font-family: "Montserrat", sans-serif;',
      '  text-decoration: none;',
      '  line-height: 1;',
      '}',
      '.jbc-card-rating-stars {',
      '  color: #f59e0b;',
      '  font-size: 13px;',
      '  letter-spacing: 0.5px;',
      '  line-height: 1;',
      '}',
      '.jbc-card-rating-text {',
      '  font-size: 11px;',
      '  font-weight: 500;',
      '  color: #64748b;',
      '  line-height: 1;',
      '}',
      '/* Carrossel de Categorias (Bolinhas) na Home */',
      '.jbc-cat-carousel-section {',
      '  padding: 20px 0 8px 0;',
      '  font-family: "Montserrat", sans-serif;',
      '}',
      '.jbc-cat-carousel-track {',
      '  display: flex;',
      '  align-items: flex-start;',
      '  justify-content: center;',
      '  gap: 24px;',
      '  overflow-x: auto;',
      '  scroll-snap-type: x mandatory;',
      '  -webkit-overflow-scrolling: touch;',
      '  scrollbar-width: none;',
      '  padding: 6px 12px 10px 12px;',
      '}',
      '.jbc-cat-carousel-track::-webkit-scrollbar {',
      '  display: none;',
      '}',
      '.jbc-cat-item {',
      '  flex: 0 0 auto;',
      '  width: 108px;',
      '  display: flex;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  text-align: center;',
      '  text-decoration: none !important;',
      '  scroll-snap-align: start;',
      '  transition: transform 0.2s ease;',
      '}',
      '.jbc-cat-item:hover,',
      '.jbc-cat-item:focus-visible {',
      '  transform: translateY(-3px);',
      '  outline: none;',
      '}',
      '.jbc-cat-circle {',
      '  width: 96px;',
      '  height: 96px;',
      '  border-radius: 50%;',
      '  background: #F3F4F6;',
      '  border: 1.5px solid transparent;',
      '  box-shadow: none;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  overflow: hidden;',
      '  padding: 12px;',
      '  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;',
      '}',
      '.jbc-cat-item:hover .jbc-cat-circle,',
      '.jbc-cat-item:focus-visible .jbc-cat-circle {',
      '  border-color: #9C702F;',
      '  box-shadow: 0 6px 14px rgba(156, 112, 47, 0.18);',
      '}',
      '.jbc-cat-circle img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: contain;',
      '  mix-blend-mode: multiply;',
      '}',
      '.jbc-cat-name {',
      '  margin-top: 8px;',
      '  font-family: "Montserrat", sans-serif;',
      '  font-size: 12px;',
      '  font-weight: 500;',
      '  color: #1e293b;',
      '  line-height: 1.2;',
      '}',
      '/* Padronização de benefícios com ícones na descrição do produto */',
      '.jbc-benefit-item {',
      '  display: flex !important;',
      '  align-items: center;',
      '  gap: 12px;',
      '  padding: 10px 12px;',
      '  margin: 0 0 8px 0 !important;',
      '  background: #F9FAFB;',
      '  border: 1px solid #F3F4F6;',
      '  border-radius: 10px;',
      '  font-family: "Montserrat", sans-serif;',
      '  font-size: 14px;',
      '  line-height: 1.4;',
      '  color: #1e293b;',
      '}',
      '.jbc-benefit-icon {',
      '  flex: 0 0 36px;',
      '  width: 36px;',
      '  height: 36px;',
      '  border-radius: 8px;',
      '  background: #F3F4F6;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  color: #9C702F;',
      '}',
      '.jbc-benefit-icon svg {',
      '  width: 20px;',
      '  height: 20px;',
      '}',
      '.jbc-benefit-text {',
      '  flex: 1;',
      '}',
      '/* Menu clicável em abas (1, 2, 3) para Fogões Industriais */',
      '.jbc-tabs-box {',
      '  margin: 0 0 24px 0;',
      '  background: #ffffff;',
      '  border: 1px solid #e2e8f0;',
      '  border-radius: 12px;',
      '  overflow: hidden;',
      '  font-family: "Montserrat", sans-serif;',
      '}',
      '.jbc-tabs-nav {',
      '  display: flex;',
      '  background: #F3F4F6;',
      '  border-bottom: 1px solid #e2e8f0;',
      '  overflow-x: auto;',
      '  scrollbar-width: none;',
      '}',
      '.jbc-tabs-nav::-webkit-scrollbar {',
      '  display: none;',
      '}',
      '.jbc-tab-btn {',
      '  flex: 1 1 auto;',
      '  white-space: nowrap;',
      '  padding: 12px 14px;',
      '  background: transparent;',
      '  border: none;',
      '  border-bottom: 2.5px solid transparent;',
      '  font-family: "Montserrat", sans-serif;',
      '  font-size: 13px;',
      '  font-weight: 500;',
      '  color: #475569;',
      '  cursor: pointer;',
      '  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;',
      '}',
      '.jbc-tab-btn:hover {',
      '  color: #0f172a;',
      '  background: rgba(255, 255, 255, 0.6);',
      '}',
      '.jbc-tab-btn.is-active {',
      '  color: #9C702F;',
      '  font-weight: 600;',
      '  background: #ffffff;',
      '  border-bottom-color: #9C702F;',
      '}',
      '.jbc-tab-panel {',
      '  display: none;',
      '  padding: 16px;',
      '  font-size: 14px;',
      '  line-height: 1.5;',
      '  color: #1e293b;',
      '}',
      '.jbc-tab-panel.is-active {',
      '  display: block;',
      '}',
      '.jbc-spec-list {',
      '  list-style: none;',
      '  margin: 0;',
      '  padding: 0;',
      '  display: flex;',
      '  flex-direction: column;',
      '  gap: 8px;',
      '}',
      '.jbc-spec-list li {',
      '  display: flex;',
      '  align-items: flex-start;',
      '  gap: 8px;',
      '  padding: 8px 10px;',
      '  background: #F9FAFB;',
      '  border-radius: 8px;',
      '  font-size: 13.5px;',
      '}',
      '.jbc-spec-dot {',
      '  flex: 0 0 auto;',
      '  font-weight: 700;',
      '  color: #008060;',
      '}',
      '.jbc-spec-warn {',
      '  flex: 0 0 auto;',
      '  font-weight: 700;',
      '  color: #b45309;',
      '}',
      '@media (max-width: 767px) {',
      '  .jbc-tab-btn {',
      '    font-size: 12px;',
      '    padding: 10px 12px;',
      '  }',
      '  .jbc-tab-panel {',
      '    padding: 12px;',
      '  }',
      '  .jbc-spec-list li {',
      '    font-size: 12.5px;',
      '  }',
      '}',
      '@media (max-width: 767px) {',
      '  .jbc-cat-carousel-section {',
      '    padding: 14px 0 4px 0;',
      '  }',
      '  .jbc-cat-carousel-track {',
      '    justify-content: flex-start;',
      '    gap: 14px;',
      '    padding: 4px 14px 8px 14px;',
      '  }',
      '  .jbc-cat-item {',
      '    width: 80px;',
      '  }',
      '  .jbc-cat-circle {',
      '    width: 74px;',
      '    height: 74px;',
      '    padding: 10px;',
      '  }',
      '  .jbc-cat-name {',
      '    margin-top: 6px;',
      '    font-size: 11px;',
      '  }',
      '}',
      '@media (max-width: 767px) {',
      '  .pix-detail-block .pix-custom-value { font-size: 26px !important; }',
      '  .pix-detail-block .pix-custom-suffix { font-size: 14px !important; }',
      '  .pix-detail-block .pix-custom-line2 { font-size: 14px !important; }',
      '  .js-item-product .item-link { padding: 10px 10px 8px 10px !important; }',
      '  .pix-custom-line1 {',
      '    display: flex !important;',
      '    flex-wrap: nowrap !important;',
      '    align-items: baseline !important;',
      '    white-space: nowrap !important;',
      '    gap: 3px !important;',
      '  }',
      '  .pix-custom-value {',
      '    font-size: 14px !important;',
      '    font-weight: 600 !important;',
      '    letter-spacing: -0.3px;',
      '  }',
      '  .pix-custom-suffix { font-size: 10px !important; }',
      '  .pix-custom-line2 { font-size: 11px !important; }',
      '  .pix-promo-line { font-size: 9.5px !important; letter-spacing: -0.2px; }',
      '  .pix-promo-word { font-size: 8px !important; }',
      '  .pix-detail-block .pix-promo-line { font-size: 13px !important; }',
      '  .pix-detail-block .pix-promo-word { font-size: 10px !important; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function formatarBRL(valor) {
    return 'R$\u00A0' + valor.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function extrairNumero(texto) {
    if (!texto) return null;
    var limpo = texto.replace(/[^\d,]/g, '').replace(',', '.');
    var numero = parseFloat(limpo);
    return isNaN(numero) ? null : numero;
  }

  function limparParcelas(texto) {
    if (!texto) return '';
    return texto
      .replace(/sem juros/gi, '')
      .replace(/R\$\s*/g, 'R$\u00A0')
      .replace(/\s+/g, ' ')
      .replace(/R\$ /g, 'R$\u00A0')
      .trim();
  }

  function aplicarPrecoPix() {
    var cards = document.querySelectorAll('.js-item-product');

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      if (card.querySelector('.pix-custom-block')) continue;

      var precoEl = card.querySelector('.js-price-display');
      if (!precoEl) continue;

      var valorOriginal = extrairNumero(precoEl.textContent);
      if (!valorOriginal || valorOriginal <= 0) continue;

      var valorPix = valorOriginal * (1 - DESCONTO_PIX);

      var compareEl = card.querySelector('.js-compare-price-display');
      var valorCompare = compareEl ? extrairNumero(compareEl.textContent) : null;
      var temPromo = valorCompare && valorCompare > valorOriginal;

      var parcelasEl = card.querySelector('.item-installments');
      var textoParcelas = parcelasEl ? limparParcelas(parcelasEl.textContent) : '';

      var linha2Html = '';
      if (temPromo) {
        linha2Html =
          '<div class="pix-custom-line2 pix-promo-line">' +
            '<span class="pix-promo-word">de</span> <span class="pix-compare-strike">' + formatarBRL(valorCompare) + '</span> <span class="pix-promo-word">por</span> <strong class="pix-por-bold">' + formatarBRL(valorOriginal) + '</strong>' +
          '</div>' +
          '<div class="pix-custom-line2">' +
            (textoParcelas ? 'em ' + textoParcelas : 'no cartão') +
          '</div>';
      } else {
        var linha2 = textoParcelas
          ? formatarBRL(valorOriginal) + ' em ' + textoParcelas
          : formatarBRL(valorOriginal) + ' no cartão';
        linha2Html = '<div class="pix-custom-line2">' + linha2 + '</div>';
      }

      var bloco = document.createElement('div');
      bloco.className = 'pix-custom-block';
      bloco.innerHTML =
        '<div class="pix-custom-line1">' +
          '<span class="pix-custom-value">' + formatarBRL(valorPix) + '</span>' +
          '<span class="pix-custom-suffix">no Pix ou</span>' +
        '</div>' +
        linha2Html;

      var containerPreco = card.querySelector('.item-price-container') || precoEl.parentNode;
      if (containerPreco && containerPreco.parentNode) {
        var ratingSlot = document.createElement('div');
        ratingSlot.className = 'jbc-card-rating-slot';
        containerPreco.parentNode.insertBefore(ratingSlot, containerPreco.nextSibling);
        containerPreco.parentNode.insertBefore(bloco, ratingSlot.nextSibling);
        card.classList.add('has-pix-custom');
      }
    }
  }

  function aplicarPrecoPixDetalhe() {
    var precoEl = document.getElementById('price_display');
    if (!precoEl) return;

    var textoAtual = precoEl.textContent || '';
    var valorOriginal = extrairNumero(textoAtual);
    if (!valorOriginal || valorOriginal <= 0) return;

    var container = precoEl.closest('[data-store^="product-price-"]') || precoEl.parentNode.parentNode;
    if (!container) return;

    var compareEl = document.getElementById('compare_price_display');
    var valorCompare = compareEl ? extrairNumero(compareEl.textContent) : null;
    var temPromo = valorCompare && valorCompare > valorOriginal;
    var chavePreco = String(valorOriginal) + '|' + String(temPromo ? valorCompare : '');

    var blocoExistente = container.querySelector('.pix-detail-block');
    if (blocoExistente && blocoExistente.getAttribute('data-last-price') === chavePreco) {
      return;
    }

    var valorPix = valorOriginal * (1 - DESCONTO_PIX);

    var parcelasEl = document.querySelector('.js-max-installments');
    var textoParcelas = parcelasEl ? limparParcelas(parcelasEl.textContent) : '';

    var linha2Html = '';
    if (temPromo) {
      linha2Html =
        '<div class="pix-custom-line2 pix-promo-line">' +
          '<span class="pix-promo-word">de</span> <span class="pix-compare-strike">' + formatarBRL(valorCompare) + '</span> <span class="pix-promo-word">por</span> <strong class="pix-por-bold">' + formatarBRL(valorOriginal) + '</strong>' +
        '</div>' +
        '<div class="pix-custom-line2">' +
          (textoParcelas ? 'em ' + textoParcelas : 'no cartão') +
        '</div>';
    } else {
      var linha2 = textoParcelas
        ? formatarBRL(valorOriginal) + ' em ' + textoParcelas
        : formatarBRL(valorOriginal) + ' no cartão';
      linha2Html = '<div class="pix-custom-line2">' + linha2 + '</div>';
    }

    if (!blocoExistente) {
      blocoExistente = document.createElement('div');
      blocoExistente.className = 'pix-detail-block';
      container.appendChild(blocoExistente);
      container.classList.add('has-pix-detail-custom');
    }

    blocoExistente.setAttribute('data-last-price', chavePreco);
    blocoExistente.innerHTML =
      '<div class="pix-custom-line1">' +
        '<span class="pix-custom-value">' + formatarBRL(valorPix) + '</span>' +
        '<span class="pix-custom-suffix">no Pix ou</span>' +
      '</div>' +
      linha2Html;
  }

  function aplicarEstrelasAvaliacao() {
    var secaoAvaliacoes = document.getElementById('avaliacoes-shopee');
    if (!secaoAvaliacoes) return;
    if (document.querySelector('.jbc-rating-badge')) return;

    var precoEl = document.getElementById('price_display');
    if (!precoEl) return;

    var container = precoEl.closest('[data-store^="product-price-"]') || precoEl.parentNode.parentNode;
    if (!container || !container.parentNode) return;

    // Extrai a nota (ex: 4.9) e quantidade (ex: 277) direto do bloco de avaliações
    var textoSecao = secaoAvaliacoes.textContent || '';
    var matchNota = textoSecao.match(/(\d[.,]\d)\s*\/\s*5/);
    var matchQtd = textoSecao.match(/(\d+)\s*avalia/i);

    var nota = matchNota ? matchNota[1].replace(',', '.') : '5.0';
    var qtdTexto = matchQtd ? '(' + matchQtd[1] + ' avaliações)' : '(Ver avaliações)';

    var badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'jbc-rating-badge';
    badge.innerHTML =
      '<span class="jbc-rating-stars">★★★★★</span>' +
      '<span class="jbc-rating-score">' + nota + '</span>' +
      '<span class="jbc-rating-count">' + qtdTexto + '</span>';

    badge.addEventListener('click', function () {
      secaoAvaliacoes.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    container.parentNode.insertBefore(badge, container);
  }

  function renderizarEstrelasCard(card, url, dados) {
    if (!dados || !dados.nota || card.querySelector('.jbc-card-rating')) return;
    var slot = card.querySelector('.jbc-card-rating-slot');
    if (!slot) return;

    var link = document.createElement('a');
    link.className = 'jbc-card-rating';
    link.href = url + '#avaliacoes-shopee';
    link.innerHTML =
      '<span class="jbc-card-rating-stars">★★★★★</span>' +
      '<span class="jbc-card-rating-text">' + dados.nota + (dados.qtd ? ' (' + dados.qtd + ')' : '') + '</span>';

    slot.appendChild(link);
  }

  function aplicarEstrelasVitrine() {
    var cards = document.querySelectorAll('.js-item-product');
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        if (card.getAttribute('data-jbc-rating-checked')) return;
        var linkEl = card.querySelector('a[href*="/produtos/"]');
        if (!linkEl) return;

        var url = linkEl.href.split('#')[0].split('?')[0];
        card.setAttribute('data-jbc-rating-checked', '1');

        var cacheKey = 'jbc_rating_' + url;
        try {
          var cached = sessionStorage.getItem(cacheKey);
          if (cached) {
            renderizarEstrelasCard(card, url, JSON.parse(cached));
            return;
          }
        } catch (e) {}

        fetch(url)
          .then(function (res) { return res.text(); })
          .then(function (html) {
            var idx = html.indexOf('id="avaliacoes-shopee"');
            if (idx === -1) {
              try { sessionStorage.setItem(cacheKey, JSON.stringify({ nota: null })); } catch (e) {}
              return;
            }
            var trecho = html.substring(idx, idx + 1500);
            var matchNota = trecho.match(/(\d[.,]\d)\s*\/\s*5/);
            var matchQtd = trecho.match(/(\d+)\s*avalia/i);
            var dados = {
              nota: matchNota ? matchNota[1].replace(',', '.') : '5.0',
              qtd: matchQtd ? matchQtd[1] : ''
            };
            try { sessionStorage.setItem(cacheKey, JSON.stringify(dados)); } catch (e) {}
            renderizarEstrelasCard(card, url, dados);
          })
          .catch(function () {});
      })(cards[i]);
    }
  }

  function aplicarCarrosselCategorias() {
    if (document.getElementById('jbc-cat-carousel')) return;
    var alvo = document.querySelector('[data-store="home-products-new"]');
    if (!alvo || !alvo.parentNode) return;

    var categorias = [
      {
        nome: 'Fogões Industriais',
        url: 'https://www.jbceletro.com.br/fogoes-industriais/',
        img: 'https://allysondeandrade-svg.github.io/jbc-eletro-site/img/cat-fogoes.jpg'
      },
      {
        nome: 'Fritadeiras Elétricas',
        url: 'https://www.jbceletro.com.br/fritadeiras-eletricas/',
        img: 'https://allysondeandrade-svg.github.io/jbc-eletro-site/img/cat-fritadeiras.jpg'
      },
      {
        nome: 'Chapas de Lanche',
        url: 'https://www.jbceletro.com.br/chapas-a-gas/',
        img: 'https://dcdn-us.mitiendanube.com/stores/002/859/660/products/chapa_40_x_80_com_prensa_1-removebg-preview-copia1-c4a21fb0f9cd3d8ea216790852930856-320-0.webp'
      },
      {
        nome: 'Estufas Elétricas',
        url: 'https://www.jbceletro.com.br/estufas-eletricas/',
        img: 'https://allysondeandrade-svg.github.io/jbc-eletro-site/img/cat-estufas.png'
      },
      {
        nome: 'Panelas',
        url: 'https://www.jbceletro.com.br/panelas/',
        img: 'https://dcdn-us.mitiendanube.com/stores/002/859/660/products/8-1b8293a7bce805e87817823127203722-320-0.webp'
      },
      {
        nome: 'Banhos-Marias',
        url: 'https://www.jbceletro.com.br/marmiteiros-eletricos1/',
        img: 'https://allysondeandrade-svg.github.io/jbc-eletro-site/img/cat-banhos-marias.jpg'
      },
      {
        nome: 'Acessórios',
        url: 'https://www.jbceletro.com.br/acessorios-2zq8k/',
        img: 'https://dcdn-us.mitiendanube.com/stores/002/859/660/products/tampa-dobra-1-c216527078a41ad33017970011826467-320-0.webp'
      },
      {
        nome: 'Gaveteiros',
        url: 'https://www.jbceletro.com.br/gaveteiros-u2jlr/',
        img: 'https://allysondeandrade-svg.github.io/jbc-eletro-site/img/cat-gaveteiros.jpg'
      }
    ];

    var section = document.createElement('section');
    section.id = 'jbc-cat-carousel';
    section.className = 'jbc-cat-carousel-section';

    var html = '<div class="container"><div class="jbc-cat-carousel-track">';
    for (var i = 0; i < categorias.length; i++) {
      var cat = categorias[i];
      html +=
        '<a class="jbc-cat-item" href="' + cat.url + '">' +
          '<div class="jbc-cat-circle">' +
            '<img src="' + cat.img + '" alt="' + cat.nome + '" loading="lazy">' +
          '</div>' +
          '<span class="jbc-cat-name">' + cat.nome + '</span>' +
        '</a>';
    }
    html += '</div></div>';

    section.innerHTML = html;
    alvo.parentNode.insertBefore(section, alvo);
  }

  function obterIconeBeneficio(texto) {
    var t = (texto || '').toLowerCase();
    // Queimador com fogo (Chamas / Queimador / Fogo / Gás)
    if (/(chama|queimador|fogo|aquec|alta press)/.test(t) && !/(mangueira|botij|gordura|coletor)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 2.5 3 4 3 7a3 3 0 1 1-6 0c0-1.5.8-2.8 1.5-3.8C11 6.5 12 4.5 12 2z"/><path d="M6 14h12"/><path d="M4 17h16"/><path d="M7 17v3M17 17v3"/></svg>';
    }
    // Mangueira / Botijão / Registro / Gás
    if (/(mangueira|botij|registro|gás|gas)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="14" rx="4"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M10 3h4"/><path d="M7 13h10"/></svg>';
    }
    // Coletor de gordura / Limpeza / Bandeja
    if (/(gordura|limpeza|limpar|coletor|higien)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg>';
    }
    // Paneleiro / Espaço / Apoio / Prateleira / Gaveta
    if (/(paneleiro|espaço|apoiar|prateleira|gaveta|organiza)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1"/><rect x="3" y="13" width="18" height="5" rx="1"/><path d="M6 9v4M18 9v4M6 18v2M18 18v2"/></svg>';
    }
    // Grelha / Removível / Cuba / Cesto
    if (/(grelha|remov|cuba|cesto|bandeja)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>';
    }
    // Vídeo / Montagem / Tutorial
    if (/(vídeo|video|montagem|instala)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/></svg>';
    }
    // Testado / Regulado / Garantia / Qualidade
    if (/(testado|regulado|garantia|qualidade|certific)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
    }
    // Aço / Inox / Pintura / Durabilidade / Resistente
    if (/(aço|aco|inox|pintura|durabilidade|resist|material|ferro)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
    }
    // Elétrico / Termostato / Temperatura / Potência / Volts
    if (/(elétric|eletric|termostato|temperatura|potência|potencia|110v|220v|bivolt|watts)/.test(t)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    }
    // Padrão (check suave)
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
  }

  function aplicarIconesDescricao() {
    var descricoes = document.querySelectorAll('.product-description .user-content, .user-content');
    for (var d = 0; d < descricoes.length; d++) {
      var desc = descricoes[d];
      var paragrafos = desc.querySelectorAll('p');
      for (var i = 0; i < paragrafos.length; i++) {
        var p = paragrafos[i];
        if (p.closest('#avaliacoes-shopee') || p.classList.contains('jbc-benefit-item')) continue;

        var texto = (p.textContent || '').trim();
        if (!/^[-•]\s+/.test(texto)) continue;

        var textoLimpo = texto.replace(/^[-•]\s+/, '').trim();
        if (!textoLimpo) continue;

        p.classList.add('jbc-benefit-item');
        p.innerHTML =
          '<span class="jbc-benefit-icon">' + obterIconeBeneficio(textoLimpo) + '</span>' +
          '<span class="jbc-benefit-text">' + textoLimpo + '</span>';
      }
    }
  }

  function reorganizarPaginaProduto() {
    var form = document.getElementById('product_form');
    if (!form || form.classList.contains('jbc-reordered')) return;

    // 1. Move a linha do botão Comprar para cima das variações (logo abaixo do preço)
    var buyBtn = form.querySelector('[data-store="product-buy-button"]');
    var variants = form.querySelector('.js-product-variants');
    if (buyBtn && variants && variants.parentNode === form) {
      var buyRow = buyBtn.closest('.form-row') || buyBtn.closest('.row') || buyBtn.parentNode;
      if (buyRow && buyRow.parentNode === form) {
        buyRow.classList.add('jbc-buy-row-top');
        form.insertBefore(buyRow, variants);
      }
    }

    // 2. Move "VER MEIOS DE PAGAMENTO" para depois do bloco de CEP
    var payments = document.querySelector('.js-product-payments-container');
    var shipping = document.getElementById('product-shipping-container') || document.querySelector('.js-shipping-calculator-container');
    if (payments && shipping && shipping.parentNode) {
      payments.classList.add('jbc-payments-after-cep');
      shipping.parentNode.insertBefore(payments, shipping.nextSibling);
    }

    form.classList.add('jbc-reordered');
  }

  function aplicarMenuAbasFogao() {
    if (document.getElementById('jbc-fogao-tabs')) return;
    var nomeEl = document.getElementById('product-name');
    if (!nomeEl) return;

    var urlAtual = (window.location.href || '').toLowerCase();
    var nomeProduto = (nomeEl.textContent || '').toLowerCase();
    var breadcrumbsEl = document.querySelector('.breadcrumbs, [data-store="breadcrumbs"]');
    var textoBreadcrumbs = breadcrumbsEl ? (breadcrumbsEl.textContent || '').toLowerCase() : '';

    var ehFogao = /fog[aã]o|fog[oõ]es/.test(nomeProduto) ||
                  /fogoes-industriais|fogao/.test(urlAtual) ||
                  /fog[oõ]es/.test(textoBreadcrumbs);
    if (!ehFogao) return;

    var desc = document.querySelector('.product-description .user-content') || document.querySelector('.user-content');
    if (!desc) return;

    var box = document.createElement('div');
    box.id = 'jbc-fogao-tabs';
    box.className = 'jbc-tabs-box';
    box.innerHTML =
      '<div class="jbc-tabs-nav" role="tablist">' +
        '<button type="button" class="jbc-tab-btn is-active" data-tab="1">1. Informações Básicas</button>' +
        '<button type="button" class="jbc-tab-btn" data-tab="2">2. Itens Inclusos</button>' +
        '<button type="button" class="jbc-tab-btn" data-tab="3">3. Instruções</button>' +
      '</div>' +
      '<div class="jbc-tab-panel is-active" data-panel="1">' +
        '<ul class="jbc-spec-list">' +
          '<li><span class="jbc-spec-dot">•</span><span><strong>Modelo:</strong> Alta Pressão</span></li>' +
          '<li><span class="jbc-spec-dot">•</span><span><strong>Cor:</strong> Preta</span></li>' +
          '<li><span class="jbc-spec-dot">•</span><span><strong>Medidas:</strong> Larg 70 x Comp 70 x Altura 80 cm</span></li>' +
          '<li><span class="jbc-spec-dot">•</span><span><strong>Benefícios:</strong> Chamas Super Fortes. Ideal para Cozinha em Grande Escala.</span></li>' +
        '</ul>' +
      '</div>' +
      '<div class="jbc-tab-panel" data-panel="2">' +
        '<ul class="jbc-spec-list">' +
          '<li><span class="jbc-spec-dot">✓</span><span>Mangueira e Registro</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Coletor de Gordura</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Pés de Borracha</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Grelhas Removíveis</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Paneleiro</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Chapa de Lanche</span></li>' +
        '</ul>' +
      '</div>' +
      '<div class="jbc-tab-panel" data-panel="3">' +
        '<ul class="jbc-spec-list">' +
          '<li><span class="jbc-spec-dot">✓</span><span>Enviamos testado e regulado.</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Fácil montagem e regulagem.</span></li>' +
          '<li><span class="jbc-spec-dot">✓</span><span>Material de Aço Carbono e Pintura Eletroestática garantem boa durabilidade.</span></li>' +
          '<li><span class="jbc-spec-warn">⚠</span><span>Não usar no gás de rua ou sem cilindro de baixa pressão.</span></li>' +
          '<li><span class="jbc-spec-warn">⚠</span><span>Não trocar mangueira de alta pressão (preta) por mangueira de baixa pressão (amarela).</span></li>' +
          '<li><span class="jbc-spec-warn">⚠</span><span>Comprar uma única unidade por pedido.</span></li>' +
        '</ul>' +
      '</div>';

    var botoes = box.querySelectorAll('.jbc-tab-btn');
    var paineis = box.querySelectorAll('.jbc-tab-panel');
    for (var i = 0; i < botoes.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var alvo = btn.getAttribute('data-tab');
          for (var j = 0; j < botoes.length; j++) {
            botoes[j].classList.toggle('is-active', botoes[j].getAttribute('data-tab') === alvo);
          }
          for (var k = 0; k < paineis.length; k++) {
            paineis[k].classList.toggle('is-active', paineis[k].getAttribute('data-panel') === alvo);
          }
        });
      })(botoes[i]);
    }

    desc.insertBefore(box, desc.firstChild);
  }

  function aplicarTudo() {
    aplicarCarrosselCategorias();
    aplicarPrecoPix();
    aplicarPrecoPixDetalhe();
    aplicarEstrelasAvaliacao();
    aplicarEstrelasVitrine();
    aplicarIconesDescricao();
    reorganizarPaginaProduto();
    aplicarMenuAbasFogao();
  }

  aplicarTudo();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarTudo);
  }

  setTimeout(aplicarTudo, 300);
  setTimeout(aplicarTudo, 1000);

  if (typeof MutationObserver !== 'undefined') {
    var observer = new MutationObserver(function () {
      aplicarTudo();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
