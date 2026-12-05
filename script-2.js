/* ==========================================================================
   GLOBAL & RESET STYLES (Responsividade fluida e sem espaços laterais)
   ========================================================================== */
:root {
    --bg-main: #f4f6f8;
    --bg-card: #ffffff;
    --text-dark: #121417;
    --text-muted: #5a6578;
    --primary-yellow: #ffb703;
    --primary-hover: #fb8500;
    --tertiary-black: #121417;
    --tertiary-dark-gray: #1a1d21;
    --whatsapp-green: #25d366;
    --ml-yellow: #fff159;
    --ml-blue: #3483fa;
    --mp-blue: #009ee3;
    --border-light: #e2e8f0;
    --font-main: 'Montserrat', sans-serif;
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-main);
    background-color: var(--bg-main);
    color: var(--text-dark);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    width: 100%;
}

a {
    text-decoration: none;
    color: inherit;
}

ul {
    list-style: none;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 15px;
    width: 100%;
}

/* ==========================================================================
   TOPBAR
   ========================================================================== */
.top-bar {
    background-color: var(--tertiary-black);
    color: #d1d5db;
    font-size: 0.8rem;
    padding: 8px 0;
}

.top-bar-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
}

.info-contato {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
}

.info-contato i {
    color: var(--primary-yellow);
    margin-right: 4px;
}

.redes-sociais {
    display: flex;
    align-items: center;
    gap: 12px;
}

.redes-sociais a {
    color: #d1d5db;
    transition: var(--transition);
}

.redes-sociais a:hover {
    color: var(--primary-yellow);
}

.btn-top-whatsapp {
    color: var(--whatsapp-green) !important;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 4px;
}

/* ==========================================================================
   HEADER PRINCIPAL (SEM MENU)
   ========================================================================== */
.main-header {
    background-color: var(--bg-card);
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border-bottom: 3px solid var(--primary-yellow);
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 15px;
    gap: 15px;
    flex-wrap: wrap;
}

.logotipo {
    display: flex;
    align-items: center;
    gap: 10px;
}

.logo-wrapper {
    width: 50px;
    height: 50px;
    background-color: var(--primary-yellow);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    box-shadow: 0 4px 10px rgba(255, 183, 3, 0.3);
}

.logo-wrapper img.logo {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
}

.titulo h1 {
    color: var(--tertiary-black);
    font-size: 1.15rem;
    font-weight: 800;
    line-height: 1;
}

.titulo h1 span {
    color: var(--primary-hover);
}

.titulo small {
    color: var(--text-muted);
    font-size: 0.6rem;
    letter-spacing: 1.5px;
    font-weight: 700;
}

.search-box {
    flex: 1;
    min-width: 240px;
    max-width: 450px;
    display: flex;
    position: relative;
}

.search-box input {
    width: 100%;
    padding: 10px 40px 10px 15px;
    border-radius: 25px;
    border: 2px solid var(--border-light);
    background-color: var(--bg-main);
    color: var(--text-dark);
    font-size: 0.85rem;
    outline: none;
    transition: var(--transition);
}

.search-box input:focus {
    border-color: var(--primary-yellow);
    background-color: #fff;
    box-shadow: 0 0 0 4px rgba(255, 183, 3, 0.15);
}

.search-box button {
    position: absolute;
    right: 5px;
    top: 50%;
    transform: translateY(-50%);
    background: var(--tertiary-black);
    border: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    color: var(--primary-yellow);
    cursor: pointer;
    transition: var(--transition);
}

.search-box button:hover {
    background: var(--primary-yellow);
    color: var(--tertiary-black);
}

.header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.cart-btn {
    position: relative;
    background: none;
    border: none;
    color: var(--tertiary-black);
    font-size: 1.3rem;
    padding: 6px;
    cursor: pointer;
    transition: var(--transition);
}

.cart-btn:hover {
    color: var(--primary-hover);
}

