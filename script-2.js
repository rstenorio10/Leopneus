document.addEventListener('DOMContentLoaded', () => {
    // 1. Slider Contínuo Direita -> Esquerda (Banner sai pela esquerda enquanto o próximo entra pela direita)
    const heroTrack = document.getElementById('heroTrack');
    const slides = heroTrack ? Array.from(heroTrack.querySelectorAll('.hero-slide')) : [];
    const dots = document.querySelectorAll('.slide-dots .dot');
    const prevHeroSlide = document.getElementById('prevHeroSlide');
    const nextHeroSlide = document.getElementById('nextHeroSlide');

    const totalSlides = slides.length;
    let trackIndex = 0;
    let activeLogicalIndex = 0;
    let slideTimer = null;
    let isAnimating = false;

    if (heroTrack && totalSlides > 1) {
        const firstSlideClone = slides[0].cloneNode(true);
        firstSlideClone.classList.add('is-clone');
        heroTrack.appendChild(firstSlideClone);
    }

    function atualizarDots(logicalIdx) {
        dots.forEach((dot, i) => {
            if (i === logicalIdx) {
                dot.classList.add('active');
                dot.setAttribute('aria-current', 'true');
            } else {
                dot.classList.remove('active');
                dot.removeAttribute('aria-current');
            }
        });
    }

    function moverTrilhoPara(novoTrackIdx, comAnimacao = true) {
        if (!heroTrack) return;
        if (!comAnimacao) {
            heroTrack.style.transition = 'none';
            heroTrack.style.transform = `translate3d(-${novoTrackIdx * 100}%, 0, 0)`;
            void heroTrack.offsetWidth;
            heroTrack.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
        } else {
            heroTrack.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)';
            heroTrack.style.transform = `translate3d(-${novoTrackIdx * 100}%, 0, 0)`;
        }
    }

    function avancarDireitaParaEsquerda() {
        if (!heroTrack || totalSlides <= 1 || isAnimating) return;
        isAnimating = true;
        trackIndex += 1;
        activeLogicalIndex = trackIndex % totalSlides;
        atualizarDots(activeLogicalIndex);
        moverTrilhoPara(trackIndex, true);
    }

    function voltarEsquerdaParaDireita() {
        if (!heroTrack || totalSlides <= 1 || isAnimating) return;
        isAnimating = true;

        if (trackIndex === 0) {
            moverTrilhoPara(totalSlides, false);
            trackIndex = totalSlides - 1;
            activeLogicalIndex = trackIndex;
            atualizarDots(activeLogicalIndex);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    moverTrilhoPara(trackIndex, true);
                });
            });
        } else {
            trackIndex -= 1;
            activeLogicalIndex = trackIndex % totalSlides;
            atualizarDots(activeLogicalIndex);
            moverTrilhoPara(trackIndex, true);
        }
    }

    function irParaSlide(logicalIdx) {
        if (!heroTrack || logicalIdx === activeLogicalIndex || isAnimating) return;
        isAnimating = true;
        trackIndex = logicalIdx;
        activeLogicalIndex = logicalIdx;
        atualizarDots(activeLogicalIndex);
        moverTrilhoPara(trackIndex, true);
    }

    if (heroTrack) {
        heroTrack.addEventListener('transitionend', (e) => {
            if (e.propertyName !== 'transform') return;
            isAnimating = false;

            if (trackIndex >= totalSlides) {
                trackIndex = 0;
                moverTrilhoPara(0, false);
            }
        });
    }

    function iniciarRotacaoBanner() {
        clearInterval(slideTimer);
        if (totalSlides > 1) {
            slideTimer = setInterval(avancarDireitaParaEsquerda, 4200);
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            irParaSlide(index);
            iniciarRotacaoBanner();
        });
    });

    if (prevHeroSlide) {
        prevHeroSlide.addEventListener('click', () => {
            voltarEsquerdaParaDireita();
            iniciarRotacaoBanner();
        });
    }

    if (nextHeroSlide) {
        nextHeroSlide.addEventListener('click', () => {
            avancarDireitaParaEsquerda();
            iniciarRotacaoBanner();
        });
    }

    iniciarRotacaoBanner();

    // 2. Base de Dados de Pneus (Planilha Denali) e Rodas Esportivas
    const catalogoMarcas = {
        // ARO 15
        "175/65 R15": [
            { marca: "Denali", linha: "88H XL Golden Eagle", preco: 209.90 }
        ],
        "185/55 R15": [
            { marca: "Denali", linha: "82V Golden Eagle", preco: 219.90 }
        ],
        "195/50 R15": [
            { marca: "Denali", linha: "82V Golden Eagle", preco: 229.90 }
        ],
        "195/60 R15": [
            { marca: "Denali", linha: "88V Golden Eagle", preco: 229.90 }
        ],
        "205/65 R15": [
            { marca: "Denali", linha: "94H Golden Eagle", preco: 269.90 }
        ],
        "205/70 R15": [
            { marca: "Denali", linha: "96H Wolverine WV09 A/T", preco: 339.90 }
        ],

        // ARO 16
        "175/55 R16": [
            { marca: "Denali", linha: "80H Golden Eagle GE10", preco: 299.90 }
        ],
        "185/55 R16": [
            { marca: "Denali", linha: "87V XL Golden Eagle", preco: 269.90 }
        ],
        "195/50 R16": [
            { marca: "Denali", linha: "88V XL Golden Eagle", preco: 259.90 }
        ],
        "205/60 R16": [
            { marca: "Denali", linha: "92H Wolverine WV09 A/T", preco: 319.90 }
        ],
        "205/65 R16": [
            { marca: "Denali", linha: "95V Golden Eagle", preco: 299.90 }
        ],
        "215/65 R16": [
            { marca: "Denali", linha: "98T Wolverine WV11 A/T WL", preco: 419.90 }
        ],
        "235/70 R16": [
            { marca: "Denali", linha: "106T Wolverine WV09 A/T", preco: 469.90 }
        ],
        "245/70 R16": [
            { marca: "Denali", linha: "111T XL Wolverine WV09 A/T", preco: 529.90 }
        ],

        // ARO 17
        "205/45 ZR17": [
            { marca: "Denali", linha: "88Y XL Golden Eagle +", preco: 279.90 }
        ],
        "205/55 ZR17": [
            { marca: "Denali", linha: "95W XL Golden Eagle +", preco: 329.90 }
        ],
        "215/45 ZR17": [
            { marca: "Denali", linha: "91Y XL Golden Eagle +", preco: 299.90 }
        ],
        "215/50 R17": [
            { marca: "Denali", linha: "95W XL Golden Eagle +", preco: 339.90 }
        ],
        "215/55 R17": [
            { marca: "Denali", linha: "98Y XL Golden Eagle +", preco: 349.90 }
        ],
        "225/45 R17": [
            { marca: "Denali", linha: "94W XL Golden Eagle +", preco: 329.90 }
        ],
        "225/50 R17": [
            { marca: "Denali", linha: "98Y XL Golden Eagle +", preco: 349.90 }
        ],
        "225/60 R17": [
            { marca: "Denali", linha: "99H Golden Eagle +", preco: 399.90 }
        ],
        "225/65 R17": [
            { marca: "Denali", linha: "102H Golden Eagle +", preco: 399.90 },
            { marca: "Denali", linha: "102T Wolverine WV06 A/T", preco: 479.90 }
        ],
        "265/65 R17": [
            { marca: "Denali", linha: "1125 Wolverine WV11 A/T WL", preco: 649.90 }
        ],

        // ARO 18
        "165/40 R18": [
            { marca: "Denali", linha: "85V XL Peregrine", preco: 269.90 }
        ],
        "225/40 ZR18": [
            { marca: "Denali", linha: "92Y XL Golden Eagle +", preco: 329.90 }
        ],
        "225/45 R18": [
            { marca: "Denali", linha: "95Y XL Golden Eagle +", preco: 349.90 }
        ],
        "225/50 R18": [
            { marca: "Denali", linha: "99W XL Golden Eagle +", preco: 449.90 }
        ],
        "225/60 R18": [
            { marca: "Denali", linha: "104VV XL Wolverine WV06 A/T", preco: 479.90 }
        ],
        "235/45 R18": [
            { marca: "Denali", linha: "98Y XL Golden Eagle +", preco: 379.90 }
        ],
        "235/50 R18": [
            { marca: "Denali", linha: "101Y XL Golden Eagle +", preco: 429.90 }
        ],
        "235/60 R18": [
            { marca: "Denali", linha: "107V XL Golden Eagle +", preco: 469.90 }
        ],
        "265/60 R18": [
            { marca: "Denali", linha: "110T Wolverine WV11 A/T WL", preco: 629.90 }
        ],

        // ARO 19
        "225/40 ZR19": [
            { marca: "Denali", linha: "93Y XL Golden Eagle +", preco: 399.90 }
        ],
        "235/35 ZR19": [
            { marca: "Denali", linha: "91Y XL Golden Eagle +", preco: 399.90 }
        ],
        "235/45 ZR19": [
            { marca: "Denali", linha: "99Y XL Golden Eagle +", preco: 429.90 }
        ],
        "235/50 R19": [
            { marca: "Denali", linha: "99W Golden Eagle +", preco: 449.90 }
        ],
        "235/55 R19": [
            { marca: "Denali", linha: "105W XL Golden Eagle +", preco: 499.90 }
        ],
        "245/35 R19": [
            { marca: "Denali", linha: "97W XL Peregrine", preco: 449.90 }
        ],
        "245/45 R19": [
            { marca: "Denali", linha: "102Y XL Peregrine", preco: 529.90 }
        ],
        "255/35 ZR19": [
            { marca: "Denali", linha: "96Y XL Golden Eagle +", preco: 499.90 }
        ],
        "255/45 R19": [
            { marca: "Denali", linha: "104V XL Golden Eagle +", preco: 499.90 }
        ],
        "275/40 R19": [
            { marca: "Denali", linha: "101Y Peregrine", preco: 599.90 }
        ],

        // ARO 20
        "225/35 ZR20": [
            { marca: "Denali", linha: "90W XL Peregrine", preco: 399.90 }
        ],
        "245/35 ZR20": [
            { marca: "Denali", linha: "95W XL Peregrine", preco: 499.90 }
        ],
        "245/40 R20": [
            { marca: "Denali", linha: "99W XL Peregrine", preco: 499.90 }
        ],
        "245/45 R20": [
            { marca: "Denali", linha: "103W XL Peregrine SUV", preco: 499.90 }
        ],
        "245/50 R20": [
            { marca: "Denali", linha: "102W Peregrine SUV", preco: 579.90 }
        ],
        "255/45 R20": [
            { marca: "Denali", linha: "105W XL Golden Eagle", preco: 529.90 }
        ],
        "265/50 R20": [
            { marca: "Denali", linha: "111W XL Peregrine SUV", preco: 629.90 },
            { marca: "Denali", linha: "111T XL Wolverine WV11 A/T", preco: 659.90 }
        ],
        "275/40 R20": [
            { marca: "Denali", linha: "106W XL Peregrine SUV", preco: 589.90 }
        ],
        "315/35 R20": [
            { marca: "Denali", linha: "110W XL Peregrine SUV", preco: 699.90 }
        ],

        // ARO 21
        "275/45 R21": [
            { marca: "Denali", linha: "110Y XL Peregrine SUV", preco: 749.90 }
        ],
        "295/35 R21": [
            { marca: "Denali", linha: "107V XL Peregrine SUV", preco: 669.90 }
        ],

        // ARO 22
        "265/35 R22": [
            { marca: "Denali", linha: "102W XL Peregrine SUV", preco: 569.90 }
        ],
        "265/40 R22": [
            { marca: "Denali", linha: "106W XL Peregrine SUV", preco: 699.90 }
        ],
        "275/40 R22": [
            { marca: "Denali", linha: "107Y XL Peregrine SUV", preco: 729.90 }
        ],
        "285/35 R22": [
            { marca: "Denali", linha: "106W XL Peregrine SUV", preco: 669.90 }
        ],
        "285/40 R22": [
            { marca: "Denali", linha: "110W XL Peregrine SUV", preco: 699.90 }
        ],
        "315/30 R22": [
            { marca: "Denali", linha: "107W XL Peregrine SUV", preco: 749.90 }
        ]
    };

    const catalogoRodas = {
        "Roda Aro 14 Black": {
            categoria: "Rodas",
            nome: "Roda Esportiva Aro 14 Black",
            marca: "Global Tech Web",
            aro: "Aro 14",
            tamanho: "14 polegadas",
            especificacoes: "Liga Leve Diamantada/Preto Fosco",
            engate: "Padrão Universal 4 furos",
            preco: 449.90
        },
        "Roda Aro 15 Sport": {
            categoria: "Rodas",
            nome: "Roda Esportiva Aro 15 Sport",
            marca: "Global Tech Web",
            aro: "Aro 15",
            tamanho: "15 polegadas",
            especificacoes: "Liga Leve Esportiva Design V",
            engate: "Padrão Universal 4/5 furos",
            preco: 529.90
        },
        "Roda Aro 16 Turbo": {
            categoria: "Rodas",
            nome: "Roda Esportiva Aro 16 Turbo",
            marca: "Global Tech Web",
            aro: "Aro 16",
            tamanho: "16 polegadas",
            especificacoes: "Liga Leve Aerodinâmica",
            engate: "Padrão Esportivo Reforçado",
            preco: 619.90
        },
        "Roda Aro 17 GT": {
            categoria: "Rodas",
            nome: "Roda Esportiva Aro 17 GT",
            marca: "Global Tech Web",
            aro: "Aro 17",
            tamanho: "17 polegadas",
            especificacoes: "Liga Leve Grafite Acetinado",
            engate: "Padrão 5 furos",
            preco: 689.90
        }
    };

    // Renderização responsiva: 1 card por seção no celular (<= 768px) e até 4 no desktop
    const fotosPneus = [
        "./assets/img/aro13-70-1.webp",
        "./assets/img/aro13-70-2.webp",
        "./assets/img/aro13-75-3.webp",
        "./assets/img/aro13-70-4.webp",
        "./assets/img/conj-pneus.png",
        "./assets/img/conjunto-pneus.webp"
    ];

    function obterMaxVisiveisPorLinha() {
        return window.innerWidth <= 768 ? 1 : 4;
    }

    function extrairAro(medida) {
        const match = medida.match(/(R?\d{2})$/i);
        return match ? match[1] : '';
    }

    function classificarLinha(linha) {
        const l = linha.toLowerCase();
        if (l.includes('wolverine')) return 'wolverine';
        if (l.includes('peregrine')) return 'peregrine';
        return 'golden';
    }

    function montarItensPorLinha() {
        const grupos = { golden: [], wolverine: [], peregrine: [] };
        let idxFoto = 0;

        Object.entries(catalogoMarcas).forEach(([medida, opcoes]) => {
            const aro = extrairAro(medida);
            const aroLabel = aro.startsWith('R') ? `Aro ${aro.slice(1)}` : `Aro ${aro}`;

            opcoes.forEach((op) => {
                const grupoKey = classificarLinha(op.linha);
                const img = fotosPneus[idxFoto % fotosPneus.length];
                idxFoto += 1;

                grupos[grupoKey].push({
                    medida,
                    aro,
                    aroLabel,
                    marca: op.marca,
                    linha: op.linha,
                    preco: op.preco,
                    img
                });
            });
        });

        return grupos;
    }

    function criarCardPneuHTML(item, grupoKey) {
        const nomeCompleto = `${item.medida} (${item.marca} - ${item.linha})`;
        const parcela = (item.preco / 6).toFixed(2).replace('.', ',');
        const precoFormatado = item.preco.toFixed(2).replace('.', ',');

        const selo = grupoKey === 'golden'
            ? (item.linha.includes('+') ? 'Alta Performance' : 'Asfalto & Precisão')
            : grupoKey === 'wolverine'
            ? 'All-Terrain'
            : (item.linha.includes('SUV') ? 'SUV Sport' : 'Perfil Esportivo');

        const desc = grupoKey === 'golden'
            ? `Modelo ${item.linha}. Estabilidade, aderência e excelente rendimento quilométrico.`
            : grupoKey === 'wolverine'
            ? `Modelo ${item.linha}. Tração reforçada para asfalto, chuva, estrada de terra e carga.`
            : `Modelo ${item.linha}. Resposta firme em curvas, visual esportivo e alta durabilidade.`;

        return `
            <div class="product-card" data-aro="${item.aro}">
                <span class="badge-card-promo">${selo}</span>
                <div class="product-img-wrapper">
                    <img src="${item.img}" alt="Pneu ${nomeCompleto}" class="product-img">
                </div>
                <div class="product-info">
                    <span class="product-category">${item.marca} • ${item.aroLabel}</span>
                    <h3 class="product-title">${item.medida}</h3>
                    <p class="product-desc">${desc}</p>
                    <div class="product-price-box">
                        <small>Linha: ${item.linha}</small>
                        <div class="price">R$ ${precoFormatado}</div>
                        <span class="installment">em até 6x de R$ ${parcela} sem juros</span>
                    </div>
                    <button type="button" class="btn-card-buy" onclick="abrirDetalhesProduto('Pneus', '${nomeCompleto.replace(/'/g, "\\'")}', ${item.preco}, '${item.aroLabel}', '${item.medida}', 'Linha ${item.linha} • Certificado INMETRO', 'Compatível com a medida ${item.medida}', '${item.marca}')">
                        <i class="fa-solid fa-circle-info"></i> Ver Detalhes
                    </button>
                </div>
            </div>
        `;
    }

    const gruposPneus = montarItensPorLinha();

    const estadoSecoes = {
        gridGoldenEagle: {
            itens: gruposPneus.golden,
            grupoKey: 'golden',
            shellId: 'shellGoldenEagle',
            filterVal: 'R15',
            startIndex: 0
        },
        gridWolverineAT: {
            itens: gruposPneus.wolverine,
            grupoKey: 'wolverine',
            shellId: 'shellWolverineAT',
            filterVal: 'R16',
            startIndex: 0
        },
        gridPeregrine: {
            itens: gruposPneus.peregrine,
            grupoKey: 'peregrine',
            shellId: 'shellPeregrine',
            filterVal: '20',
            startIndex: 0
        }
    };

    function obterFiltradosSecao(estado) {
        return estado.itens.filter(item =>
            item.aro === estado.filterVal || item.aro.endsWith(estado.filterVal)
        );
    }

    function renderizarLinhaComSeta(gridId) {
        const estado = estadoSecoes[gridId];
        const grid = document.getElementById(gridId);
        const shell = estado ? document.getElementById(estado.shellId) : null;
        if (!estado || !grid || !shell) return;

        const maxVisiveis = obterMaxVisiveisPorLinha();
        const filtrados = obterFiltradosSecao(estado);
        const total = filtrados.length;

        if (estado.startIndex >= total) {
            estado.startIndex = 0;
        }
        if (estado.startIndex < 0) {
            estado.startIndex = Math.max(0, total - maxVisiveis);
        }

        const visiveis = total > maxVisiveis
            ? filtrados.slice(estado.startIndex, estado.startIndex + maxVisiveis)
            : filtrados;

        grid.innerHTML = visiveis.map(it => criarCardPneuHTML(it, estado.grupoKey)).join('');

        shell.querySelectorAll('.row-side-arrow, .mobile-slide-counter').forEach(el => el.remove());

        if (total > maxVisiveis) {
            if (estado.startIndex > 0) {
                const btnLeft = document.createElement('button');
                btnLeft.type = 'button';
                btnLeft.className = 'row-side-arrow arrow-left';
                btnLeft.setAttribute('aria-label', 'Ver pneu anterior');
                btnLeft.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
                btnLeft.addEventListener('click', () => {
                    estado.startIndex = Math.max(0, estado.startIndex - maxVisiveis);
                    renderizarLinhaComSeta(gridId);
                });
                shell.appendChild(btnLeft);
            }

            const btnRight = document.createElement('button');
            btnRight.type = 'button';
            btnRight.className = 'row-side-arrow arrow-right';
            btnRight.setAttribute('aria-label', 'Ver próximo pneu');
            btnRight.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
            btnRight.addEventListener('click', () => {
                const proximo = estado.startIndex + maxVisiveis;
                estado.startIndex = proximo < total ? proximo : 0;
                renderizarLinhaComSeta(gridId);
            });
            shell.appendChild(btnRight);

            if (maxVisiveis === 1) {
                const badgeContador = document.createElement('span');
                badgeContador.className = 'mobile-slide-counter';
                badgeContador.textContent = `${estado.startIndex + 1} / ${total}`;
                shell.appendChild(badgeContador);
            }
        }
    }

    // Carrossel Mobile (1 card por vez) também na seção de Rodas Esportivas
    const rodasSection = document.getElementById('rodas');
    const rodasGrid = rodasSection ? rodasSection.querySelector('.products-grid.single-row-grid') : null;
    const rodasCards = rodasGrid ? Array.from(rodasGrid.querySelectorAll('.product-card')) : [];
    let rodaMobileIndex = 0;

    function atualizarCarrosselRodasMobile() {
        if (!rodasGrid || rodasCards.length === 0) return;

        const isMobile = window.innerWidth <= 768;
        let shellRodas = rodasGrid.parentElement;

        if (!shellRodas.classList.contains('carousel-row-shell')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'carousel-row-shell';
            rodasGrid.parentNode.insertBefore(wrapper, rodasGrid);
            wrapper.appendChild(rodasGrid);
            shellRodas = wrapper;
        }

        shellRodas.querySelectorAll('.row-side-arrow, .mobile-slide-counter').forEach(el => el.remove());

        if (!isMobile) {
            rodasCards.forEach(card => {
                card.style.display = 'flex';
            });
            return;
        }

        if (rodaMobileIndex >= rodasCards.length) rodaMobileIndex = 0;
        if (rodaMobileIndex < 0) rodaMobileIndex = rodasCards.length - 1;

        rodasCards.forEach((card, idx) => {
            card.style.display = idx === rodaMobileIndex ? 'flex' : 'none';
        });

        if (rodasCards.length > 1) {
            if (rodaMobileIndex > 0) {
                const btnLeft = document.createElement('button');
                btnLeft.type = 'button';
                btnLeft.className = 'row-side-arrow arrow-left';
                btnLeft.setAttribute('aria-label', 'Ver roda anterior');
                btnLeft.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
                btnLeft.addEventListener('click', () => {
                    rodaMobileIndex = Math.max(0, rodaMobileIndex - 1);
                    atualizarCarrosselRodasMobile();
                });
                shellRodas.appendChild(btnLeft);
            }

            const btnRight = document.createElement('button');
            btnRight.type = 'button';
            btnRight.className = 'row-side-arrow arrow-right';
            btnRight.setAttribute('aria-label', 'Ver próxima roda');
            btnRight.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
            btnRight.addEventListener('click', () => {
                rodaMobileIndex = (rodaMobileIndex + 1) % rodasCards.length;
                atualizarCarrosselRodasMobile();
            });
            shellRodas.appendChild(btnRight);

            const badgeContador = document.createElement('span');
            badgeContador.className = 'mobile-slide-counter';
            badgeContador.textContent = `${rodaMobileIndex + 1} / ${rodasCards.length}`;
            shellRodas.appendChild(badgeContador);
        }
    }

    atualizarCarrosselRodasMobile();

    let lastIsMobile = window.innerWidth <= 768;
    window.addEventListener('resize', () => {
        const currentIsMobile = window.innerWidth <= 768;
        if (currentIsMobile !== lastIsMobile) {
            lastIsMobile = currentIsMobile;
            Object.keys(estadoSecoes).forEach(gridId => {
                estadoSecoes[gridId].startIndex = 0;
                renderizarLinhaComSeta(gridId);
            });
            rodaMobileIndex = 0;
            atualizarCarrosselRodasMobile();
        }
    });

    document.querySelectorAll('.aro-filter-pills').forEach(pillGroup => {
        const targetGridId = pillGroup.getAttribute('data-target-grid');
        const pills = pillGroup.querySelectorAll('.aro-pill');
        const activePill = pillGroup.querySelector('.aro-pill.active') || pills[0];

        if (activePill && estadoSecoes[targetGridId]) {
            estadoSecoes[targetGridId].filterVal = activePill.getAttribute('data-aro-filter');
            estadoSecoes[targetGridId].startIndex = 0;
            renderizarLinhaComSeta(targetGridId);
        }

        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                pills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                if (estadoSecoes[targetGridId]) {
                    estadoSecoes[targetGridId].filterVal = pill.getAttribute('data-aro-filter');
                    estadoSecoes[targetGridId].startIndex = 0;
                    renderizarLinhaComSeta(targetGridId);
                }
            });
        });
    });

    // 3. Seletor Rápido: Categoria (Pneus ou Rodas) + Menu Cascata com Clique Direto no Aro no Mobile
    const categoriaProdutoSelect = document.getElementById('categoriaProduto');
    const labelMedidaSeletor = document.getElementById('labelMedidaSeletor');
    const selectorWrapper = document.querySelector('.selector-dropdown-wrapper');
    const selectTrigger = document.getElementById('selectAroTrigger');
    const selectedAroText = document.getElementById('selectedAroText');
    const medidaPneuInput = document.getElementById('medidaPneu');
    const arosMegaMenu = document.getElementById('arosMegaMenu');
    const rodasMegaMenu = document.getElementById('rodasMegaMenu');
    const aroHeaders = document.querySelectorAll('.aro-header');
    const medidaOptions = document.querySelectorAll('.medida-option:not(.roda-option)');
    const rodaOptions = document.querySelectorAll('.roda-option');

    const brandsModalOverlay = document.getElementById('brandsModalOverlay');
    const closeBrandsModal = document.getElementById('closeBrandsModal');
    const closeBrandsFooter = document.getElementById('closeBrandsFooter');
    const modalMedidaTitle = document.getElementById('modalMedidaTitle');
    const brandsCardsContainer = document.getElementById('brandsCardsContainer');

    function fecharTodosArosAbertos() {
        document.querySelectorAll('.aro-item-group.open').forEach(grupo => {
            grupo.classList.remove('open');
        });
    }

    // Abre as medidas imediatamente ao tocar/clicar no cabeçalho do Aro (ideal para celular)
    aroHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            e.stopPropagation();
            const grupoAtual = header.parentElement;
            const jaEstavaAberto = grupoAtual.classList.contains('open');

            fecharTodosArosAbertos();
            if (!jaEstavaAberto) {
                grupoAtual.classList.add('open');
            }
        });
    });

    function sincronizarMenuPorCategoria() {
        const cat = categoriaProdutoSelect ? categoriaProdutoSelect.value : 'Pneus';
        const qtdPneuSelect = document.getElementById('qtdPneu');
        if (medidaPneuInput) medidaPneuInput.value = '';
        if (qtdPneuSelect) qtdPneuSelect.value = '1';
        fecharTodosArosAbertos();

        if (cat === 'Rodas') {
            if (labelMedidaSeletor) labelMedidaSeletor.textContent = 'Aro / Modelo de Roda / Preço Unitário:';
            if (selectedAroText) selectedAroText.textContent = 'Selecione o Aro e Roda...';
            if (arosMegaMenu) arosMegaMenu.classList.remove('menu-ativo');
            if (rodasMegaMenu) rodasMegaMenu.classList.add('menu-ativo');
        } else {
            if (labelMedidaSeletor) labelMedidaSeletor.textContent = 'Medida / Aro / Preço Unitário:';
            if (selectedAroText) selectedAroText.textContent = 'Selecione o Aro e Medida...';
            if (rodasMegaMenu) rodasMegaMenu.classList.remove('menu-ativo');
            if (arosMegaMenu) arosMegaMenu.classList.add('menu-ativo');
        }
    }

    sincronizarMenuPorCategoria();

    if (categoriaProdutoSelect) {
        categoriaProdutoSelect.addEventListener('change', () => {
            sincronizarMenuPorCategoria();
        });
    }

    if (selectTrigger && selectorWrapper) {
        selectTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const vaiAbrir = !selectorWrapper.classList.contains('active');
            if (vaiAbrir) {
                fecharTodosArosAbertos();
            }
            selectorWrapper.classList.toggle('active');
        });

        document.addEventListener('click', () => {
            selectorWrapper.classList.remove('active');
            fecharTodosArosAbertos();
        });
    }

    medidaOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            selectorWrapper.classList.remove('active');
            fecharTodosArosAbertos();

            const medidaEscolhida = option.getAttribute('data-medida');
            if (selectedAroText) selectedAroText.textContent = medidaEscolhida;
            abrirModalMarcas(medidaEscolhida);
        });
    });

    rodaOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            selectorWrapper.classList.remove('active');
            fecharTodosArosAbertos();

            const rodaKey = option.getAttribute('data-roda-key');
            const roda = catalogoRodas[rodaKey];
            if (!roda) return;

            if (medidaPneuInput) {
                medidaPneuInput.value = `${roda.nome}|${roda.preco}`;
            }
            if (selectedAroText) {
                selectedAroText.textContent = `${roda.nome} - R$ ${roda.preco.toFixed(2).replace('.', ',')}`;
            }

            abrirDetalhesProduto(
                'Rodas',
                roda.nome,
                roda.preco,
                roda.aro,
                roda.tamanho,
                roda.especificacoes,
                roda.engate,
                roda.marca
            );
        });
    });

    function abrirModalMarcas(medida) {
        if (!modalMedidaTitle || !brandsCardsContainer) return;

        const marcasDisponiveis = catalogoMarcas[medida];
        if (!marcasDisponiveis || marcasDisponiveis.length === 0) return;

        modalMedidaTitle.textContent = medida;
        brandsCardsContainer.innerHTML = '';

        const primeira = marcasDisponiveis[0];
        if (medidaPneuInput) {
            medidaPneuInput.value = `${medida} (${primeira.marca} - ${primeira.linha})|${primeira.preco}`;
        }
        if (selectedAroText) {
            selectedAroText.textContent = `${medida} • ${primeira.marca} - R$ ${primeira.preco.toFixed(2).replace('.', ',')}`;
        }

        const aroLabel = medida.includes(' ') ? `Aro ${medida.split(' ')[1]}` : medida;

        marcasDisponiveis.forEach(item => {
            brandsCardsContainer.innerHTML += `
                <div class="brand-card-item">
                    <div class="brand-card-top">
                        <span>Disponível em Estoque</span>
                        <h4>${item.marca}</h4>
                        <p>Linha: ${item.linha} • ${aroLabel}</p>
                    </div>
                    <div class="brand-price-box">
                        <small>Valor Unitário</small>
                        <div class="price">R$ ${item.preco.toFixed(2).replace('.', ',')}</div>
                    </div>
                    <div class="brand-card-actions">
                        <button type="button" class="btn-add-brand-cart" onclick="selecionarMarcaNoSeletor('${medida}', '${item.marca}', '${item.linha}', ${item.preco}); abrirDetalhesProduto('Pneus', '${medida} (${item.marca} - ${item.linha})', ${item.preco}, '${aroLabel}', '${medida}', 'Linha ${item.linha} - Certificado INMETRO', 'Compatível com a medida ${medida}', '${item.marca}')">
                            <i class="fa-solid fa-circle-info"></i> Ver Detalhes & Comprar
                        </button>
                    </div>
                </div>
            `;
        });

        brandsModalOverlay.classList.add('active');
    }

    window.selecionarMarcaNoSeletor = function(medida, marca, linha, preco) {
        if (medidaPneuInput) {
            medidaPneuInput.value = `${medida} (${marca} - ${linha})|${preco}`;
        }
        if (selectedAroText) {
            selectedAroText.textContent = `${medida} • ${marca} - R$ ${preco.toFixed(2).replace('.', ',')}`;
        }
    };

    if (closeBrandsModal) closeBrandsModal.addEventListener('click', () => brandsModalOverlay.classList.remove('active'));
    if (closeBrandsFooter) closeBrandsFooter.addEventListener('click', () => brandsModalOverlay.classList.remove('active'));

    // 4. Controle da Sub-tela Lateral (Direita -> Esquerda) de Informações Detalhadas
    const productDetailsModal = document.getElementById('productDetailsModal');
    const closeDetailsModal = document.getElementById('closeDetailsModal');
    const detailsContinueShopping = document.getElementById('detailsContinueShopping');
    const detailsProceedCheckout = document.getElementById('detailsProceedCheckout');
    const addToCartBtn = document.getElementById('addToCartBtn');

    let produtoAtualTemp = null;

    function fecharDetalhesProduto() {
        if (productDetailsModal) {
            productDetailsModal.classList.remove('active');
        }
    }

    window.abrirDetalhesProduto = function(categoria, nomeProd, preco, aro, tamanho, especificacoes, engate, marca) {
        produtoAtualTemp = {
            categoria: categoria,
            medida: nomeProd,
            precoUnitario: preco
        };

        document.getElementById('detProdNome').textContent = nomeProd;
        document.getElementById('detProdMarca').textContent = marca;
        document.getElementById('detProdAro').textContent = aro;
        document.getElementById('detProdTamanho').textContent = tamanho;
        document.getElementById('detProdEspecificacoes').textContent = especificacoes;
        document.getElementById('detProdEngate').textContent = engate;
        document.getElementById('detProdValor').textContent = `R$ ${preco.toFixed(2).replace('.', ',')}`;

        if (brandsModalOverlay) brandsModalOverlay.classList.remove('active');
        if (cartModal) cartModal.classList.remove('active');
        if (productDetailsModal) productDetailsModal.classList.add('active');
    };

    if (closeDetailsModal) closeDetailsModal.addEventListener('click', fecharDetalhesProduto);
    if (detailsContinueShopping) detailsContinueShopping.addEventListener('click', fecharDetalhesProduto);

    if (productDetailsModal) {
        productDetailsModal.addEventListener('click', (e) => {
            if (e.target === productDetailsModal) {
                fecharDetalhesProduto();
            }
        });
    }

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const categoriaSelecionada = categoriaProdutoSelect ? categoriaProdutoSelect.value : 'Pneus';
            const medidaVal = medidaPneuInput ? medidaPneuInput.value : '';

            if (!medidaVal) {
                alert(
                    categoriaSelecionada === 'Rodas'
                        ? 'Por favor, selecione primeiro o Aro e o modelo de Roda desejado!'
                        : 'Por favor, selecione primeiro o Aro e a Medida desejada!'
                );
                sincronizarMenuPorCategoria();
                if (selectorWrapper) selectorWrapper.classList.add('active');
                return;
            }

            const quantidade = parseInt(document.getElementById('qtdPneu').value, 10) || 1;
            const [medidaText, precoUnitarioStr] = medidaVal.split('|');
            const precoUnitario = parseFloat(precoUnitarioStr);

            const valorTotalItem = precoUnitario * quantidade;
            cart.push({
                id: Date.now() + Math.random(),
                categoria: categoriaSelecionada,
                medida: medidaText,
                quantidade: quantidade,
                precoUnitario: precoUnitario,
                total: valorTotalItem
            });

            updateCartUI();
            abrirSubtelaCarrinho();
        });
    }

    if (detailsProceedCheckout) {
        detailsProceedCheckout.addEventListener('click', () => {
            if (produtoAtualTemp) {
                const quantidade = 1;
                const valorTotalItem = produtoAtualTemp.precoUnitario * quantidade;

                cart.push({
                    id: Date.now() + Math.random(),
                    categoria: produtoAtualTemp.categoria,
                    medida: produtoAtualTemp.medida,
                    quantidade: quantidade,
                    precoUnitario: produtoAtualTemp.precoUnitario,
                    total: valorTotalItem
                });

                updateCartUI();
                fecharDetalhesProduto();
                abrirSubtelaCarrinho();
            }
        });
    }

    // 5. Lógica da Sub-tela Lateral (Direita -> Esquerda) de Finalização / Carrinho & Checkout Mercado Pago
    let cart = [];
    const cartCountElem = document.getElementById('cartCount');
    const cartModal = document.getElementById('cartModal');
    const cartTrigger = document.getElementById('cartTrigger');
    const closeModal = document.getElementById('closeModal');
    const continueShopping = document.getElementById('continueShopping');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const tipoRetiradaLoja = document.getElementById('tipoRetiradaLoja');
    const tipoEntregaEndereco = document.getElementById('tipoEntregaEndereco');
    const addressSection = document.getElementById('addressSection');

    function abrirSubtelaCarrinho() {
        fecharDetalhesProduto();
        if (cartModal) {
            cartModal.classList.add('active');
        }
    }

    function fecharSubtelaCarrinho() {
        if (cartModal) {
            cartModal.classList.remove('active');
        }
    }

    if (tipoRetiradaLoja && tipoEntregaEndereco && addressSection) {
        tipoRetiradaLoja.addEventListener('change', () => {
            if (tipoRetiradaLoja.checked) {
                addressSection.style.display = 'none';
            }
        });
        tipoEntregaEndereco.addEventListener('change', () => {
            if (tipoEntregaEndereco.checked) {
                addressSection.style.display = 'block';
            }
        });
    }

    if (cartTrigger) {
        cartTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            abrirSubtelaCarrinho();
        });
    }

    if (closeModal) closeModal.addEventListener('click', fecharSubtelaCarrinho);
    if (continueShopping) continueShopping.addEventListener('click', fecharSubtelaCarrinho);

    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                fecharSubtelaCarrinho();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (cartModal && cartModal.classList.contains('active')) {
                fecharSubtelaCarrinho();
            } else if (productDetailsModal && productDetailsModal.classList.contains('active')) {
                fecharDetalhesProduto();
            }
        }
    });

    window.removerItemCarrinho = function(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    };

    function updateCartUI() {
        const totalItens = cart.reduce((acc, item) => acc + item.quantidade, 0);
        if (cartCountElem) cartCountElem.textContent = totalItens;

        if (!cartItemsList) return;

        if (cart.length === 0) {
            cartItemsList.innerHTML = `<p class="empty-cart-msg">Nenhum produto selecionado.</p>`;
            if (cartTotalPrice) cartTotalPrice.textContent = 'R$ 0,00';
            return;
        }

        let totalGeral = 0;
        cartItemsList.innerHTML = '';

        cart.forEach((item) => {
            totalGeral += item.total;
            cartItemsList.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>Item: ${item.medida} (${item.categoria})</h4>
                        <span>${item.quantidade}x R$ ${item.precoUnitario.toFixed(2).replace('.', ',')} = <strong>R$ ${item.total.toFixed(2).replace('.', ',')}</strong></span>
                    </div>
                    <button type="button" class="btn-remove-item" onclick="removerItemCarrinho(${item.id})" title="Remover item">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        });

        if (cartTotalPrice) cartTotalPrice.textContent = `R$ ${totalGeral.toFixed(2).replace('.', ',')}`;
    }

    // 6. Busca rápida no topo
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    function executarBusca() {
        if (!searchInput) return;
        const termo = searchInput.value.trim().toLowerCase();

        if (termo === '') {
            Object.keys(estadoSecoes).forEach(gridId => renderizarLinhaComSeta(gridId));
            atualizarCarrosselRodasMobile();
            return;
        }

        const medidaEncontrada = Object.keys(catalogoMarcas).find(med => med.toLowerCase().includes(termo) && termo.length >= 4);
        if (medidaEncontrada) {
            abrirModalMarcas(medidaEncontrada);
            return;
        }

        const cards = document.querySelectorAll('.product-card');
        cards.forEach(card => {
            const texto = card.textContent.toLowerCase();
            card.style.display = texto.includes(termo) ? 'flex' : 'none';
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const termo = searchInput.value.trim().toLowerCase();
            if (termo === '') {
                Object.keys(estadoSecoes).forEach(gridId => renderizarLinhaComSeta(gridId));
                atualizarCarrosselRodasMobile();
                return;
            }
            const cards = document.querySelectorAll('.product-card');
            cards.forEach(card => {
                const texto = card.textContent.toLowerCase();
                card.style.display = texto.includes(termo) ? 'flex' : 'none';
            });
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                executarBusca();
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', executarBusca);
    }

    // 7. Direcionamento para o Checkout do Mercado Pago
    const MERCADO_PAGO_CHECKOUT_URL = "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=SEU_PREF_ID_AQUI";

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Seu carrinho está vazio!');
                return;
            }

            const formaRecebimentoEl = document.querySelector('input[name="deliveryMethod"]:checked');
            const formaRecebimento = formaRecebimentoEl ? formaRecebimentoEl.value : 'Retirar na Loja';

            if (formaRecebimento === "Receber em Endereço") {
                const rua = document.getElementById('endRua').value.trim();
                const numero = document.getElementById('endNumero').value.trim();
                const bairro = document.getElementById('endBairro').value.trim();
                const cidade = document.getElementById('endCidade').value.trim();

                if (!rua || !numero || !bairro || !cidade) {
                    alert('Por favor, preencha todos os campos do endereço de recebimento!');
                    document.getElementById('endRua').focus();
                    return;
                }
            }

            const totalGeral = cart.reduce((acc, item) => acc + item.total, 0);
            const resumoPedido = {
                itens: cart,
                recebimento: formaRecebimento,
                total: totalGeral
            };

            try {
                sessionStorage.setItem('leoPneusPedidoMercadoPago', JSON.stringify(resumoPedido));
            } catch (err) {
                console.warn('Não foi possível salvar o resumo na sessão:', err);
            }

            window.location.href = MERCADO_PAGO_CHECKOUT_URL;
        });
    }
});
