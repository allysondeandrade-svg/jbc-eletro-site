(function () {
  var DESCONTO_PIX = 0.05;

  // 1. Carrega a fonte Montserrat
  if (!document.getElementById('jbc-font-montserrat')) {
    var fontLink = document.createElement('link');
    fontLink.id = 'jbc-font-montserrat';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap';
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
      '/* Página do produto */',
      '.has-pix-detail-custom #price_display,',
      '.has-pix-detail-custom #compare_price_display,',
      '.js-product-payments-container .js-max-installments-container,',
      '.js-product-payments-container [class*="js-product-discount"] {',
      '  display: none !important;',
      '}',
      '.pix-detail-block {',
      '  margin: 4px 0 12px 0;',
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
      '/* Estrelas de avaliação clicáveis na página do produto */',
      '.jbc-rating-badge {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '  margin: 0 0 10px 0;',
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
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function formatarBRL(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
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
      .replace(/R\$\s*/g, 'R$ ')
      .replace(/\s+/g, ' ')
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

      var parcelasEl = card.querySelector('.item-installments');
      var textoParcelas = parcelasEl ? limparParcelas(parcelasEl.textContent) : '';

      var linha2 = textoParcelas
        ? formatarBRL(valorOriginal) + ' em ' + textoParcelas
        : formatarBRL(valorOriginal) + ' no cartão';

      var bloco = document.createElement('div');
      bloco.className = 'pix-custom-block';
      bloco.innerHTML =
        '<div class="pix-custom-line1">' +
          '<span class="pix-custom-value">' + formatarBRL(valorPix) + '</span>' +
          '<span class="pix-custom-suffix">no Pix ou</span>' +
        '</div>' +
        '<div class="pix-custom-line2">' + linha2 + '</div>';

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

    var blocoExistente = container.querySelector('.pix-detail-block');
    if (blocoExistente && blocoExistente.getAttribute('data-last-price') === String(valorOriginal)) {
      return;
    }

    var valorPix = valorOriginal * (1 - DESCONTO_PIX);

    var parcelasEl = document.querySelector('.js-max-installments');
    var textoParcelas = parcelasEl ? limparParcelas(parcelasEl.textContent) : '';

    var linha2 = textoParcelas
      ? formatarBRL(valorOriginal) + ' em ' + textoParcelas
      : formatarBRL(valorOriginal) + ' no cartão';

    if (!blocoExistente) {
      blocoExistente = document.createElement('div');
      blocoExistente.className = 'pix-detail-block';
      container.appendChild(blocoExistente);
      container.classList.add('has-pix-detail-custom');
    }

    blocoExistente.setAttribute('data-last-price', String(valorOriginal));
    blocoExistente.innerHTML =
      '<div class="pix-custom-line1">' +
        '<span class="pix-custom-value">' + formatarBRL(valorPix) + '</span>' +
        '<span class="pix-custom-suffix">no Pix ou</span>' +
      '</div>' +
      '<div class="pix-custom-line2">' + linha2 + '</div>';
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

  function aplicarTudo() {
    aplicarPrecoPix();
    aplicarPrecoPixDetalhe();
    aplicarEstrelasAvaliacao();
    aplicarEstrelasVitrine();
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