.cart-count {
    position: absolute;
    top: 0;
    right: 0;
    background-color: var(--primary-yellow);
    color: var(--tertiary-black);
    font-size: 0.65rem;
    font-weight: 800;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

.mobile-toggle {
    display: none;
    background: none;
    border: none;
    color: var(--tertiary-black);
    font-size: 1.4rem;
    cursor: pointer;
}

/* ==========================================================================
   BANNER HERO FULL-WIDTH AMARELO + TRILHO CONTÍNUO DIREITA -> ESQUERDA
   ========================================================================== */
.sec-principal {
    width: 100%;
    padding: 0 0 28px 0;
    background-color: var(--bg-main);
}

.hero-yellow-panel {
    width: 100%;
    max-width: 100%;
    background:
        radial-gradient(circle at 85% 25%, rgba(255, 255, 255, 0.42) 0%, transparent 45%),
        linear-gradient(125deg, #ffe033 0%, #ffb703 52%, #f59e0b 100%);
    padding: 36px 0 28px 0;
    color: #121417;
    position: relative;
    overflow: hidden;
    border-bottom: 4px solid #121417;
    box-shadow: 0 14px 32px rgba(245, 158, 11, 0.22);
}

.hero-yellow-panel::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(to right, rgba(18, 20, 23, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(18, 20, 23, 0.045) 1px, transparent 1px);
    background-size: 28px 28px;
    pointer-events: none;
}

.hero-viewport {
    position: relative;
    z-index: 2;
    width: 100%;
    overflow: hidden;
}

.hero-track {
    display: flex;
    width: 100%;
    will-change: transform;
    transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.hero-slide {
    flex: 0 0 100%;
    width: 100%;
    min-width: 100%;
}

.slide-content-grid {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 28px;
    align-items: center;
}

.badge-promo-yellow {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background-color: #121417;
    color: #ffd000;
    padding: 6px 14px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    box-shadow: 0 6px 16px rgba(18, 20, 23, 0.18);
}

.slide-text-side h2 {
    font-size: clamp(1.65rem, 3.2vw, 2.5rem);
    font-weight: 800;
    line-height: 1.15;
    margin: 14px 0 12px 0;
    color: #121417;
    letter-spacing: -0.02em;
}

.hand-drawn-wrap {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 4px;
}

.hand-drawn-text {
    font-family: 'Segoe Script', 'Comic Sans MS', 'Bradley Hand', cursive;
    font-weight: 700;
    font-size: clamp(1.55rem, 2.9vw, 2.3rem);
    color: #121417;
    line-height: 1.1;
    transform: rotate(-1.5deg);
    background: linear-gradient(180deg, transparent 58%, rgba(255, 255, 255, 0.58) 58%);
    padding: 0 6px 2px 2px;
}

.hand-drawn-underline {
    width: 100%;
    max-width: 340px;
    height: 14px;
    margin-top: 2px;
    transform: rotate(-1.2deg);
}

.slide-text-side p {
    color: #1e242b;
    font-size: 0.98rem;
    font-weight: 600;
    line-height: 1.55;
    margin-bottom: 18px;
    max-width: 580px;
}

.slide-cta-row {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
}

.btn-hero-dark {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background-color: #121417;
    color: #ffd000;
    font-weight: 800;
    font-size: 0.88rem;
    padding: 12px 20px;
    border-radius: 10px;
    border: 2px solid #121417;
    box-shadow: 0 8px 20px rgba(18, 20, 23, 0.22);
    transition: var(--transition);
}

.btn-hero-dark:hover {
    background-color: #ffffff;
    color: #121417;
    transform: translateY(-2px);
}

.horizontal-benefits {
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
}

.horizontal-benefits li {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.84rem;
    color: #121417;
    font-weight: 700;
    background: rgba(255, 255, 255, 0.48);
    padding: 6px 11px;
    border-radius: 8px;
    border: 1px solid rgba(18, 20, 23, 0.14);
}

.horizontal-benefits li i {
    color: #121417;
}

.slide-image-side {
    display: flex;
    justify-content: center;
    align-items: center;
}

.cutout-stage {
    position: relative;
    background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.14) 72%, transparent 100%);
    border-radius: 24px;
    padding: 18px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.cutout-stamp {
    position: absolute;
    top: 8px;
    right: 8px;
    background-color: #121417;
    color: #ffd000;
    font-size: 0.7rem;
    font-weight: 800;
    padding: 5px 10px;
    border-radius: 8px;
    letter-spacing: 0.5px;
    transform: rotate(3deg);
    box-shadow: 0 6px 14px rgba(18, 20, 23, 0.22);
    z-index: 2;
}

.cutout-img {
    max-width: 100%;
    max-height: 245px;
    object-fit: contain;
    filter: drop-shadow(0 16px 22px rgba(18, 20, 23, 0.34));
    transition: transform 0.35s ease;
}

.cutout-img:hover {
    transform: scale(1.04) rotate(-1deg);
}

.hero-controls-bar {
    position: relative;
    z-index: 3;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin-top: 22px;
}

.hero-arrow {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 2px solid #121417;
    background: rgba(255, 255, 255, 0.52);
    color: #121417;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: var(--transition);
}

.hero-arrow:hover {
    background: #121417;
    color: #ffd000;
}

.slide-dots {
    display: flex;
    justify-content: center;
    gap: 9px;
    margin-top: 0;
}

.dot {
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 2px solid #121417;
    background-color: rgba(255, 255, 255, 0.55);
    cursor: pointer;
    transition: var(--transition);
}

.dot.active, .dot:hover {
    background-color: #121417;
    transform: scale(1.22);
}

/* ==========================================================================
   SELETOR RÁPIDO & MENU CASCATA (SUPORTE A CLIQUE DIRETO NO ARO)
   ========================================================================== */
.sec-seletor {
    padding: 8px 0 38px 0;
    background-color: var(--bg-main);
}

.horizontal-card {
    background: #ffffff;
    border: 2px solid var(--border-light);
    border-radius: 18px;
    padding: 20px 25px;
    width: 100%;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.horizontal-card h3 {
    font-size: 1.05rem;
    color: var(--tertiary-black);
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-bottom: 2px solid var(--bg-main);
    padding-bottom: 8px;
}

.horizontal-card h3 i {
    color: var(--primary-hover);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 0.8fr 1.4fr 1.2fr;
    gap: 15px;
    align-items: end;
}

.form-group {
    margin-bottom: 0;
}

.form-group label {
    display: block;
    font-size: 0.8rem;
    font-weight: 700;
    color: var(--text-muted);
    margin-bottom: 5px;
}

.form-group select {
    width: 100%;
    padding: 10px;
    border-radius: 8px;
    border: 2px solid var(--border-light);
    background-color: var(--bg-main);
    color: var(--text-dark);
    font-size: 0.85rem;
    font-weight: 600;
    outline: none;
    cursor: pointer;
    transition: var(--transition);
}

.form-group select:focus {
    border-color: var(--primary-yellow);
    background-color: #fff;
}

.selector-dropdown-wrapper {
    position: relative;
}

.custom-select-trigger {
    width: 100%;
    padding: 10px 12px;
    border-radius: 8px;
    border: 2px solid var(--border-light);
    background-color: var(--bg-main);
    color: var(--text-dark);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: var(--transition);
}

.custom-select-trigger:hover {
    border-color: var(--primary-yellow);
    background-color: #fff;
}

.custom-select-trigger i {
    font-size: 0.75rem;
    color: var(--text-muted);
    transition: transform 0.3s ease;
}

.selector-dropdown-wrapper.active .custom-select-trigger i {
    transform: rotate(90deg);
    color: var(--primary-hover);
}

.aros-mega-menu {
    position: absolute;
    top: calc(100% + 5px);
    left: 0;
    width: 100%;
    background: #ffffff;
    border: 2px solid var(--border-light);
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    display: none;
    flex-direction: column;
    z-index: 1200;
    padding: 5px 0;
}

.selector-dropdown-wrapper.active .aros-mega-menu.menu-ativo {
    display: flex;
}

.aro-item-group {
    position: relative;
    width: 100%;
}

.aro-header {
    padding: 10px 15px;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--tertiary-black);
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    user-select: none;
    transition: var(--transition);
}

.aro-header i {
    font-size: 0.75rem;
    color: var(--text-muted);
    transition: transform 0.25s ease;
}

.aro-item-group:hover > .aro-header,
.aro-item-group.open > .aro-header {
    background-color: var(--primary-yellow);
    color: var(--tertiary-black);
}

.aro-item-group:hover > .aro-header i,
.aro-item-group.open > .aro-header i {
    color: var(--tertiary-black);
}

.medidas-subbox {
    position: absolute;
    top: 0;
    left: 100%;
    width: 310px;
    max-height: 320px;
    overflow-y: auto;
    background: var(--tertiary-dark-gray);
    border: 2px solid var(--primary-yellow);
    border-radius: 0 10px 10px 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    display: none;
    flex-direction: column;
    padding: 6px 0;
    z-index: 1300;
}

.aro-item-group:hover .medidas-subbox,
.aro-item-group.open .medidas-subbox {
    display: flex;
}

.medida-option {
    padding: 9px 12px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #e2e8f0;
    cursor: pointer;
    transition: var(--transition);
}

.medida-option:hover {
    background-color: var(--tertiary-black);
    color: var(--primary-yellow);
    padding-left: 16px;
}

.btn-add-cart {
    width: 100%;
    background: linear-gradient(45deg, var(--primary-yellow), var(--primary-hover));
    color: var(--tertiary-black);
    font-weight: 800;
    font-size: 0.9rem;
    padding: 11px;
    border-radius: 8px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: var(--transition);
    box-shadow: 0 4px 15px rgba(255, 183, 3, 0.35);
}

/* ==========================================================================
   PRODUTOS, SEPARAÇÃO VISUAL ENTRE SEÇÕES, LINHA ÚNICA & SETAS LATERAIS
   ========================================================================== */
.sec-produtos {
    position: relative;
    padding: 52px 0;
    background-color: var(--bg-main);
    border-top: 2px solid var(--border-light);
}

/* Separador decorativo centralizado entre seções */
.sec-produtos::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 20px;
    height: 20px;
    background-color: var(--primary-yellow);
    border: 3px solid var(--tertiary-black);
    border-radius: 4px;
    z-index: 5;
    box-shadow: 0 3px 8px rgba(18, 20, 23, 0.16);
}

.sec-golden-eagle {
    background: linear-gradient(180deg, #fffdf5 0%, #f4f6f8 100%);
    border-top: 3px solid var(--primary-yellow);
}

.sec-wolverine-at {
    background: linear-gradient(180deg, #eef1f5 0%, #f8fafc 100%);
    border-top: 3px solid var(--tertiary-black);
}

.sec-peregrine {
    background: linear-gradient(180deg, #fff8f0 0%, #f4f6f8 100%);
    border-top: 3px solid var(--primary-hover);
}

#rodas.sec-produtos {
    background: linear-gradient(180deg, #ffffff 0%, #eef2f6 100%);
    border-top: 3px solid #cbd5e1;
}

.section-header-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 24px;
}

.section-title {
    text-align: center;
    margin-bottom: 26px;
}

.section-title.aligned-left {
    text-align: left;
    margin-bottom: 0;
    max-width: 680px;
}

.line-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 999px;
    margin-bottom: 8px;
}

.pill-speed {
    background-color: var(--primary-yellow);
    color: var(--tertiary-black);
}

.pill-terrain {
    background-color: var(--tertiary-black);
    color: var(--primary-yellow);
}

.pill-sport {
    background-color: #1e293b;
    color: #fbbf24;
}

.section-title h2 {
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--tertiary-black);
    text-transform: uppercase;
}

.section-title h2 span {
    color: var(--primary-hover);
}

.section-title p {
    color: var(--text-muted);
    font-size: 0.9rem;
    margin-top: 4px;
    line-height: 1.45;
}

.aro-filter-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
}

