(function () {
  'use strict';
  var user = window._userdata || {}, uid = Number(user.user_id);
  if (![1, 35].includes(uid) || !Number(user.session_logged_in) || location.pathname.startsWith('/admin')) return;
  var base = 'https://ngzuequimbanda-glitch.github.io/shinobi-chronicles-forum/';
  var key = 'sc-modern-skin-v1:' + uid, enabled = false;
  try { enabled = localStorage.getItem(key) === '1'; } catch (_) {}
  var template = "\n<a class=\"skip\" href=\"#modern-conteudo\">Pular para o conteúdo</a>\n\n<header class=\"site-header\"><a class=\"brand\" href=\"#modern-inicio\"><span class=\"brand-mark\" aria-hidden=\"true\">忍</span><span>SHINOBI <b>CHRONICLES</b><small>UM MUNDO. A SUA HISTÓRIA.</small></span></a><nav aria-label=\"Navegação principal\"><a class=\"active\" href=\"#modern-inicio\">Comunidade</a><a href=\"#modern-locais\">Mundo shinobi</a><a href=\"https://nsc-rpg.forumeiros.com/f3-regras\">Regras</a><a href=\"https://nsc-rpg.forumeiros.com/f16-fichas\">Personagens</a></nav><button class=\"search-trigger\" type=\"button\" data-search aria-label=\"Pesquisar no fórum\"><svg aria-hidden=\"true\"><use href=\"#modern-search\"/></svg><span>Pesquisar</span><kbd>/</kbd></button><a class=\"account\" href=\"https://nsc-rpg.forumeiros.com/profile?mode=editprofile\" aria-label=\"Abrir meu perfil\">忍</a></header>\n<div class=\"page-shell\"><aside class=\"sidebar\"><div class=\"sidebar-widgets\"><section class=\"journey panel\"><div class=\"card-label\"><svg><use href=\"#modern-user\"/></svg> SUA JORNADA</div><div class=\"character-seal\">忍</div><h3>Seu personagem</h3><p>Uma identidade. Infinitos caminhos.</p><a class=\"button outline\" href=\"https://nsc-rpg.forumeiros.com/f16-fichas\">Ver minha ficha<svg><use href=\"#modern-arrow\"/></svg></a><div class=\"mini-note\"><span class=\"status-dot\"></span> Alterações oficiais passam pela equipe.</div></section><section class=\"quick-links panel\"><div class=\"card-label\">CONSULTA RÁPIDA</div><a href=\"https://nsc-rpg.forumeiros.com/t198-regra-combate-efeitos-e-custos\">Combate, custos e efeitos<svg><use href=\"#modern-arrow\"/></svg></a><a href=\"https://nsc-rpg.forumeiros.com/t7-regra-status\">Status e recuperação<svg><use href=\"#modern-arrow\"/></svg></a><a href=\"https://nsc-rpg.forumeiros.com/t12-regra-classes-e-pericias\">Classes e perícias<svg><use href=\"#modern-arrow\"/></svg></a><a href=\"https://nsc-rpg.forumeiros.com/t14-regra-ciclos-de-vida\">Ciclos de vida<svg><use href=\"#modern-arrow\"/></svg></a></section><a class=\"discord-card panel\" href=\"https://discord.gg/aJ53Hwc9z\"><svg><use href=\"#modern-message\"/></svg><strong>A história continua<br>no Discord.</strong><span>Entre na comunidade ↗</span></a><p class=\"preview-note\">Esta página demonstra o visual. Fichas, mensagens e contadores reais continuam no fórum durante a migração.</p></div><div class=\"sidebar-note\"><span>FEITO DE HISTÓRIAS</span><p>O mundo muda a cada escolha.<br>Qual será a sua?</p><div class=\"signature\">忍道</div></div></aside>\n<main id=\"modern-conteudo\"><div class=\"page-title\"><div><span class=\"eyebrow\">ARQUIVO SHINOBI / COMUNIDADE</span><h1>Um novo capítulo.</h1><p>Seu lugar no mundo shinobi, sempre por perto.</p></div><a class=\"button primary\" href=\"https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site/\"><svg><use href=\"#modern-plus\"/></svg>Criar personagem</a></div>\n<div class=\"community-toolbar\"><div class=\"toolbar-navigation\"><div class=\"toolbar-label\">SEU ESPAÇO</div><nav aria-label=\"Seu espaço\"><a class=\"selected\" href=\"#modern-inicio\"><svg><use href=\"#modern-home\"/></svg>Página inicial<span class=\"tiny-dot\"></span></a><a href=\"https://nsc-rpg.forumeiros.com/f16-fichas\"><svg><use href=\"#modern-user\"/></svg>Minha ficha</a><a href=\"https://nsc-rpg.forumeiros.com/f17-atualizacoes-de-ficha\"><svg><use href=\"#modern-edit\"/></svg>Atualizações</a><a href=\"https://nsc-rpg.forumeiros.com/search?search_id=watchsearch\"><svg><use href=\"#modern-bookmark\"/></svg>Tópicos acompanhados</a><a href=\"https://nsc-rpg.forumeiros.com/privmsg?folder=inbox\"><svg><use href=\"#modern-mail\"/></svg>Mensagens</a></nav></div></div>\n<section id=\"modern-inicio\" role=\"tabpanel\" aria-label=\"Página inicial\"><section class=\"community-stage\" aria-label=\"Central da comunidade\"><img class=\"stage-character\" src=\"https://ngzuequimbanda-glitch.github.io/shinobi-chronicles-forum/skin/images/personagem-regras.png\" alt=\"\" width=\"839\" height=\"1200\"><article class=\"stage-card stage-rules\"><span class=\"eyebrow\">GUIA DO JOGADOR</span><h2>Regras e Sistemas</h2><p>Conheça o mundo, construa seu personagem e consulte os sistemas que acompanham sua jornada shinobi.</p><div class=\"stage-links\"><a href=\"https://nsc-rpg.forumeiros.com/f3-regras\">Regras gerais</a><a href=\"https://nsc-rpg.forumeiros.com/t14-regra-ciclos-de-vida\">Ciclos de vida</a><a href=\"https://nsc-rpg.forumeiros.com/t198-regra-combate-efeitos-e-custos\">Combate</a><a href=\"https://nsc-rpg.forumeiros.com/f10-vertentes\">Vertentes</a></div><a class=\"stage-bottom\" href=\"https://nsc-rpg.forumeiros.com/f3-regras\">Explorar as regras <span>→</span></a></article><article class=\"stage-card stage-events\"><span class=\"eyebrow\">O MUNDO EM MOVIMENTO</span><h2>Eventos e Novidades</h2><p>Acompanhe os acontecimentos do RPG, os anúncios da equipe e os próximos capítulos da comunidade.</p><div class=\"stage-links\"><a href=\"https://nsc-rpg.forumeiros.com/f6-eventos\">Avisos do fórum</a><a href=\"https://discord.gg/aJ53Hwc9z\">Comunidade</a></div><a class=\"stage-bottom\" href=\"https://nsc-rpg.forumeiros.com/\">Ver os acontecimentos <span>→</span></a></article><article class=\"stage-card stage-characters\"><span class=\"eyebrow\">SEU PERSONAGEM EM MOVIMENTO</span><h2>Organizações</h2><p>Fichas, evolução e criações: tudo para acompanhar a jornada do seu personagem.</p><div class=\"stage-links\"><a href=\"https://nsc-rpg.forumeiros.com/f16-fichas\">Fichas de personagem</a><a href=\"https://nsc-rpg.forumeiros.com/f17-atualizacoes-de-ficha\">Pedidos de atualização</a><a href=\"https://nsc-rpg.forumeiros.com/f19-criacoes\">Criações e pedidos</a></div></article></section><div class=\"home-grid\"><div class=\"main-column\">\n\n<section id=\"modern-locais\" class=\"forum-section world-original\"><div class=\"section-heading\"><h2><span class=\"section-number\">02</span> Mundo shinobi</h2><span>ESCOLHA SEU DESTINO</span></div><div class=\"world-village-tabs\" role=\"tablist\" aria-label=\"Vilas do RPG\"><button type=\"button\" role=\"tab\" id=\"modern-vila-tab-0\" aria-controls=\"modern-vila-painel-0\" aria-selected=\"true\" tabindex=\"0\" style=\"--vcolor:#91a9dc\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 19c0-8 4-13 15-15 0 11-5 16-12 16H5Z\"/><path d=\"m4 21 11-11m-7 7v-5m4 1h5\"/></svg><span><small>VILA OCULTA DA FOLHA</small><strong>KONOHAGAKURE</strong></span></button><button type=\"button\" role=\"tab\" id=\"modern-vila-tab-1\" aria-controls=\"modern-vila-painel-1\" aria-selected=\"false\" tabindex=\"-1\" style=\"--vcolor:#91a9dc\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 7c3-4 6 4 9 0s6 4 9 0M3 12c3-4 6 4 9 0s6 4 9 0M3 17c3-4 6 4 9 0s6 4 9 0\"/></svg><span><small>VILA OCULTA DA NÉVOA</small><strong>KIRIGAKURE</strong></span></button><button type=\"button\" role=\"tab\" id=\"modern-vila-tab-2\" aria-controls=\"modern-vila-painel-2\" aria-selected=\"false\" tabindex=\"-1\" style=\"--vcolor:#91a9dc\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3h12M6 21h12M7 3v4c0 2 3 3 5 5-2 2-5 3-5 5v4m10-18v4c0 2-3 3-5 5 2 2 5 3 5 5v4M9 6h6M9 18h6\"/></svg><span><small>VILA OCULTA DA AREIA</small><strong>SUNAGAKURE</strong></span></button></div><article class=\"world-village-panel\" id=\"modern-vila-painel-0\" role=\"tabpanel\" aria-labelledby=\"modern-vila-tab-0\"  style=\"--vcolor:#91a9dc\"><div class=\"world-village-copy\"><span class=\"eyebrow\">— VILA OCULTA DA FOLHA</span><h3><a href=\"https://nsc-rpg.forumeiros.com/f20-konohagakure\">Konohagakure</a></h3><small class=\"world-roleplay\">ÁREA DE ROLEPLAY</small><p>Entre florestas férteis e uma economia próspera, Konoha reúne clãs tradicionais e uma poderosa força shinobi. Sob o Yondaime Hokage, a Folha mantém laços estreitos com o senhor feudal do Fogo e prepara seus melhores ninjas para o Exército Imperial, enquanto os quatro clãs fundadores dividem a influência sobre o futuro da vila.</p><a class=\"world-enter\" href=\"https://nsc-rpg.forumeiros.com/f20-konohagakure\"><svg aria-hidden=\"true\"><use href=\"#modern-book\"/></svg><span><b>Entrar em Konohagakure</b><small>RPs, missões e aventuras da vila</small></span><span class=\"world-arrow\">→</span></a></div><div class=\"world-village-image world-konoha\" role=\"img\" aria-label=\"Vista de Konohagakure\" style=\"background-image:url('https://i.servimg.com/u/f95/20/61/38/20/refere13.jpg')\"></div></article><article class=\"world-village-panel\" id=\"modern-vila-painel-1\" role=\"tabpanel\" aria-labelledby=\"modern-vila-tab-1\" hidden style=\"--vcolor:#91a9dc\"><div class=\"world-village-copy\"><span class=\"eyebrow\">— VILA OCULTA DA NÉVOA</span><h3><a href=\"https://nsc-rpg.forumeiros.com/f21-kirigakure\">Kirigakure</a></h3><small class=\"world-roleplay\">ÁREA DE ROLEPLAY</small><p>Cercada por mares perigosos e névoa persistente, Kiri enfrenta as marcas da pobreza, da repressão e de anos de decadência. Após tomar o poder, Chinoike Kuroe iniciou a reconstrução da vila e revogou antigas restrições. Entre esperança e medo, a Névoa busca recuperar sua força e o prestígio de seus temidos assassinos.</p><a class=\"world-enter\" href=\"https://nsc-rpg.forumeiros.com/f21-kirigakure\"><svg aria-hidden=\"true\"><use href=\"#modern-book\"/></svg><span><b>Entrar em Kirigakure</b><small>RPs, missões e aventuras da vila</small></span><span class=\"world-arrow\">→</span></a></div><div class=\"world-village-image \" role=\"img\" aria-label=\"Vista de Kirigakure\" style=\"background-image:url('https://2img.net/i.imgur.com/hOfQ4do.jpeg')\"></div></article><article class=\"world-village-panel\" id=\"modern-vila-painel-2\" role=\"tabpanel\" aria-labelledby=\"modern-vila-tab-2\" hidden style=\"--vcolor:#91a9dc\"><div class=\"world-village-copy\"><span class=\"eyebrow\">— VILA OCULTA DA AREIA</span><h3><a href=\"https://nsc-rpg.forumeiros.com/f22-sunagakure\">Sunagakure</a></h3><small class=\"world-roleplay\">ÁREA DE ROLEPLAY</small><p>Sob as dunas do País do Vento, Suna esconde minas de ouro que sustentam sua riqueza e suas desigualdades. Quatro famílias nobres controlam as terras e os minérios, enquanto o clã Kōgane mantém o título hereditário de Kazekage. Entre caravanas, disputas políticas e a luta diária pela sobrevivência, o deserto cobra seu preço.</p><a class=\"world-enter\" href=\"https://nsc-rpg.forumeiros.com/f22-sunagakure\"><svg aria-hidden=\"true\"><use href=\"#modern-book\"/></svg><span><b>Entrar em Sunagakure</b><small>RPs, missões e aventuras da vila</small></span><span class=\"world-arrow\">→</span></a></div><div class=\"world-village-image \" role=\"img\" aria-label=\"Vista de Sunagakure\" style=\"background-image:url('https://2img.net/i.imgur.com/wJ3RfkF.jpeg')\"></div></article></section>\n</div>\n</div></section>\n<footer class=\"site-footer\"><a class=\"brand small\" href=\"#modern-inicio\">SHINOBI <b>CHRONICLES</b></a><span>Feito para quem escreve a própria história.</span><a href=\"https://github.com/ngzuequimbanda-glitch/shinobi-chronicles-forum\">Arquivos do projeto ↗</a></footer></main></div>\n<dialog id=\"modern-searchDialog\"><form action=\"https://nsc-rpg.forumeiros.com/search\" method=\"get\"><div class=\"search-head\"><span class=\"eyebrow\">ENCONTRE SEU CAMINHO</span><button type=\"button\" id=\"modern-closeSearch\" aria-label=\"Fechar pesquisa\">×</button></div><h2>O que você procura?</h2><label class=\"search-field\"><svg><use href=\"#modern-search\"/></svg><input name=\"search_keywords\" type=\"search\" placeholder=\"Regras, técnicas, personagens…\" aria-label=\"Pesquisar no fórum\" required></label><input type=\"hidden\" name=\"show_results\" value=\"topics\"><input type=\"hidden\" name=\"search_terms\" value=\"all\"><div class=\"search-bottom\"><span>A pesquisa abre os resultados no fórum.</span><button class=\"button primary\" type=\"submit\">Pesquisar ↗</button></div></form></dialog>\n<svg class=\"icon-library\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><symbol id=\"modern-search\" viewBox=\"0 0 24 24\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 5 5\"/></symbol><symbol id=\"modern-home\" viewBox=\"0 0 24 24\"><path d=\"m3 10 9-7 9 7v10H3Zm6 10v-7h6v7\"/></symbol><symbol id=\"modern-user\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-3a8 8 0 0 1 16 0v3\"/></symbol><symbol id=\"modern-edit\" viewBox=\"0 0 24 24\"><path d=\"M13 4H4v16h16v-9M9 15l1-5 8-8 4 4-8 8Z\"/></symbol><symbol id=\"modern-bookmark\" viewBox=\"0 0 24 24\"><path d=\"M6 3h12v19l-6-4-6 4Z\"/></symbol><symbol id=\"modern-mail\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 6 9 7 9-7\"/></symbol><symbol id=\"modern-book\" viewBox=\"0 0 24 24\"><path d=\"M12 5C9 3 5 3 2 4v16c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v16\"/></symbol><symbol id=\"modern-spark\" viewBox=\"0 0 24 24\"><path d=\"m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z\"/></symbol><symbol id=\"modern-grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/></symbol><symbol id=\"modern-message\" viewBox=\"0 0 24 24\"><path d=\"M21 12a9 9 0 0 1-12 8l-6 1 1-6A9 9 0 1 1 21 12Z\"/><path d=\"M7 11h10M7 15h6\"/></symbol><symbol id=\"modern-arrow\" viewBox=\"0 0 24 24\"><path d=\"M4 12h15m-5-5 5 5-5 5\"/></symbol><symbol id=\"modern-plus\" viewBox=\"0 0 24 24\"><path d=\"M12 4v16M4 12h16\"/></symbol></svg>\n", host, observer;
  var home = location.pathname === '/' || location.pathname === '/forum';
  function element(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function restore() {
    try { localStorage.setItem(key, '0'); } catch (_) {}
    location.reload();
  }
  // Keep the original sheets in the DOM, disabled and recoverable on reload.
  // Never disable styles authored inside a player's post or an editor.
  function retireLegacy(style) {
    if (!style || style.tagName !== 'STYLE' || style.closest('.entry-content,.signature,.sceditor-container')) return;
    if (/^sc-modern/.test(style.id)) return;
    if (/^(sc-post-editor-size|sc-collectible-frames-css|sc-post-avatar-frame|sc-player-status-style|sc-state-icons-style)$/.test(style.id)) return;
    var text = style.textContent;
    if (/sc-root|sc-global-header|sc-community|data-sc-theme|data-sc-mode|sc-topic-cards|sc-clan-villages|sc-post-identity|sc-post-chakra/.test(text) || /^(sc-dark|sc-skin-finishing|sc-profile-palette|sc-table-palette)/.test(style.id)) {
      style.dataset.scModernArchived = 'true';
      style.media = 'not all';
      if (style.sheet) style.sheet.disabled = true;
    }
  }
  function isolateLegacy() {
    document.querySelectorAll('style').forEach(retireLegacy);
    document.querySelectorAll('link[rel=stylesheet]').forEach(function (link) {
      if (/\/\d+-ltr\.css(?:\?|$)/.test(link.getAttribute('href') || '')) {
        link.dataset.scModernArchived = 'true';
        link.disabled = true;
        if (link.sheet) link.sheet.disabled = true;
      }
    });
    if (!observer) {
      observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          record.addedNodes.forEach(function (node) {
            if (node.nodeType !== 1) return;
            retireLegacy(node);
            node.querySelectorAll('style').forEach(retireLegacy);
          });
          if (record.target.tagName === 'STYLE') retireLegacy(record.target);
        });
        decoratePosts();
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  }
  function decoratePosts() {
    document.querySelectorAll('#sc-modern-app .poster-more').forEach(function (more) {
      more.tabIndex = 0;
      more.setAttribute('aria-label', 'Mostrar outros participantes');
    });
    document.querySelectorAll('#sc-modern-app .post').forEach(function (post) {
      if (post.dataset.modernReading) return;
      var author = post.querySelector('.postbody .user');
      var entry = post.querySelector('.post-entry');
      var head = post.querySelector('.posthead');
      if (!author || !entry || !head) return;
      post.dataset.modernReading = '1';
      var ident = author.querySelector('.user-ident');
      var avatar = author.querySelector('.user-basic-info');
      var name = author.querySelector('.username');
      if (ident && avatar && name) ident.insertBefore(avatar, name);
      var rank = head.querySelector('.sc-post-rank');
      var village = head.querySelector('.sc-post-village');
      if (ident && rank) ident.appendChild(rank);
      if (ident && village) ident.appendChild(village);
      head.classList.add('modern-message-header');
      entry.prepend(head);
      var content = entry.querySelector('.entry-content');
      if (content) {
        content.querySelectorAll('div[style]').forEach(function (div) {
          if (/width\s*:\s*550px/i.test(div.getAttribute('style'))) div.classList.add('modern-legacy-reading');
        });
        // Ignore only the blank spacer breaks before the first written content.
        var walk = document.createTreeWalker(content, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
        var current, spacers = [];
        while ((current = walk.nextNode())) {
          if (current.nodeType === 3 && current.textContent.trim()) break;
          if (current.nodeType === 1 && /^(IMG|VIDEO|IFRAME|HR)$/.test(current.tagName)) break;
          if (current.nodeType === 1 && current.tagName === 'BR') spacers.push(current);
        }
        spacers.forEach(function (br) { br.remove(); });
      }
      var footer = element('footer', 'modern-post-signature');
      footer.appendChild(element('span', '', 'SHINOBI CHRONICLES'));
      footer.appendChild(element('span', '', 'Escreva o seu caminho.'));
      entry.appendChild(footer);
    });
    document.querySelectorAll('#sc-modern-app .posting a').forEach(function (a) {
      if (a.dataset.modernAction) return;
      var img = a.querySelector('img');
      if (!img) return;
      a.dataset.modernAction = '1';
      var label = /mode=newtopic/.test(a.href) ? 'Novo tópico' : /mode=reply/.test(a.href) ? 'Responder' : (img.alt || img.title);
      if (label) a.appendChild(element('span', 'modern-action-text', label));
    });
    document.querySelectorAll('#sc-modern-app .sc-post-actions a').forEach(function (a) {
      if (a.dataset.modernAction) return;
      a.dataset.modernAction = '1';
      var img = a.querySelector('img'), label = img && (img.alt || img.title);
      if (label) a.appendChild(element('span', 'modern-action-text', label));
    });
  }
  function apply() {
    if (host) return;
    var native = document.getElementById('main-content');
    var admin = Array.from(document.querySelectorAll('a[href]')).find(function (a) { return a.textContent.trim() === 'Painel administrativo'; });
    var footer = document.querySelector('#pun-about > .main-content > .linklist') || document.querySelector('#pun-foot ul');
    var parsed = new DOMParser().parseFromString(template, 'text/html');
    host = element('div'); host.id = 'sc-modern-app';
    while (parsed.body.firstChild) host.appendChild(parsed.body.firstChild);
    var main = host.querySelector('#modern-conteudo');
    if (!home) {
      var heading = host.querySelector('.page-title h1');
      heading.textContent = document.title || 'Shinobi Chronicles';
      var subtitle = host.querySelector('.page-title p'); if (subtitle) subtitle.remove();
      var welcome = host.querySelector('#modern-inicio'); if (welcome) welcome.remove();
      if (native) main.insertBefore(native, host.querySelector('.site-footer'));
    }
    var newFooter = host.querySelector('.site-footer');
    if (footer) {
      var legal = element('div', 'modern-legal');
      Array.from(footer.querySelectorAll('a')).forEach(function (a) { legal.appendChild(a.cloneNode(true)); });
      newFooter.after(legal);
    }
    if (admin) newFooter.appendChild(admin.cloneNode(true));
    document.body.prepend(host);
    host.querySelectorAll('a[href="#modern-inicio"]').forEach(function (a) { a.href = '/'; });
    host.querySelectorAll('a[href="#modern-locais"]').forEach(function (a) { a.href = '/#modern-locais'; });
    var h = host.querySelector('.journey h3'); if (h) h.textContent = user.username;
    var account = host.querySelector('.account');
    if (account) { account.textContent = String(user.username || '').slice(0, 1); account.title = user.username; }
    var seal = host.querySelector('.character-seal');
    if (seal && user.avatar_link) {
      var avatar = element('img'); avatar.src = user.avatar_link; avatar.alt = user.username;
      seal.replaceChildren(avatar);
    }
    var back = element('button', 'modern-return', 'Restaurar visual anterior');
    back.type = 'button'; back.onclick = restore;
    host.querySelector('.site-header').appendChild(back);
    var search = host.querySelector('#modern-searchDialog');
    host.querySelectorAll('[data-search]').forEach(function (button) { button.onclick = function () { search.showModal(); }; });
    host.querySelector('#modern-closeSearch').onclick = function () { search.close(); };
    search.addEventListener('click', function (event) { if (event.target === search) search.close(); });
    var tabs = Array.from(host.querySelectorAll('.world-village-tabs [role=tab]'));
    function select(index) {
      tabs.forEach(function (tab, i) {
        tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1;
        host.querySelector('#' + tab.getAttribute('aria-controls')).hidden = i !== index;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.onclick = function () { select(i); };
      tab.onkeydown = function (event) {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        var next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (i + (event.key === 'ArrowRight' ? 1 : 2)) % 3;
        select(next); tabs[next].focus();
      };
    });
    var font = element('link'); font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Permanent+Marker&display=swap'; document.head.appendChild(font);
    var css = element('link'); css.id = 'sc-modern-styles'; css.rel = 'stylesheet';
    css.href = base + 'skin/modern-live.css?v=9';
    css.onload = function () {
      isolateLegacy();
      document.documentElement.classList.add('sc-modern');
      document.documentElement.classList.toggle('sc-modern-home', home);
      document.documentElement.classList.remove('sc-modern-pending');
      decoratePosts();
      var palettes = element('link'); palettes.rel = 'stylesheet'; palettes.href = base + 'skin/themes.css?v=1'; document.head.appendChild(palettes);
      var themes = element('script'); themes.src = base + 'skin/themes.js?v=1'; document.head.appendChild(themes);
    };
    document.head.appendChild(css);
  }
  function boot() {
    if (document.getElementById('sc-modern-toggle')) return;
    var picker = document.getElementById('sc-skin-picker');
    if (!picker) {
      picker = element('section'); picker.id = 'sc-skin-picker'; picker.hidden = true;
      picker.setAttribute('aria-label', 'Escolher aparência');
      picker.appendChild(element('strong', '', 'APARÊNCIA DO FÓRUM'));
      document.body.appendChild(picker);
    }
    var button = element('button', '', enabled ? 'Restaurar visual anterior' : 'Skin moderna · teste pessoal');
    button.id = 'sc-modern-toggle'; button.type = 'button';
    button.setAttribute('aria-pressed', String(enabled));
    button.onclick = function () {
      if (enabled) { restore(); return; }
      try { localStorage.setItem(key, '1'); } catch (_) {}
      enabled = true; button.textContent = 'Restaurar visual anterior'; button.setAttribute('aria-pressed', 'true');
      apply(); picker.hidden = true;
    };
    picker.insertBefore(button, picker.children[1] || null);
    if (enabled) apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
