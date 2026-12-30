(function () {
  'use strict';

  const DATA = window.APP_DATA;
  const STORAGE_KEY = 'nuestro_club_pareja_v1';

  const DEFAULT_STATE = {
    partners: {
      A: { name: 'Tú', avatar: '💛', balance: 0 },
      B: { name: 'Pareja', avatar: '💗', balance: 0 }
    },
    vouchers: [],
    transactions: []
  };

  let state = loadState();
  let currentView = 'store';
  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode = 'default';

  // Mystery box session state
  let mysteryState = {
    partner: 'A',
    spinning: false,
    paid: false,
    rerollUsed: false,
    currentItem: null
  };

  // Log modal context
  let logCtx = {
    mode: 'earn', // 'earn' | 'penalty' | 'custom'
    partner: 'A', // 'A' | 'B' | 'both'
    fixedBoth: false
  };

  // ================= PERSISTENCE =================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        partners: {
          A: {
            name: String(parsed?.partners?.A?.name || 'Tú'),
            avatar: String(parsed?.partners?.A?.avatar || '💛'),
            balance: Number.isFinite(parsed?.partners?.A?.balance) ? parsed.partners.A.balance : 0
          },
          B: {
            name: String(parsed?.partners?.B?.name || 'Pareja'),
            avatar: String(parsed?.partners?.B?.avatar || '💗'),
            balance: Number.isFinite(parsed?.partners?.B?.balance) ? parsed.partners.B.balance : 0
          }
        },
        vouchers: Array.isArray(parsed?.vouchers) ? parsed.vouchers : [],
        transactions: Array.isArray(parsed?.transactions) ? parsed.transactions : []
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ================= HELPERS =================
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtPoints(n) {
    return `֏${n}`;
  }

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleDateString('es-CO', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return '';
    }
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function showToast(msg, type = 'default') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(14px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  function getMysteryPool() {
    return DATA.CATALOG_ITEMS.filter(
      (i) => i.category !== 'pases' && typeof i.price === 'number' && i.price >= 15 && i.price <= 30
    );
  }

  function addTx({ partner, type, amount, title, note = '' }) {
    state.partners[partner].balance += amount;
    state.transactions.unshift({
      id: uid('tx'),
      date: new Date().toISOString(),
      partner,
      type, // 'earn' | 'redeem' | 'penalty' | 'refund'
      amount,
      title,
      note
    });
  }

  // ================= MODALS =================
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    const anyOpen = [...document.querySelectorAll('.modal-backdrop')].some((m) => !m.hidden);
    if (!anyOpen) document.body.style.overflow = '';
  }

  // ================= NAVIGATION =================
  function switchView(view) {
    currentView = view;
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
    document.querySelectorAll('.nav-tab, .mobile-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (view === 'history') renderHistory();
  }

  // ================= RENDER: WALLETS & BADGES =================
  function renderWallets() {
    const { A, B } = state.partners;
    document.getElementById('headerAvatarA').textContent = A.avatar;
    document.getElementById('headerNameA').textContent = A.name;
    document.getElementById('headerBalanceA').textContent = fmtPoints(A.balance);

    document.getElementById('headerAvatarB').textContent = B.avatar;
    document.getElementById('headerNameB').textContent = B.name;
    document.getElementById('headerBalanceB').textContent = fmtPoints(B.balance);

    document.getElementById('histAvatarA').textContent = A.avatar;
    document.getElementById('histNameA').textContent = A.name;
    document.getElementById('histBalanceA').textContent = fmtPoints(A.balance);

    document.getElementById('histAvatarB').textContent = B.avatar;
    document.getElementById('histNameB').textContent = B.name;
    document.getElementById('histBalanceB').textContent = fmtPoints(B.balance);

    document.getElementById('histBalanceTotal').textContent = fmtPoints(A.balance + B.balance);

    // Update history filter dropdown labels
    const fp = document.getElementById('historyFilterPartner');
    fp.options[1].textContent = `${A.avatar} ${A.name}`;
    fp.options[2].textContent = `${B.avatar} ${B.name}`;

    // Pending vouchers badge
    const pendingCount = state.vouchers.filter((v) => v.status === 'pending').length;
    const badgeDesktop = document.getElementById('pendingBadge');
    const badgeMobile = document.getElementById('mobilePendingBadge');
    badgeDesktop.textContent = pendingCount;
    badgeMobile.textContent = pendingCount;
    badgeDesktop.hidden = pendingCount === 0;
    badgeMobile.hidden = pendingCount === 0;
  }

  // ================= RENDER: CATALOG =================
  function getFilteredItems() {
    let items = [...DATA.CATALOG_ITEMS];
    if (activeCategory !== 'all') {
      items = items.filter((i) => i.category === activeCategory);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter((i) => {
        const hay = [
          i.title,
          i.shortDesc,
          i.fullDesc,
          i.categoryLabel,
          ...(i.conditions || []),
          ...(i.tags || [])
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    }

    if (sortMode === 'price-asc') {
      items.sort((a, b) => (a.price ?? 999) - (b.price ?? 999));
    } else if (sortMode === 'price-desc') {
      items.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    } else if (sortMode === 'lead-asc') {
      items.sort((a, b) => (a.leadTimeDays ?? 99) - (b.leadTimeDays ?? 99));
    } else if (sortMode === 'alpha') {
      items.sort((a, b) => a.title.localeCompare(b.title, 'es'));
    }

    return items;
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('emptyCatalog');
    const items = getFilteredItems();

    // Update counts
    const all = DATA.CATALOG_ITEMS;
    const expCount = all.filter((i) => i.category === 'experiencias').length;
    const srvCount = all.filter((i) => i.category === 'servicios').length;
    const ellaCount = all.filter((i) => i.category === 'ella').length;
    const passCount = all.filter((i) => i.category === 'pases').length;
    document.getElementById('statTotal').textContent = all.length;
    document.getElementById('statHim').textContent = expCount + srvCount;
    document.getElementById('statHer').textContent = ellaCount;
    document.getElementById('statPass').textContent = passCount;
    document.getElementById('countAll').textContent = all.length;
    document.getElementById('countExp').textContent = expCount;
    document.getElementById('countSrv').textContent = srvCount;
    document.getElementById('countElla').textContent = ellaCount;
    document.getElementById('countPass').textContent = passCount;

    if (!items.length) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items
      .map((item) => {
        const catClass =
          item.category === 'experiencias'
            ? 'exp'
            : item.category === 'servicios'
              ? 'srv'
              : item.category === 'ella'
                ? 'ella'
                : 'pass';
        const priceText = item.priceLabel || fmtPoints(item.price);
        const isVar = item.price === null || Boolean(item.priceLabel);
        return `
          <button type="button" class="item-card cat-${item.category} ${item.featured ? 'featured' : ''}" data-item-id="${esc(item.id)}">
            <div class="card-top">
              <span class="card-emoji" aria-hidden="true">${esc(item.emoji)}</span>
              <span class="price-pill ${isVar ? 'variable' : ''}">${esc(priceText)}</span>
            </div>
            <div class="card-cat-row">
              <span class="cat-tag ${catClass}">${esc(item.categoryLabel)}</span>
              ${item.featured ? '<span class="mini-badge mini-badge-star">Destacado</span>' : ''}
              ${item.excludeFreePass ? '<span class="mini-badge">Sin Free Pass</span>' : ''}
            </div>
            <h3>${esc(item.title)}</h3>
            <p class="card-desc">${esc(item.shortDesc)}</p>
            <div class="card-footer">
              <span>⏱ ${esc(item.leadTime)}</span>
              <span class="card-cta">Ver detalle →</span>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.item-card').forEach((card) => {
      card.addEventListener('click', () => openItemModal(card.dataset.itemId));
    });
  }

  // ================= ITEM DETAIL & REDEEM MODAL =================
  function openItemModal(itemId) {
    const item = DATA.CATALOG_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const body = document.getElementById('itemModalBody');
    const emojiClass =
      item.category === 'servicios'
        ? 'srv'
        : item.category === 'ella'
          ? 'ella'
          : item.category === 'pases'
            ? 'pass'
            : '';
    const priceText = item.priceLabel || fmtPoints(item.price);

    const howHtml = item.howItWorks
      ? `
        <div class="detail-section">
          <h4>¿Cómo funciona?</h4>
          <ul class="detail-list">
            ${item.howItWorks.map((line) => `<li>${esc(line)}</li>`).join('')}
          </ul>
        </div>
      `
      : '';

    const condHtml = item.conditions?.length
      ? `
        <div class="detail-section">
          <h4>Condiciones</h4>
          <ul class="detail-list">
            ${item.conditions.map((line) => `<li>${esc(line)}</li>`).join('')}
          </ul>
        </div>
      `
      : '';

    const schedHtml = item.schedule
      ? `
        <div class="detail-section">
          <h4>Horario / Disponibilidad</h4>
          <span class="schedule-pill">🗓️ ${esc(item.schedule)}</span>
        </div>
      `
      : '';

    // Build interactive redemption section
    let redeemHtml = '';
    if (item.passType === 'mystery-box') {
      redeemHtml = `
        <div class="redeem-box">
          <h4>¿Te animas a probar suerte?</h4>
          <p class="muted" style="margin:0 0 12px;font-size:0.88rem;">
            Abre la Mystery Box interactiva por <strong>֏15</strong> para descubrir tu premio aleatorio entre ֏15 y ֏30 (con 1 cambio permitido).
          </p>
          <button type="button" class="btn btn-primary btn-block" id="detailLaunchMysteryBtn">
            🎲 Abrir Mystery Box ahora (֏15)
          </button>
        </div>
      `;
    } else {
      const selectableTarget =
        item.passType === 'free-pass'
          ? DATA.CATALOG_ITEMS.filter(
              (c) => c.category === 'servicios' && !c.excludeFreePass && typeof c.price === 'number'
            )
          : item.passType === 'reverse-card' || item.passType === 'team-pass'
            ? DATA.CATALOG_ITEMS.filter((c) => c.category !== 'pases' && typeof c.price === 'number')
            : null;

      const targetSelectHtml = selectableTarget
        ? `
          <div class="field" style="margin-bottom:10px;">
            <label for="redeemTargetSelect">
              ${
                item.passType === 'free-pass'
                  ? 'Elige el servicio (excluye cata de vinos y clases de baile)'
                  : item.passType === 'reverse-card'
                    ? 'Elige el servicio para volverlo plan juntos (+֏10)'
                    : 'Elige la experiencia para pagar en equipo'
              }
            </label>
            <select id="redeemTargetSelect">
              ${selectableTarget
                .map((t) => `<option value="${esc(t.id)}">${esc(t.emoji)} ${esc(t.title)} (${fmtPoints(t.price)})</option>`)
                .join('')}
            </select>
          </div>
        `
        : '';

      const needsCustomPrice = item.price === null && !item.passType;
      const customPriceHtml = needsCustomPrice
        ? `
          <div class="field" style="margin-bottom:10px;">
            <label for="redeemCustomPriceInput">Precio acordado en ֏ (pendiente por definir)</label>
            <input id="redeemCustomPriceInput" type="number" min="1" max="500" step="1" placeholder="Ej: 30" />
          </div>
        `
        : '';

      const canReverseToggle = item.category !== 'pases';
      const canTeamToggle = item.passType !== 'team-pass';

      redeemHtml = `
        <div class="redeem-box">
          <h4>Canjear este premio</h4>
          ${targetSelectHtml}
          ${customPriceHtml}

          <div class="field" id="redeemBuyerField" style="margin-bottom:10px; ${item.passType === 'team-pass' ? 'display:none;' : ''}">
            <label>¿Quién canjea?</label>
            <div class="segmented" id="redeemBuyerSeg">
              <button type="button" class="seg-btn active" data-partner="A">
                ${esc(state.partners.A.avatar)} ${esc(state.partners.A.name)} (${fmtPoints(state.partners.A.balance)})
              </button>
              <button type="button" class="seg-btn" data-partner="B">
                ${esc(state.partners.B.avatar)} ${esc(state.partners.B.name)} (${fmtPoints(state.partners.B.balance)})
              </button>
            </div>
          </div>

          ${
            canReverseToggle
              ? `
            <label class="toggle-row">
              <span>🔄 Usar <strong>Reverse Card</strong> (+֏10) para hacerlo juntos</span>
              <input type="checkbox" id="toggleReverseCard" />
            </label>`
              : ''
          }

          ${
            canTeamToggle
              ? `
            <label class="toggle-row">
              <span>🤝 Usar <strong>Team Pass</strong> (dividir puntos entre ambos)</span>
              <input type="checkbox" id="toggleTeamPass" />
            </label>`
              : ''
          }

          <div id="teamSplitBox" class="team-split-box" ${item.passType === 'team-pass' ? '' : 'hidden'}>
            <div class="team-split-labels">
              <span id="splitLabelA"></span>
              <span id="splitLabelB"></span>
            </div>
            <input type="range" id="teamSplitRange" min="0" max="30" step="1" value="15" />
          </div>

          <div class="field" style="margin-bottom:10px;">
            <label for="redeemNoteInput">
              ${item.passType === 'golden-ticket' ? 'Describe la experiencia que quieres solicitar *' : 'Fecha deseada o nota (opcional)'}
            </label>
            <input
              id="redeemNoteInput"
              type="text"
              maxlength="140"
              placeholder="${item.passType === 'golden-ticket' ? 'Ej: Tarde de kayak y café en Guatapé' : 'Ej: Para el próximo sábado en la noche'}"
            />
          </div>

          <div class="total-line">
            <span>Total a descontar</span>
            <span class="total-price" id="redeemTotalPrice">֏0</span>
          </div>
          <p class="warn-text" id="redeemWarnText" hidden></p>
          <button type="button" class="btn btn-primary btn-block" id="confirmRedeemBtn">Confirmar canje</button>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="detail-hero">
        <div class="detail-emoji ${emojiClass}">${esc(item.emoji)}</div>
        <div>
          <span class="cat-tag ${item.category === 'experiencias' ? 'exp' : item.category === 'servicios' ? 'srv' : item.category === 'ella' ? 'ella' : 'pass'}">${esc(item.categoryLabel)}</span>
          <h2 id="modalItemTitle">${esc(item.title)}</h2>
          <span class="price-pill ${item.price === null ? 'variable' : ''}">${esc(priceText)}</span>
        </div>
      </div>
      <p class="detail-desc">${esc(item.fullDesc)}</p>
      ${howHtml}
      ${condHtml}
      ${schedHtml}
      ${redeemHtml}
    `;

    openModal('itemModal');

    if (item.passType === 'mystery-box') {
      document.getElementById('detailLaunchMysteryBtn').addEventListener('click', () => {
        closeModal('itemModal');
        openMysteryModal();
      });
      return;
    }

    // Wire up interactive calculation
    let selectedBuyer = 'A';
    const targetSel = document.getElementById('redeemTargetSelect');
    const customPriceEl = document.getElementById('redeemCustomPriceInput');
    const buyerField = document.getElementById('redeemBuyerField');
    const reverseChk = document.getElementById('toggleReverseCard');
    const teamChk = document.getElementById('toggleTeamPass');
    const splitBox = document.getElementById('teamSplitBox');
    const splitRange = document.getElementById('teamSplitRange');
    const splitLabelA = document.getElementById('splitLabelA');
    const splitLabelB = document.getElementById('splitLabelB');
    const totalEl = document.getElementById('redeemTotalPrice');
    const warnEl = document.getElementById('redeemWarnText');
    const noteEl = document.getElementById('redeemNoteInput');
    const confirmBtn = document.getElementById('confirmRedeemBtn');

    function getBaseItemAndPrice() {
      if (targetSel) {
        const chosen = DATA.CATALOG_ITEMS.find((c) => c.id === targetSel.value);
        if (item.passType === 'reverse-card') {
          return { chosen, total: (chosen?.price || 0) + 10, label: `Reverse Card: ${chosen?.title}` };
        }
        if (item.passType === 'free-pass') {
          return { chosen, total: chosen?.price || 0, label: `Free Pass: ${chosen?.title}` };
        }
        return { chosen, total: chosen?.price || 0, label: `Team Pass: ${chosen?.title}` };
      }
      const extraReverse = reverseChk?.checked ? 10 : 0;
      const basePrice = customPriceEl
        ? Math.max(0, parseInt(customPriceEl.value, 10) || 0)
        : (item.price || 0);
      return {
        chosen: item,
        total: basePrice + extraReverse,
        basePrice,
        label: extraReverse ? `${item.title} (+ Reverse Card)` : item.title
      };
    }

    function updateRedeemUI(resetSlider = false) {
      const { total, basePrice } = getBaseItemAndPrice();
      const isTeam = item.passType === 'team-pass' || Boolean(teamChk?.checked);

      buyerField.style.display = isTeam ? 'none' : '';
      splitBox.hidden = !isTeam;
      totalEl.textContent = customPriceEl && !basePrice ? 'Por definir' : fmtPoints(total);

      if (customPriceEl && !basePrice) {
        warnEl.textContent = 'Escribe primero el precio en ֏ que acordaron para este premio.';
        warnEl.hidden = false;
        confirmBtn.disabled = true;
        return;
      }

      if (isTeam) {
        const prevMax = Number(splitRange.max);
        splitRange.max = String(total);
        if (resetSlider || prevMax !== total) {
          splitRange.value = String(Math.floor(total / 2));
        }
        const payA = Number(splitRange.value);
        const payB = total - payA;
        splitLabelA.textContent = `${state.partners.A.avatar} ${state.partners.A.name}: ${fmtPoints(payA)}`;
        splitLabelB.textContent = `${state.partners.B.avatar} ${state.partners.B.name}: ${fmtPoints(payB)}`;

        const missingA = payA > state.partners.A.balance;
        const missingB = payB > state.partners.B.balance;
        if (missingA || missingB) {
          const names = [
            missingA ? state.partners.A.name : null,
            missingB ? state.partners.B.name : null
          ]
            .filter(Boolean)
            .join(' y ');
          warnEl.textContent = `Saldo insuficiente para ${names}. Ajusta el reparto o suma más ֏.`;
          warnEl.hidden = false;
          confirmBtn.disabled = true;
        } else {
          warnEl.hidden = true;
          confirmBtn.disabled = false;
        }
      } else {
        const bal = state.partners[selectedBuyer].balance;
        if (bal < total) {
          warnEl.textContent = `${state.partners[selectedBuyer].name} tiene ${fmtPoints(bal)} y necesita ${fmtPoints(total)}.`;
          warnEl.hidden = false;
          confirmBtn.disabled = true;
        } else {
          warnEl.hidden = true;
          confirmBtn.disabled = false;
        }
      }
    }

    body.querySelectorAll('#redeemBuyerSeg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBuyer = btn.dataset.partner;
        body.querySelectorAll('#redeemBuyerSeg .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        updateRedeemUI();
      });
    });

    targetSel?.addEventListener('change', () => updateRedeemUI(true));
    customPriceEl?.addEventListener('input', () => updateRedeemUI(true));
    reverseChk?.addEventListener('change', () => updateRedeemUI(true));
    teamChk?.addEventListener('change', () => updateRedeemUI(true));
    splitRange?.addEventListener('input', () => updateRedeemUI(false));

    updateRedeemUI(true);

    confirmBtn.addEventListener('click', () => {
      const note = noteEl.value.trim();
      if (item.passType === 'golden-ticket' && !note) {
        warnEl.textContent = 'Escribe brevemente la experiencia que deseas solicitar con tu Golden Ticket.';
        warnEl.hidden = false;
        noteEl.focus();
        return;
      }

      const { chosen, total, label } = getBaseItemAndPrice();
      const isTeam = item.passType === 'team-pass' || Boolean(teamChk?.checked);
      let paidBy = [];

      if (isTeam) {
        const payA = Number(splitRange.value);
        const payB = total - payA;
        if (payA > 0) {
          addTx({ partner: 'A', type: 'redeem', amount: -payA, title: `Canje: ${label}`, note: note || 'Team Pass' });
          paidBy.push({ partner: 'A', amount: payA });
        }
        if (payB > 0) {
          addTx({ partner: 'B', type: 'redeem', amount: -payB, title: `Canje: ${label}`, note: note || 'Team Pass' });
          paidBy.push({ partner: 'B', amount: payB });
        }
      } else {
        addTx({ partner: selectedBuyer, type: 'redeem', amount: -total, title: `Canje: ${label}`, note });
        paidBy.push({ partner: selectedBuyer, amount: total });
      }

      state.vouchers.unshift({
        id: uid('v'),
        date: new Date().toISOString(),
        itemId: chosen?.id || item.id,
        emoji: chosen?.emoji || item.emoji,
        title: label,
        total,
        paidBy,
        note,
        status: 'pending'
      });

      saveState();
      renderWallets();
      closeModal('itemModal');
      showToast(`🎉 ¡Canjeado! ${label} quedó en tus reservas.`, 'success');
    });
  }

  // ================= MYSTERY BOX =================
  function openMysteryModal() {
    mysteryState = {
      partner: 'A',
      spinning: false,
      paid: false,
      rerollUsed: false,
      currentItem: null
    };

    const pool = getMysteryPool();
    document.getElementById('mysteryPoolList').innerHTML = pool
      .map((i) => `<span class="pool-chip">${esc(i.emoji)} ${esc(i.title)} (${fmtPoints(i.price)})</span>`)
      .join('');

    renderMysteryPartners();
    resetMysteryStage();
    openModal('mysteryModal');
  }

  function renderMysteryPartners() {
    const wrap = document.getElementById('mysteryPartnerSelect');
    wrap.innerHTML = ['A', 'B']
      .map(
        (key) => `
          <button type="button" class="seg-btn ${mysteryState.partner === key ? 'active' : ''}" data-partner="${key}" ${mysteryState.paid ? 'disabled' : ''}>
            ${esc(state.partners[key].avatar)} ${esc(state.partners[key].name)} (${fmtPoints(state.partners[key].balance)})
          </button>
        `
      )
      .join('');

    wrap.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (mysteryState.paid || mysteryState.spinning) return;
        mysteryState.partner = btn.dataset.partner;
        renderMysteryPartners();
        renderMysteryControls();
      });
    });
  }

  function resetMysteryStage() {
    document.getElementById('mysteryStage').classList.remove('spinning');
    document.getElementById('mysteryEmoji').textContent = '🎁';
    document.getElementById('mysteryResultTitle').textContent = '¿Listo para tu sorpresa?';
    document.getElementById('mysteryResultSub').textContent = `Hay ${getMysteryPool().length} premios posibles entre ֏15 y ֏30`;
    renderMysteryControls();
  }

  function renderMysteryControls() {
    const controls = document.getElementById('mysteryControls');
    const bal = state.partners[mysteryState.partner].balance;

    if (!mysteryState.paid) {
      const canAfford = bal >= 15;
      controls.innerHTML = `
        ${!canAfford ? `<p class="warn-text" style="text-align:center;">${esc(state.partners[mysteryState.partner].name)} necesita al menos ֏15 (tiene ${fmtPoints(bal)}).</p>` : ''}
        <button class="btn btn-primary btn-block" id="mysterySpinBtn" type="button" ${canAfford ? '' : 'disabled'}>
          🎲 Abrir Mystery Box por ֏15
        </button>
      `;
      document.getElementById('mysterySpinBtn').addEventListener('click', () => runMysterySpin(false));
    } else if (mysteryState.spinning) {
      controls.innerHTML = `<button class="btn btn-primary btn-block" disabled>Girando la caja...</button>`;
    } else {
      controls.innerHTML = `
        <button class="btn btn-sage btn-block" id="mysteryAcceptBtn" type="button">
          ✅ Quedarme con este premio
        </button>
        ${
          !mysteryState.rerollUsed
            ? `<button class="btn btn-ghost btn-block" id="mysteryRerollBtn" type="button">🔄 Cambiar resultado (te queda 1 intento)</button>`
            : `<p class="muted" style="text-align:center;margin:4px 0 0;font-size:0.8rem;">Ya usaste tu único cambio permitido.</p>`
        }
      `;
      document.getElementById('mysteryAcceptBtn').addEventListener('click', acceptMysteryPrize);
      document.getElementById('mysteryRerollBtn')?.addEventListener('click', () => runMysterySpin(true));
    }
  }

  function runMysterySpin(isReroll) {
    if (mysteryState.spinning) return;
    const pool = getMysteryPool();
    if (!pool.length) return;

    if (!isReroll) {
      if (state.partners[mysteryState.partner].balance < 15) {
        showToast('Saldo insuficiente para abrir la Mystery Box.', 'error');
        return;
      }
      addTx({
        partner: mysteryState.partner,
        type: 'redeem',
        amount: -15,
        title: 'Canje: Mystery Box',
        note: 'Premio sorpresa entre ֏15 y ֏30'
      });
      mysteryState.paid = true;
      saveState();
      renderWallets();
      renderMysteryPartners();
    } else {
      mysteryState.rerollUsed = true;
    }

    mysteryState.spinning = true;
    const stage = document.getElementById('mysteryStage');
    const emojiEl = document.getElementById('mysteryEmoji');
    const titleEl = document.getElementById('mysteryResultTitle');
    const subEl = document.getElementById('mysteryResultSub');
    stage.classList.add('spinning');
    renderMysteryControls();

    let ticks = 0;
    const maxTicks = 14;
    const previousId = mysteryState.currentItem?.id;

    const timer = setInterval(() => {
      const sample = pool[Math.floor(Math.random() * pool.length)];
      emojiEl.textContent = sample.emoji;
      titleEl.textContent = sample.title;
      subEl.textContent = 'Mezclando sorpresas...';
      ticks++;

      if (ticks >= maxTicks) {
        clearInterval(timer);
        let candidates = isReroll && pool.length > 1 ? pool.filter((p) => p.id !== previousId) : pool;
        const winner = candidates[Math.floor(Math.random() * candidates.length)];
        mysteryState.currentItem = winner;
        mysteryState.spinning = false;

        stage.classList.remove('spinning');
        emojiEl.textContent = winner.emoji;
        titleEl.textContent = winner.title;
        subEl.textContent = `Valor normal: ${fmtPoints(winner.price)} · ${winner.categoryLabel}`;
        renderMysteryControls();
      }
    }, 90);
  }

  function acceptMysteryPrize() {
    const won = mysteryState.currentItem;
    if (!won) return;

    state.vouchers.unshift({
      id: uid('v'),
      date: new Date().toISOString(),
      itemId: won.id,
      emoji: won.emoji,
      title: `Mystery Box → ${won.title}`,
      total: 15,
      paidBy: [{ partner: mysteryState.partner, amount: 15 }],
      note: `Valor original ${fmtPoints(won.price)}${mysteryState.rerollUsed ? ' (con 1 cambio)' : ''}`,
      status: 'pending'
    });

    saveState();
    renderWallets();
    closeModal('mysteryModal');
    showToast(`🎲 ¡Te tocó ${won.emoji} ${won.title}! Guardado en reservas.`, 'success');
  }

  // ================= RENDER: POINTS & CHALLENGES =================
  function renderPointsView() {
    document.getElementById('currencyTagline').textContent = DATA.CURRENCY_INFO.tagline;

    document.getElementById('currencyPillars').innerHTML = DATA.CURRENCY_INFO.pillars
      .map(
        (p) => `
          <article class="pillar-card">
            <div class="pillar-emoji">${esc(p.emoji)}</div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.text)}</p>
          </article>
        `
      )
      .join('');

    document.getElementById('currencyRanges').innerHTML = DATA.CURRENCY_INFO.guideRanges
      .map(
        (r) => `
          <div class="range-item">
            <span class="range-badge">${esc(r.range)}</span>
            <strong>${esc(r.label)}</strong>
            <span>${esc(r.example)}</span>
          </div>
        `
      )
      .join('');

    document.getElementById('earningList').innerHTML = DATA.EARNING_ACTIVITIES.map(
      (a) => `
        <article class="activity-card">
          <div class="activity-top">
            <div class="activity-title-wrap">
              <span class="activity-emoji">${esc(a.emoji)}</span>
              <h4>${esc(a.title)}</h4>
            </div>
            <span class="points-pill earn">+${a.points} ֏${a.both ? ' c/u' : ''}</span>
          </div>
          <p class="activity-what">${esc(a.shortWhat)}</p>
          <div class="criteria-box">
            <strong>¿Cuándo se considera ganado?</strong>
            <div>${esc(a.criteria)}</div>
            <div class="criteria-example">${esc(a.example)}</div>
          </div>
          <div class="activity-foot">
            ${a.both ? '<span class="both-tag">Ambos reciben puntos</span>' : '<span class="muted" style="font-size:0.78rem;">Ganador individual</span>'}
            <button type="button" class="btn btn-sm btn-sage" data-earn-id="${esc(a.id)}">+ Registrar</button>
          </div>
        </article>
      `
    ).join('');

    document.getElementById('penaltyList').innerHTML = DATA.PENALTIES.map(
      (p) => `
        <article class="activity-card penalty">
          <div class="activity-top">
            <div class="activity-title-wrap">
              <span class="activity-emoji">${esc(p.emoji)}</span>
              <h4>${esc(p.title)}</h4>
            </div>
            <span class="points-pill penalty">${p.points} ֏</span>
          </div>
          <p class="activity-what">${esc(p.shortWhat)}</p>
          <div class="criteria-box">
            <strong>¿Cuándo aplica?</strong>
            <div>${esc(p.criteria)}</div>
          </div>
          <div class="activity-foot">
            <span class="muted" style="font-size:0.78rem;">Solo dentro del juego</span>
            <button type="button" class="btn btn-sm btn-danger-outline" data-penalty-id="${esc(p.id)}">− Aplicar</button>
          </div>
        </article>
      `
    ).join('');

    document.querySelectorAll('[data-earn-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = DATA.EARNING_ACTIVITIES.find((a) => a.id === btn.dataset.earnId);
        if (!act) return;
        openLogModal({
          mode: 'earn',
          title: act.title,
          desc: act.both
            ? `Se acreditarán +${act.points} ֏ automáticamente a cada uno.`
            : `Elige quién completó o ganó esta actividad.`,
          amount: act.points,
          partner: act.both ? 'both' : 'A',
          fixedBoth: act.both,
          lockAmount: true
        });
      });
    });

    document.querySelectorAll('[data-penalty-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pen = DATA.PENALTIES.find((p) => p.id === btn.dataset.penaltyId);
        if (!pen) return;
        openLogModal({
          mode: 'penalty',
          title: pen.title,
          desc: 'Recuerda: las penalizaciones solo aplican voluntariamente dentro del juego.',
          amount: Math.abs(pen.points),
          partner: 'A',
          fixedBoth: false,
          lockAmount: true
        });
      });
    });
  }

  // ================= LOG MODAL =================
  function openLogModal({ mode, title = '', desc = '', amount = 5, partner = 'A', fixedBoth = false, lockAmount = false }) {
    logCtx = { mode, partner, fixedBoth };

    document.getElementById('logModalEyebrow').textContent =
      mode === 'penalty' ? 'Aplicar penalización' : mode === 'earn' ? 'Sumar puntos ganados' : 'Movimiento personalizado';
    document.getElementById('logModalTitle').textContent =
      mode === 'penalty' ? 'Restar ֏' : 'Sumar ֏';
    document.getElementById('logModalDesc').textContent =
      desc || 'Registra un bono especial, cumpleaños, reto o ajuste manual.';

    const labelInput = document.getElementById('logLabelInput');
    const amountInput = document.getElementById('logAmountInput');
    const noteInput = document.getElementById('logNoteInput');

    labelInput.value = title;
    labelInput.readOnly = lockAmount;
    amountInput.value = String(amount);
    amountInput.readOnly = lockAmount;
    noteInput.value = '';

    renderLogPartnerButtons();
    openModal('logModal');
  }

  function renderLogPartnerButtons() {
    const wrap = document.getElementById('logPartnerOptions');
    if (logCtx.fixedBoth) {
      wrap.innerHTML = `<button type="button" class="seg-btn active" disabled>🤝 Ambos (${esc(state.partners.A.name)} y ${esc(state.partners.B.name)})</button>`;
      return;
    }

    const opts = [
      { k: 'A', label: `${state.partners.A.avatar} ${state.partners.A.name}` },
      { k: 'B', label: `${state.partners.B.avatar} ${state.partners.B.name}` }
    ];
    if (logCtx.mode === 'earn') {
      opts.push({ k: 'both', label: '🤝 Ambos' });
    }

    wrap.innerHTML = opts
      .map(
        (o) => `<button type="button" class="seg-btn ${logCtx.partner === o.k ? 'active' : ''}" data-partner="${o.k}">${esc(o.label)}</button>`
      )
      .join('');

    wrap.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        logCtx.partner = btn.dataset.partner;
        renderLogPartnerButtons();
      });
    });
  }

  // ================= RENDER: RULES =================
  function renderRulesView() {
    document.getElementById('rulesList').innerHTML = DATA.GENERAL_RULES.map(
      (r) => `
        <article class="rule-card">
          <div class="rule-num">${esc(r.emoji)}</div>
          <div>
            <h3>${esc(r.title)}</h3>
            <p>${esc(r.text)}</p>
          </div>
        </article>
      `
    ).join('');
  }

  // ================= RENDER: HISTORY =================
  function renderHistory() {
    renderWallets();
    const vWrap = document.getElementById('vouchersList');
    if (!state.vouchers.length) {
      vWrap.innerHTML = `<div class="empty-inline">Todavía no han canjeado ningún premio. ¡Exploren la tienda cuando tengan puntos!</div>`;
    } else {
      vWrap.innerHTML = state.vouchers
        .map((v) => {
          const statusLabel =
            v.status === 'pending' ? 'Pendiente' : v.status === 'done' ? 'Disfrutado' : 'Cancelado';
          const paidStr = (v.paidBy || [])
            .map((p) => `${state.partners[p.partner]?.avatar || ''} ${state.partners[p.partner]?.name || p.partner} (${fmtPoints(p.amount)})`)
            .join(' + ');
          return `
            <article class="voucher-card ${esc(v.status)}">
              <div class="voucher-head">
                <h4>${esc(v.emoji)} ${esc(v.title)}</h4>
                <span class="status-chip ${esc(v.status)}">${statusLabel}</span>
              </div>
              <div class="voucher-meta">
                <span>🗓️ ${fmtDate(v.date)}</span>
                <span>💳 Pagado: ${esc(paidStr || fmtPoints(v.total))}</span>
                ${v.note ? `<span>📝 ${esc(v.note)}</span>` : ''}
              </div>
              ${
                v.status === 'pending'
                  ? `
                <div class="voucher-actions">
                  <button type="button" class="btn btn-sm btn-sage" data-v-done="${esc(v.id)}">✓ Marcar disfrutado</button>
                  <button type="button" class="btn btn-sm btn-danger-outline" data-v-cancel="${esc(v.id)}">Cancelar y devolver ֏</button>
                </div>
              `
                  : ''
              }
            </article>
          `;
        })
        .join('');

      vWrap.querySelectorAll('[data-v-done]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const v = state.vouchers.find((x) => x.id === btn.dataset.vDone);
          if (!v) return;
          v.status = 'done';
          saveState();
          renderHistory();
          showToast(`✨ ¡Qué buen recuerdo! "${v.title}" marcado como disfrutado.`, 'success');
        });
      });

      vWrap.querySelectorAll('[data-v-cancel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const v = state.vouchers.find((x) => x.id === btn.dataset.vCancel);
          if (!v || v.status !== 'pending') return;
          v.status = 'cancelled';
          (v.paidBy || []).forEach((p) => {
            addTx({
              partner: p.partner,
              type: 'refund',
              amount: p.amount,
              title: `Reembolso: ${v.title}`,
              note: 'Canje cancelado'
            });
          });
          saveState();
          renderHistory();
          showToast('↩️ Canje cancelado y puntos devueltos.', 'success');
        });
      });
    }

    // Transactions
    const fp = document.getElementById('historyFilterPartner').value;
    const ft = document.getElementById('historyFilterType').value;
    const filtered = state.transactions.filter((tx) => {
      if (fp !== 'all' && tx.partner !== fp) return false;
      if (ft !== 'all' && tx.type !== ft) return false;
      return true;
    });

    const tWrap = document.getElementById('transactionsList');
    if (!filtered.length) {
      tWrap.innerHTML = `<div class="empty-inline">Sin movimientos para mostrar todavía.</div>`;
      return;
    }

    const iconMap = { earn: '✨', redeem: '🎟️', penalty: '⚠️', refund: '↩️' };
    tWrap.innerHTML = filtered
      .map((tx) => {
        const p = state.partners[tx.partner];
        const isPos = tx.amount >= 0;
        return `
          <div class="tx-row">
            <div class="tx-left">
              <span class="tx-icon ${esc(tx.type)}">${iconMap[tx.type] || '•'}</span>
              <div class="tx-body">
                <strong>${esc(tx.title)}</strong>
                <small>${esc(p?.avatar || '')} ${esc(p?.name || '')} · ${fmtDate(tx.date)}${tx.note ? ` · ${esc(tx.note)}` : ''}</small>
              </div>
            </div>
            <span class="tx-amount ${isPos ? 'pos' : 'neg'}">${isPos ? '+' : '−'}${Math.abs(tx.amount)} ֏</span>
          </div>
        `;
      })
      .join('');
  }

  // ================= SETTINGS & BACKUP =================
  function openSettingsModal() {
    document.getElementById('setNameA').value = state.partners.A.name;
    document.getElementById('setAvatarA').value = state.partners.A.avatar;
    document.getElementById('setNameB').value = state.partners.B.name;
    document.getElementById('setAvatarB').value = state.partners.B.avatar;
    openModal('settingsModal');
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nuestro-club-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Respaldo JSON descargado.', 'success');
  }

  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed?.partners?.A || !parsed?.partners?.B) throw new Error('invalid');
        state = {
          partners: {
            A: {
              name: String(parsed.partners.A.name || 'Tú'),
              avatar: String(parsed.partners.A.avatar || '💛'),
              balance: Number(parsed.partners.A.balance) || 0
            },
            B: {
              name: String(parsed.partners.B.name || 'Pareja'),
              avatar: String(parsed.partners.B.avatar || '💗'),
              balance: Number(parsed.partners.B.balance) || 0
            }
          },
          vouchers: Array.isArray(parsed.vouchers) ? parsed.vouchers : [],
          transactions: Array.isArray(parsed.transactions) ? parsed.transactions : []
        };
        saveState();
        renderWallets();
        renderHistory();
        closeModal('settingsModal');
        showToast('Respaldo importado correctamente.', 'success');
      } catch {
        showToast('El archivo no es un respaldo válido de la app.', 'error');
      }
    };
    reader.readAsText(file);
  }

  // ================= INIT & EVENTS =================
  function bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-tab, .mobile-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('brandBtn').addEventListener('click', () => switchView('store'));
    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.goto));
    });

    // Hero & header buttons
    document.getElementById('heroMysteryBtn').addEventListener('click', openMysteryModal);
    document.getElementById('walletBtnA').addEventListener('click', openSettingsModal);
    document.getElementById('walletBtnB').addEventListener('click', openSettingsModal);
    document.getElementById('openSettingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('rulesOpenSettingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('footerBackupBtn').addEventListener('click', openSettingsModal);

    // Search, filter, sort
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      clearSearchBtn.hidden = !searchQuery;
      renderCatalog();
    });
    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      renderCatalog();
    });
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderCatalog();
    });
    document.querySelectorAll('.category-chips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCategory = chip.dataset.cat;
        document.querySelectorAll('.category-chips .chip').forEach((c) => {
          const active = c === chip;
          c.classList.toggle('active', active);
          c.setAttribute('aria-selected', String(active));
        });
        renderCatalog();
      });
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      sortMode = 'default';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      document.getElementById('sortSelect').value = 'default';
      document.querySelectorAll('.category-chips .chip').forEach((c) => {
        const active = c.dataset.cat === 'all';
        c.classList.toggle('active', active);
        c.setAttribute('aria-selected', String(active));
      });
      renderCatalog();
    });

    // Points view custom button
    document.getElementById('openCustomPointBtn').addEventListener('click', () => {
      openLogModal({ mode: 'earn', title: '', desc: 'Registra un bono especial, cumpleaños, aniversario o ajuste.', amount: 5, partner: 'A', fixedBoth: false, lockAmount: false });
    });

    // Quick adjust buttons in History
    document.querySelectorAll('[data-quick-partner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLogModal({
          mode: btn.dataset.quickMode,
          partner: btn.dataset.quickPartner,
          amount: btn.dataset.quickMode === 'penalty' ? 2 : 5,
          title: '',
          desc: 'Ajuste rápido en la billetera.',
          fixedBoth: false,
          lockAmount: false
        });
      });
    });

    // Log form submit
    document.getElementById('logForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const amount = Math.abs(parseInt(document.getElementById('logAmountInput').value, 10));
      const label = document.getElementById('logLabelInput').value.trim();
      const note = document.getElementById('logNoteInput').value.trim();
      if (!amount || !label) return;

      const signed = logCtx.mode === 'penalty' ? -amount : amount;
      const type = logCtx.mode === 'penalty' ? 'penalty' : 'earn';

      if (logCtx.partner === 'both') {
        addTx({ partner: 'A', type, amount: signed, title: label, note });
        addTx({ partner: 'B', type, amount: signed, title: label, note });
        showToast(`✨ +${amount} ֏ registrados para ambos.`, 'success');
      } else {
        addTx({ partner: logCtx.partner, type, amount: signed, title: label, note });
        const pName = state.partners[logCtx.partner].name;
        showToast(
          logCtx.mode === 'penalty'
            ? `Se descontaron ${amount} ֏ a ${pName}.`
            : `✨ +${amount} ֏ sumados a ${pName}.`,
          'success'
        );
      }

      saveState();
      renderWallets();
      if (currentView === 'history') renderHistory();
      closeModal('logModal');
    });

    // Settings form
    document.getElementById('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.partners.A.name = document.getElementById('setNameA').value.trim() || 'Tú';
      state.partners.A.avatar = document.getElementById('setAvatarA').value.trim() || '💛';
      state.partners.B.name = document.getElementById('setNameB').value.trim() || 'Pareja';
      state.partners.B.avatar = document.getElementById('setAvatarB').value.trim() || '💗';
      saveState();
      renderWallets();
      if (currentView === 'history') renderHistory();
      closeModal('settingsModal');
      showToast('Nombres actualizados.', 'success');
    });

    document.getElementById('exportDataBtn').addEventListener('click', exportBackup);
    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) importBackup(file);
      e.target.value = '';
    });

    document.getElementById('resetAllBtn').addEventListener('click', () => {
      const ok = window.confirm('¿Seguro que quieren reiniciar los saldos, reservas e historial a cero? (Recomendado exportar respaldo antes)');
      if (!ok) return;
      const keepA = { name: state.partners.A.name, avatar: state.partners.A.avatar, balance: 0 };
      const keepB = { name: state.partners.B.name, avatar: state.partners.B.avatar, balance: 0 };
      state = { partners: { A: keepA, B: keepB }, vouchers: [], transactions: [] };
      saveState();
      renderWallets();
      if (currentView === 'history') renderHistory();
      closeModal('settingsModal');
      showToast('Todo quedó reiniciado a cero.');
    });

    // History filters
    document.getElementById('historyFilterPartner').addEventListener('change', renderHistory);
    document.getElementById('historyFilterType').addEventListener('change', renderHistory);

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => {
          if (!m.hidden) closeModal(m.id);
        });
      }
    });
  }

  function init() {
    renderWallets();
    renderCatalog();
    renderPointsView();
    renderRulesView();
    bindEvents();
  }

  init();
})();