.aro-pill {
    background-color: #ffffff;
    color: var(--tertiary-black);
    border: 2px solid var(--border-light);
    padding: 6px 12px;
    border-radius: 999px;
    font-size: 0.76rem;
    font-weight: 700;
    cursor: pointer;
    transition: var(--transition);
}

.aro-pill:hover {
    border-color: var(--primary-yellow);
    transform: translateY(-1px);
}

.aro-pill.active {
    background-color: var(--tertiary-black);
    color: var(--primary-yellow);
    border-color: var(--tertiary-black);
}

/* Linha única com até 4 itens no desktop e 1 item por vez no mobile */
.carousel-row-shell {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
    gap: 20px;
    width: 100%;
}

.products-grid.single-row-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    width: 100%;
}

.row-side-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: var(--tertiary-black);
    color: var(--primary-yellow);
    border: 2px solid var(--primary-yellow);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    cursor: pointer;
    z-index: 10;
    box-shadow: 0 8px 20px rgba(18, 20, 23, 0.25);
    transition: var(--transition);
}

.row-side-arrow:hover {
    background-color: var(--primary-yellow);
    color: var(--tertiary-black);
    transform: translateY(-50%) scale(1.08);
}

.row-side-arrow.arrow-right {
    right: -14px;
}

.row-side-arrow.arrow-left {
    left: -14px;
}

.mobile-slide-counter {
    position: absolute;
    top: 12px;
    right: 12px;
    background-color: var(--tertiary-black);
    color: var(--primary-yellow);
    font-size: 0.72rem;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 999px;
    z-index: 6;
    box-shadow: 0 4px 10px rgba(18, 20, 23, 0.18);
}

.product-card {
    background: var(--bg-card);
    border: 2px solid var(--border-light);
    border-radius: 18px;
    padding: 18px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: var(--transition);
    min-width: 0;
}

.product-card:hover {
    transform: translateY(-6px);
    border-color: var(--primary-yellow);
    box-shadow: 0 12px 24px rgba(18, 20, 23, 0.08);
}

.badge-card-promo {
    position: absolute;
    top: 12px;
    left: 12px;
    background-color: var(--primary-yellow);
    color: var(--tertiary-black);
    font-size: 0.7rem;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 10px;
    z-index: 2;
}

.product-img-wrapper {
    height: 165px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    border-radius: 12px;
    background: radial-gradient(circle, #ffffff 42%, #eef2f6 100%);
    padding: 8px;
    border: 1px solid var(--border-light);
    overflow: hidden;
}

.product-img {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    transition: transform 0.3s ease;
}

.product-card:hover .product-img {
    transform: scale(1.05);
}

.product-category {
    font-size: 0.7rem;
    color: var(--text-muted);
    font-weight: 700;
    text-transform: uppercase;
}

.product-title {
    font-size: 1.02rem;
    font-weight: 800;
    color: var(--tertiary-black);
    margin: 4px 0 6px 0;
}

.product-desc {
    font-size: 0.8rem;
    color: var(--text-muted);
    line-height: 1.4;
    margin-bottom: 12px;
}

.product-price-box {
    margin-bottom: 12px;
    border-top: 1px solid var(--border-light);
    padding-top: 10px;
}

.product-price-box small {
    font-size: 0.7rem;
    color: var(--text-muted);
    display: block;
}

.product-price-box .price {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--primary-hover);
    line-height: 1.15;
    margin: 3px 0;
}

.installment {
    font-size: 0.72rem;
    color: var(--text-muted);
    font-weight: 600;
}

.btn-card-buy {
    width: 100%;
    background: var(--tertiary-black);
    color: var(--primary-yellow);
    font-weight: 700;
    font-size: 0.85rem;
    padding: 10px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    transition: var(--transition);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
}

.btn-card-buy:hover {
    background: var(--primary-yellow);
    color: var(--tertiary-black);
}

/* ==========================================================================
   BANNER MERCADO LIVRE FULL
   ========================================================================== */
.sec-mercadolivre {
    position: relative;
    padding: 46px 0 48px 0;
    background-color: var(--bg-main);
    border-top: 3px solid #e6cb12;
}

.sec-mercadolivre::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 50%;
    transform: translateX(-50%) rotate(45deg);
    width: 20px;
    height: 20px;
    background-color: #3483fa;
    border: 3px solid #ffffff;
    border-radius: 4px;
    z-index: 5;
    box-shadow: 0 3px 8px rgba(18, 20, 23, 0.16);
}

.ml-banner-card {
    background: linear-gradient(135deg, #fff159 0%, #f6e02e 100%);
    border-radius: 20px;
    padding: 25px 30px;
    display: flex;
    align-items: center;
    gap: 25px;
    box-shadow: 0 10px 25px rgba(246, 224, 46, 0.25);
    border: 2px solid #e6cb12;
    position: relative;
    overflow: hidden;
    flex-wrap: wrap;
}

.ml-icon-wrapper {
    font-size: 2.5rem;
    color: #3483fa;
    background: #ffffff;
    width: 70px;
    height: 70px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow: 0 5px 15px rgba(0,0,0,0.08);
}

.ml-content {
    flex: 1;
    min-width: 240px;
}

.ml-tag {
    background-color: #3483fa;
    color: #ffffff;
    font-size: 0.7rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 1px;
}

.ml-content h2 {
    font-size: 1.35rem;
    font-weight: 800;
    color: #1e1e1e;
    margin: 6px 0;
}

.highlight-ml {
    color: #3483fa;
}

.ml-content p {
    font-size: 0.88rem;
    color: #333333;
    margin-bottom: 12px;
    line-height: 1.4;
}

.ml-features {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
}

.ml-features li {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.82rem;
    font-weight: 700;
    color: #1e1e1e;
}

.ml-features li i {
    color: #00a650;
}

.btn-ml {
    background-color: #3483fa;
    color: #ffffff;
    font-weight: 700;
    font-size: 0.9rem;
    padding: 12px 20px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    transition: var(--transition);
    box-shadow: 0 4px 15px rgba(52, 131, 250, 0.3);
}

.btn-ml:hover {
    background-color: #2968c8;
    transform: translateY(-2px);
}

/* ==========================================================================
   MODAL DE MARCAS (CENTRALIZADO) & SUB-TELAS LATERAIS (DIREITA -> ESQUERDA)
   ========================================================================== */
.brands-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.65);
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 3000;
    padding: 15px;
}

.brands-modal-overlay.active {
    display: flex;
}

.brands-modal {
    background: #ffffff;
    width: 100%;
    max-width: 600px;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    max-height: 90vh;
    animation: modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalScaleUp {
    from { transform: scale(0.9); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

.brands-modal-header {
    background: var(--tertiary-black);
    color: #ffffff;
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.brands-modal-header h3 {
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--primary-yellow);
}

.close-brands-modal {
    background: none;
    border: none;
    color: #ffffff;
    font-size: 1.6rem;
    cursor: pointer;
    transition: var(--transition);
}

.close-brands-modal:hover {
    color: var(--primary-yellow);
}

.brands-modal-body {
    padding: 20px;
    background: var(--bg-main);
    overflow-y: auto;
    max-height: 60vh;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 15px;
}

.brands-modal-footer {
    background: #ffffff;
    padding: 15px 20px;
    border-top: 1px solid var(--border-light);
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

.btn-close-modal-footer {
    flex: 1;
    min-width: 140px;
    padding: 11px;
    border-radius: 8px;
    font-weight: 700;
    font-size: 0.85rem;
    border: none;
    cursor: pointer;
    transition: var(--transition);
    background: #e2e8f0;
    color: var(--text-dark);
}

.btn-close-modal-footer:hover {
    background: #cbd5e1;
}

/* Sub-telas laterais (Drawers) - Entram da direita para a esquerda */
.product-details-modal-overlay,
.cart-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(12, 14, 18, 0.65);
    backdrop-filter: blur(4px);
    z-index: 3100;
    display: flex;
    justify-content: flex-end;
    align-items: stretch;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.3s ease, visibility 0.3s ease;
}

.cart-modal-overlay {
    z-index: 3200;
}

.product-details-modal-overlay.active,
.cart-modal-overlay.active {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
}

.product-details-modal,
.cart-modal {
    width: 100%;
    max-width: 490px;
    height: 100%;
    max-height: 100vh;
    background: #ffffff;
    color: var(--text-dark);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: -12px 0 40px rgba(0, 0, 0, 0.28);
    transform: translateX(100%);
    transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
    overflow: hidden;
    border-radius: 0;
}

.product-details-modal-overlay.active .product-details-modal,
.cart-modal-overlay.active .cart-modal {
    transform: translateX(0);
}

.details-modal-header,
.cart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 24px 28px;
    background: var(--tertiary-black);
    color: #ffffff;
    border-bottom: 3px solid var(--primary-yellow);
}

.details-modal-header h3,
.cart-header h3 {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--primary-yellow);
}

.close-details-modal,
.close-modal {
    width: 38px;
    height: 38px;
    border: none;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
    display: grid;
    place-items: center;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.close-details-modal:hover,
.close-modal:hover {
    background: var(--primary-yellow);
    color: var(--tertiary-black);
    transform: rotate(90deg);
}

.details-modal-body,
.cart-body {
    flex: 1;
    overflow-y: auto;
    padding: 28px;
    background: var(--bg-main);
    max-height: none;
}

.details-info-grid {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.detail-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px 16px;
    border-radius: 12px;
    background: #ffffff;
    border: 1px solid var(--border-light);
    align-items: flex-start;
}

.detail-label {
    font-size: 0.75rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 8px;
}

.detail-label i {
    color: var(--primary-hover);
}

.detail-value {
    font-size: 0.96rem;
    font-weight: 700;
    color: var(--tertiary-black);
    line-height: 1.45;
    text-align: left;
}

.highlight-price-row {
    background: #fffbeb;
    border-color: var(--primary-yellow);
    margin-top: 6px;
}

.price-highlight {
    font-size: 1.45rem;
    font-weight: 800;
    color: var(--primary-hover);
}

.details-modal-footer,
.cart-footer {
    padding: 20px 28px;
    background: #ffffff;
    border-top: 1px solid var(--border-light);
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.details-modal-footer {
    flex-direction: row;
    flex-wrap: wrap;
}

.btn-details-continue,
.btn-continue {
    flex: 1;
    min-width: 140px;
    padding: 14px 18px;
    border-radius: 10px;
    border: 1px solid #cbd2dc;
    background: #f4f6f8;
    color: var(--text-dark);
    font-weight: 700;
    font-size: 0.88rem;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease;
}

.btn-details-continue:hover,
.btn-continue:hover {
    background: #e2e8f0;
    border-color: #9aa5b4;
}

.btn-details-checkout {
    flex: 1.3;
    min-width: 170px;
    padding: 14px 18px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(45deg, var(--primary-yellow), var(--primary-hover));
    color: var(--tertiary-black);
    font-weight: 800;
    font-size: 0.9rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow: 0 4px 12px rgba(255, 183, 3, 0.3);
    transition: filter 0.2s ease, transform 0.15s ease;
}

.btn-details-checkout:hover {
    filter: brightness(1.04);
    transform: translateY(-1px);
}

.btn-checkout {
    flex: 1.4;
    min-width: 185px;
    padding: 14px 18px;
    border-radius: 10px;
    border: none;
    background: var(--mp-blue);
    color: #ffffff;
    font-weight: 800;
    font-size: 0.9rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow: 0 6px 16px rgba(0, 158, 227, 0.28);
    transition: background 0.2s ease, transform 0.15s ease;
}

.btn-checkout:hover {
    background: #0082bd;
    transform: translateY(-1px);
}

.mp-notice-box {
    margin-top: 18px;
    padding: 14px 16px;
    border-radius: 12px;
    background: #eff8ff;
    border: 1px solid #bae3ff;
    color: #0b4f7a;
    font-size: 0.82rem;
    font-weight: 600;
    line-height: 1.5;
    display: flex;
    align-items: flex-start;
    gap: 10px;
}

.mp-notice-box i {
    color: var(--mp-blue);
    font-size: 1.05rem;
    margin-top: 2px;
    flex-shrink: 0;
}

@media (max-width: 540px) {
    .product-details-modal,
    .cart-modal {
        max-width: 100%;
    }

    .details-modal-header,
    .details-modal-body,
    .details-modal-footer,
    .cart-header,
    .cart-body,
    .cart-footer {
        padding-left: 20px;
        padding-right: 20px;
    }
}

/* Brands Modal Grid */
.brand-card-item {
    background: #ffffff;
    border: 2px solid var(--border-light);
    border-radius: 14px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: var(--transition);
}

.brand-card-item:hover {
    border-color: var(--primary-yellow);
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.06);
}

.brand-card-top span {
    background: rgba(255, 183, 3, 0.15);
    color: var(--primary-hover);
    font-size: 0.7rem;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
}

.brand-card-top h4 {
    font-size: 1.05rem;
    color: var(--tertiary-black);
    margin: 8px 0 4px 0;
}

.brand-card-top p {
    font-size: 0.78rem;
    color: var(--text-muted);
    line-height: 1.3;
    margin-bottom: 12px;
}

.brand-price-box {
    border-top: 1px solid var(--border-light);
    padding-top: 10px;
    margin-bottom: 12px;
}

.brand-price-box small {
    font-size: 0.7rem;
    color: var(--text-muted);
    display: block;
}

.brand-price-box .price {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--primary-hover);
    margin: 2px 0;
}

.btn-add-brand-cart {
    background: var(--tertiary-black);
    color: var(--primary-yellow);
    font-weight: 700;
    font-size: 0.8rem;
    padding: 9px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    transition: var(--transition);
    width: 100%;
}

.btn-add-brand-cart:hover {
    background: var(--primary-yellow);
    color: var(--tertiary-black);
}

/* Carrinho / Itens */
.checkout-section-title {
    font-size: 0.85rem;
    font-weight: 800;
    color: var(--tertiary-black);
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.delivery-options {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.delivery-option {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    background: #ffffff;
    border: 2px solid var(--border-light);
    border-radius: 10px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    transition: var(--transition);
}

.delivery-option:hover {
    border-color: var(--primary-yellow);
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #ffffff;
    padding: 12px 14px;
    border-radius: 10px;
    margin-bottom: 10px;
    border: 1px solid var(--border-light);
    gap: 10px;
}

.cart-item-info h4 {
    font-size: 0.86rem;
    font-weight: 700;
}

.cart-item-info span {
    font-size: 0.78rem;
    color: var(--text-muted);
}

.btn-remove-item {
    background: rgba(239, 68, 68, 0.1);
    border: 1px solid #ef4444;
    color: #ef4444;
    cursor: pointer;
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
    flex-shrink: 0;
}

.btn-remove-item:hover {
    background: #ef4444;
    color: #ffffff;
}

.empty-cart-msg {
    text-align: center;
    color: var(--text-muted);
    font-size: 0.85rem;
    padding: 18px 0;
    background: #ffffff;
    border-radius: 10px;
    border: 1px dashed var(--border-light);
}

.cart-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.1rem;
    font-weight: 800;
    width: 100%;
}

.cart-total strong {
    color: var(--primary-hover);
    font-size: 1.3rem;
}

.cart-actions-modal {
    display: flex;
    gap: 12px;
    width: 100%;
    flex-wrap: wrap;
}

.address-form-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 10px;
    margin-bottom: 8px;
}

.form-group-addr.full-width {
    grid-column: span 2;
}

.form-group-addr input {
    width: 100%;
    padding: 10px 12px;
    border-radius: 8px;
    border: 2px solid var(--border-light);
    background-color: #ffffff;
    color: var(--text-dark);
    font-size: 0.84rem;
    outline: none;
    transition: var(--transition);
}

.form-group-addr input:focus {
    border-color: var(--primary-yellow);
    background-color: #fff;
}

/* ==========================================================================
   FOOTER / RODAPÉ
   ========================================================================== */
.main-footer {
    background-color: #ffffff;
    color: var(--text-dark);
    position: relative;
    padding-top: 10px;
    border-top: 3px solid var(--tertiary-black);
    box-shadow: 0 -10px 25px rgba(0, 0, 0, 0.03);
}

.footer-top-accent {
    height: 3px;
    background: linear-gradient(90deg, var(--primary-yellow), var(--primary-hover));
    width: 100%;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 30px;
    padding: 40px 0 30px 0;
    border-bottom: 1px solid var(--border-light);
}

.footer-col h3 {
    color: var(--tertiary-black);
    font-size: 1.2rem;
    font-weight: 800;
    line-height: 1;
}

.footer-col h3 span {
    color: var(--primary-hover);
}

.footer-col small {
    color: var(--text-muted);
    font-size: 0.6rem;
    letter-spacing: 2px;
    font-weight: 700;
    display: block;
    margin-bottom: 12px;
}

.footer-col h4 {
    color: var(--tertiary-black);
    font-size: 0.9rem;
    font-weight: 800;
    margin-bottom: 15px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-left: 3px solid var(--primary-hover);
    padding-left: 8px;
}

.footer-desc {
    font-size: 0.82rem;
    line-height: 1.5;
    color: var(--text-muted);
    margin-bottom: 12px;
}

.footer-cnpj, .footer-contact-email {
    font-size: 0.82rem;
    color: var(--text-dark);
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 700;
}

.footer-cnpj i, .footer-contact-email i {
    color: var(--primary-hover);
}

.brands-list-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
}

.footer-links-list li {
    font-size: 0.82rem;
    color: var(--text-dark);
    display: flex;
    align-items: center;
    gap: 5px;
    font-weight: 600;
}

.footer-links-list li i {
    color: var(--primary-hover);
    font-size: 0.7rem;
}

.footer-text-muted {
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-bottom: 10px;
    line-height: 1.4;
}

.payment-icons-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.payment-icons-grid span {
    background: var(--bg-main);
    border: 1px solid var(--border-light);
    padding: 5px 8px;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--text-dark);
    display: flex;
    align-items: center;
    gap: 5px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.03);
}

.payment-icons-grid span i {
    color: var(--primary-hover);
}

.footer-contact-info {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.footer-contact-info li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 0.82rem;
    color: var(--text-dark);
    font-weight: 600;
}

.footer-contact-info li i {
    color: var(--primary-hover);
    margin-top: 2px;
    flex-shrink: 0;
}

.footer-bottom {
    padding: 18px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 0.78rem;
    color: var(--text-muted);
    font-weight: 600;
}

.footer-dev strong {
    color: var(--primary-hover);
}

/* ==========================================================================
   MEDIA QUERIES - RESPONSIVIDADE COMPLETA (MOBILE OTIMIZADO)
   ========================================================================== */
@media (max-width: 992px) {
    .form-row {
        grid-template-columns: 1fr 1fr;
    }
    .products-grid.single-row-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .slide-content-grid {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .slide-text-side p {
        margin-left: auto;
        margin-right: auto;
    }
    .hand-drawn-wrap {
        align-items: center;
        width: 100%;
    }
    .slide-cta-row {
        justify-content: center;
    }
    .slide-image-side {
        display: none;
    }
    .horizontal-benefits {
        justify-content: center;
    }
    .section-header-row {
        flex-direction: column;
        align-items: flex-start;
    }
}

@media (max-width: 768px) {
    .hero-yellow-panel {
        padding: 26px 0 22px 0;
    }
    .header-container {
        padding: 10px;
    }
    .search-box {
        order: 3;
        max-width: 100%;
        min-width: 100%;
        margin-top: 8px;
    }
    .form-row {
        grid-template-columns: 1fr;
    }

    /* 1 único card por seção no celular com respiro para as setas laterais */
    .products-grid.single-row-grid {
        grid-template-columns: 1fr;
        padding: 0 22px;
    }
    .row-side-arrow {
        width: 40px;
        height: 40px;
    }
    .row-side-arrow.arrow-right {
        right: -4px;
    }
    .row-side-arrow.arrow-left {
        left: -4px;
    }
    .mobile-slide-counter {
        right: 34px;
    }

    /* Separação visual reforçada entre cada seção no celular */
    .sec-seletor {
        padding: 12px 0 42px 0;
    }
    .sec-produtos {
        padding: 46px 0 50px 0;
        margin-top: 6px;
        box-shadow: inset 0 8px 18px rgba(18, 20, 23, 0.03);
    }
    .sec-mercadolivre {
        padding: 44px 0 46px 0;
        margin-top: 6px;
    }

    .ml-banner-card {
        flex-direction: column;
        text-align: center;
        padding: 20px;
    }
    .ml-features {
        justify-content: center;
    }
    .footer-bottom {
        flex-direction: column;
        text-align: center;
    }
    .brands-modal-body {
        grid-template-columns: 1fr;
    }

    /* Menu de Aros no mobile: abre apenas no clique (.open), sem depender de hover/segurar */
    .aros-mega-menu {
        position: static;
        box-shadow: none;
        border: 1px solid var(--border-light);
        background: #f8fafc;
        margin-top: 6px;
        max-height: 360px;
        overflow-y: auto;
    }
    .aro-item-group:hover .medidas-subbox {
        display: none;
    }
    .aro-item-group.open .medidas-subbox {
        display: flex;
    }
    .aro-item-group.open > .aro-header i {
        transform: rotate(90deg);
    }
    .medidas-subbox {
        position: static;
        width: 100%;
        max-height: none;
        box-shadow: none;
        border: none;
        border-top: 1px solid #cbd5e1;
        border-radius: 0;
        background: #e2e8f0;
    }
    .medida-option {
        color: var(--text-dark);
        padding: 11px 18px;
        border-bottom: 1px solid rgba(18, 20, 23, 0.06);
    }
    .medida-option:hover,
    .medida-option:active {
        background: var(--primary-yellow);
        color: var(--tertiary-black);
    }
}

@media (max-width: 480px) {
    .top-bar-content {
        flex-direction: column;
        text-align: center;
    }
    .info-contato {
        justify-content: center;
    }
    .titulo h1 {
        font-size: 1rem;
    }
    .slide-text-side h2 {
        font-size: 1.4rem;
    }
    .address-form-grid {
        grid-template-columns: 1fr;
    }
    .form-group-addr.full-width {
        grid-column: span 1;
    }
}
