
/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.1.1 - IDADE DOS FILHOTES
===================================== */

(function () {

    "use strict";

    // Data de nascimento dos seis filhotes

    const nascimento = {
        ano: 2026,
        mes: 11,
        dia: 25
    };

    // Quantidade de milissegundos em um dia

    const MS_POR_DIA = 86400000;

    // Calcular os dias de vida

    function calcularDiasDeVida() {

        const hoje = new Date();

        const dataAtual = Date.UTC(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        );

        const dataNascimento = Date.UTC(
            nascimento.ano,
            nascimento.mes - 1,
            nascimento.dia
        );

        const diferenca = dataAtual - dataNascimento;

        return Math.max(
            0,
            Math.floor(diferenca / MS_POR_DIA)
        );
    }

    // Atualizar o contador na pagina

    function atualizarIdadeFilhotes() {

        const contador = document.getElementById(
            "idadeFilhotes"
        );

        if (!contador) return;

        const dias = calcularDiasDeVida();

        contador.textContent = dias;
    }

    // Inicializar o contador

    function iniciarContador() {

        atualizarIdadeFilhotes();

        // Atualizar a cada minuto

        setInterval(atualizarIdadeFilhotes, 60000);

        // Atualizar ao retornar para a pagina

        document.addEventListener(
            "visibilitychange",
            function () {

                if (!document.hidden) {
                    atualizarIdadeFilhotes();
                }

            }
        );

        console.log(
            "🐾 Reino Felino - Contador de idade iniciado."
        );

    }

    // Aguardar o carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarContador
        );

    } else {

        iniciarContador();

    }

})();


/* =====================================
   ETAPA 3.1.2 - PAINEL DE CRESCIMENTO
===================================== */

(function () {

    "use strict";

    const nascimento = Date.UTC(2026, 10, 25);
    const aniversario = Date.UTC(2027, 10, 25);
    const MS_DIA = 86400000;

    function atualizarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor;
        }

    }

    function atualizarPainelCrescimento() {

        const hoje = new Date();

        const dataAtual = Date.UTC(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        );

        // Dias de vida

        const dias = Math.max(
            0,
            Math.floor(
                (dataAtual - nascimento) / MS_DIA
            )
        );

        // Semanas completas

        const semanas = Math.floor(dias / 7);

        // Meses completos de calendario

        let meses =
            (hoje.getFullYear() - 2026) * 12
            + hoje.getMonth() - 10;

        if (hoje.getDate() < 25) {
            meses--;
        }

        meses = Math.max(0, meses);

        // Dias para o primeiro aniversario

        const diasRestantes = Math.max(
            0,
            Math.ceil(
                (aniversario - dataAtual) / MS_DIA
            )
        );

        // Progresso ate o primeiro aniversario

        const totalDias =
            (aniversario - nascimento) / MS_DIA;

        const percentual = Math.min(
            100,
            (dias / totalDias) * 100
        );

        // Atualizar os numeros

        atualizarTexto("growthDays", dias);
        atualizarTexto("growthWeeks", semanas);
        atualizarTexto("growthMonths", meses);
        atualizarTexto("growthBirthday", diasRestantes);

        atualizarTexto(
            "growthPercentage",
            percentual.toLocaleString("pt-BR", {
                maximumFractionDigits: 1
            }) + "%"
        );

        // Atualizar a barra de progresso

        const barra = document.getElementById(
            "growthProgressBar"
        );

        if (barra) {
            barra.style.width = percentual + "%";
        }

        const progresso = document.getElementById(
            "growthProgress"
        );

        if (progresso) {

            progresso.setAttribute(
                "aria-valuenow",
                percentual.toFixed(1)
            );

        }

        // Mensagem especial de aniversario

        if (dataAtual === aniversario) {

            atualizarTexto(
                "growthMessage",
                "Hoje nossos pequenos tesouros completam 1 aninho!"
            );

        } else if (dataAtual > aniversario) {

            atualizarTexto(
                "growthMessage",
                "Nosso primeiro aniversário já virou uma linda memória!"
            );

        }

    }

    function iniciarPainelCrescimento() {

        if (!document.getElementById("growthDays")) {
            return;
        }

        atualizarPainelCrescimento();

        setInterval(
            atualizarPainelCrescimento,
            60000
        );

        document.addEventListener(
            "visibilitychange",
            function () {

                if (!document.hidden) {
                    atualizarPainelCrescimento();
                }

            }
        );

        console.log(
            "🐾 Reino Felino - Painel de crescimento iniciado."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarPainelCrescimento
        );

    } else {

        iniciarPainelCrescimento();

    }

})();


/* =====================================
   ETAPA 3.1.3 - GRANDES CONQUISTAS
===================================== */

(function () {

    "use strict";

    // Banco inicial de conquistas

    const conquistas = [

        {
            id: "nascimento",
            titulo: "Chegada ao mundo",
            imagem: "img/icones/patinhas.png",
            data: "25/11/2026",
            concluida: true
        },

        {
            id: "olhinhos",
            titulo: "Primeiros olhinhos abertos",
            emoji: "👀",
            data: null,
            concluida: true
        },

        {
            id: "passinhos",
            titulo: "Primeiros passinhos",
            imagem: "img/icones/borboleta.png",
            data: null,
            concluida: true
        },

        {
            id: "dentinhos",
            titulo: "Primeiros dentinhos",
            emoji: "🦷",
            data: null,
            concluida: false
        },

        {
            id: "brincadeiras",
            titulo: "Primeiras brincadeiras",
            emoji: "🧶",
            data: null,
            concluida: false
        },

        {
            id: "comidinha",
            titulo: "Primeira comidinha",
            emoji: "🍽️",
            data: null,
            concluida: false
        },

        {
            id: "exploracao",
            titulo: "Explorando fora do ninho",
            imagem: "img/icones/flor.png",
            data: null,
            concluida: false
        },

        {
            id: "miados",
            titulo: "Primeiros miados intensos",
            emoji: "🐱",
            data: null,
            concluida: false
        },

        {
            id: "primeiroMes",
            titulo: "Primeiro mês de vida",
            imagem: "img/icones/coracao.png",
            dataPrevista: "25/12/2026",
            dataAutomatica: [2026, 11, 25],
            concluida: false
        },

        {
            id: "aniversario",
            titulo: "Primeiro aniversário",
            imagem: "img/icones/coroa.png",
            dataPrevista: "25/11/2027",
            dataAutomatica: [2027, 10, 25],
            concluida: false
        }

    ];

    // Atualizar conquistas de calendario

    function atualizarDatasAutomaticas() {

        const hoje = new Date();

        const dataAtual = Date.UTC(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate()
        );

        conquistas.forEach(conquista => {

            if (!conquista.dataAutomatica) return;

            const dataMarco = Date.UTC(
                ...conquista.dataAutomatica
            );

            conquista.concluida =
                dataAtual >= dataMarco;

            conquista.data = conquista.concluida
                ? conquista.dataPrevista
                : null;

        });

    }

    // Criar cada card

    function criarCard(conquista) {

        const card = document.createElement("article");

        card.className = "milestone-card " +
            (conquista.concluida
                ? "completed"
                : "pending");

        const icone = document.createElement("div");

        icone.className = "milestone-icon";
        icone.setAttribute("aria-hidden", "true");

        if (conquista.imagem) {

            const imagem = document.createElement("img");

            imagem.src = conquista.imagem;
            imagem.alt = "";
            imagem.loading = "lazy";

            icone.appendChild(imagem);

        } else {

            icone.textContent = conquista.emoji;

        }

        const info = document.createElement("div");

        info.className = "milestone-info";

        const titulo = document.createElement("h3");

        titulo.textContent = conquista.titulo;

        const descricao = document.createElement("p");

        if (conquista.concluida) {

            descricao.textContent = conquista.data
                ? "Registrada em " + conquista.data
                : "Já observado — data a registrar";

        } else {

            descricao.textContent = conquista.dataPrevista
                ? "Data prevista: " + conquista.dataPrevista
                : "Aguardando descoberta";

        }

        info.append(titulo, descricao);

        const status = document.createElement("span");

        status.className = "milestone-status";

        status.textContent = conquista.concluida
            ? "✓"
            : "◷";

        status.setAttribute(
            "aria-label",
            conquista.concluida
                ? "Conquista registrada"
                : "Conquista pendente"
        );

        card.append(icone, info, status);

        return card;

    }

    // Atualizar os indicadores

    function atualizarResumo() {

        const total = conquistas.length;

        const concluidas = conquistas.filter(
            conquista => conquista.concluida
        ).length;

        const pendentes = total - concluidas;

        const percentual = Math.round(
            (concluidas / total) * 100
        );

        document.getElementById(
            "milestonesCompleted"
        ).textContent = concluidas;

        document.getElementById(
            "milestonesPending"
        ).textContent = pendentes;

        document.getElementById(
            "milestonesPercentage"
        ).textContent = percentual + "%";

        document.getElementById(
            "milestonesBar"
        ).style.width = percentual + "%";

        document.getElementById(
            "milestonesProgress"
        ).setAttribute(
            "aria-valuenow",
            percentual
        );

    }

    // Renderizar todas as conquistas

    function renderizarConquistas() {

        const grid = document.getElementById(
            "milestonesGrid"
        );

        if (!grid) return;

        atualizarDatasAutomaticas();

        const fragmento =
            document.createDocumentFragment();

        conquistas.forEach(conquista => {

            fragmento.appendChild(
                criarCard(conquista)
            );

        });

        grid.replaceChildren(fragmento);

        atualizarResumo();

    }

    // Inicializar

    function iniciarConquistas() {

        if (!document.getElementById(
            "milestonesGrid"
        )) return;

        renderizarConquistas();

        setInterval(
            renderizarConquistas,
            60000
        );

        document.addEventListener(
            "visibilitychange",
            function () {

                if (!document.hidden) {
                    renderizarConquistas();
                }

            }
        );

        console.log(
            "🐾 Reino Felino - Conquistas inicializadas."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarConquistas
        );

    } else {

        iniciarConquistas();

    }

})();


/* =====================================
   ETAPA 3.2.1 - MENU MOBILE INTERATIVO
===================================== */

(function () {

    "use strict";

    function iniciarMenuMobile() {

        const botaoMenu = document.getElementById(
            "menuToggle"
        );

        const navegacao = document.getElementById(
            "navigation"
        );

        // Verificar se os elementos existem

        if (!botaoMenu || !navegacao) {
            return;
        }

        const telaMobile = window.matchMedia(
            "(max-width: 900px)"
        );

        // Controlar o estado do menu

        function definirEstadoMenu(aberto) {

            botaoMenu.classList.toggle(
                "is-open",
                aberto
            );

            navegacao.classList.toggle(
                "is-open",
                aberto
            );

            botaoMenu.setAttribute(
                "aria-expanded",
                String(aberto)
            );

            botaoMenu.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

        }

        // Comecar com o menu fechado

        definirEstadoMenu(false);

        // Abrir e fechar ao clicar

        botaoMenu.addEventListener(
            "click",
            function () {

                if (!telaMobile.matches) return;

                const aberto =
                    navegacao.classList.contains(
                        "is-open"
                    );

                definirEstadoMenu(!aberto);

            }
        );

        // Fechar ao selecionar um link

        navegacao.querySelectorAll("a").forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        definirEstadoMenu(false);

                    }
                );

            }
        );

        // Fechar ao mudar o tamanho da tela

        telaMobile.addEventListener(
            "change",
            function () {

                definirEstadoMenu(false);

            }
        );

        console.log(
            "🐾 Reino Felino - Menu mobile iniciado."
        );

    }

    // Aguardar o carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarMenuMobile
        );

    } else {

        iniciarMenuMobile();

    }

})();


/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.2.2 - FECHAMENTO INTELIGENTE
===================================== */

(function () {

    "use strict";

    function iniciarFechamentoInteligente() {

        const botaoMenu = document.getElementById(
            "menuToggle"
        );

        const navegacao = document.getElementById(
            "navigation"
        );

        if (!botaoMenu || !navegacao) {
            return;
        }

        const telaMobile = window.matchMedia(
            "(max-width: 900px)"
        );

        // Verificar se o menu esta aberto

        function menuEstaAberto() {

            return telaMobile.matches &&
                navegacao.classList.contains(
                    "is-open"
                );

        }

        // Fechar utilizando a funcao anterior

        function fecharMenu(restaurarFoco = false) {

            if (!menuEstaAberto()) return;

            botaoMenu.click();

            if (restaurarFoco) {

                botaoMenu.focus({
                    preventScroll: true
                });

            }

        }

        // Fechar ao clicar fora do menu

        document.addEventListener(
            "click",
            function (evento) {

                if (!menuEstaAberto()) return;

                const clicouNoMenu =
                    navegacao.contains(evento.target);

                const clicouNoBotao =
                    botaoMenu.contains(evento.target);

                if (!clicouNoMenu && !clicouNoBotao) {

                    fecharMenu();

                }

            }
        );

        // Fechar ao pressionar ESC

        document.addEventListener(
            "keydown",
            function (evento) {

                if (
                    evento.key === "Escape" &&
                    menuEstaAberto()
                ) {

                    evento.preventDefault();

                    fecharMenu(true);

                }

            }
        );

        // Fechar quando o foco sair do menu

        document.addEventListener(
            "focusin",
            function (evento) {

                if (!menuEstaAberto()) return;

                const focoNoMenu =
                    navegacao.contains(evento.target);

                const focoNoBotao =
                    botaoMenu.contains(evento.target);

                if (!focoNoMenu && !focoNoBotao) {

                    fecharMenu();

                }

            }
        );

        console.log(
            "🐾 Reino Felino - Fechamento inteligente iniciado."
        );

    }

    // Aguardar o carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarFechamentoInteligente
        );

    } else {

        iniciarFechamentoInteligente();

    }

})();


/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.2.3 - CABECALHO INTELIGENTE
===================================== */

(function () {

    "use strict";

    function iniciarCabecalhoInteligente() {

        const botaoMenu = document.getElementById(
            "menuToggle"
        );

        const cabecalho =
            botaoMenu?.closest("header") ||
            document.querySelector("header");

        if (!cabecalho) return;

        cabecalho.classList.add(
            "reino-smart-header"
        );

        const LIMITE_ROLAGEM = 50;

        let atualizacaoPendente = false;

        // Atualizar o estado do cabecalho

        function atualizarCabecalho() {

            const rolouPagina =
                window.scrollY > LIMITE_ROLAGEM;

            cabecalho.classList.toggle(
                "is-scrolled",
                rolouPagina
            );

            atualizacaoPendente = false;

        }

        // Otimizar eventos de rolagem

        function aoRolarPagina() {

            if (atualizacaoPendente) return;

            atualizacaoPendente = true;

            window.requestAnimationFrame(
                atualizarCabecalho
            );

        }

        // Monitorar a rolagem

        window.addEventListener(
            "scroll",
            aoRolarPagina,
            { passive: true }
        );

        // Atualizar ao restaurar a pagina

        window.addEventListener(
            "pageshow",
            atualizarCabecalho
        );

        // Definir estado inicial

        atualizarCabecalho();

        console.log(
            "🐾 Reino Felino - Cabecalho inteligente iniciado."
        );

    }

    // Aguardar carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarCabecalhoInteligente
        );

    } else {

        iniciarCabecalhoInteligente();

    }

})();

/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.2.4 - PAGINA ATIVA
===================================== */

(function () {

    "use strict";

    // Identificar o nome da pagina

    function identificarPagina(caminho) {

        const nome = caminho
            .split("/")
            .pop()
            .toLowerCase();

        return nome || "index.html";

    }

    function iniciarPaginaAtiva() {

        const navegacao =
            document.getElementById("navigation");

        if (!navegacao) return;

        const paginaAtual = identificarPagina(
            window.location.pathname
        );

        const links =
            navegacao.querySelectorAll("a[href]");

        links.forEach(function (link) {

            const endereco = new URL(
                link.getAttribute("href"),
                document.baseURI
            );

            const paginaLink = identificarPagina(
                endereco.pathname
            );

            const paginaAtiva =
                endereco.origin === window.location.origin &&
                paginaLink === paginaAtual;

            // Atualizar destaque visual

            link.classList.toggle(
                "active",
                paginaAtiva
            );

            // Atualizar acessibilidade

            if (paginaAtiva) {

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

        console.log(
            "🐾 Reino Felino - Pagina ativa: " +
            paginaAtual
        );

    }

    // Aguardar carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarPaginaAtiva
        );

    } else {

        iniciarPaginaAtiva();

    }

})();


/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.2.5 - VOLTAR AO TOPO
===================================== */

(function () {

    "use strict";

    function iniciarVoltarAoTopo() {

        const botao = document.getElementById(
            "backToTop"
        );

        if (!botao) return;

        const LIMITE_ROLAGEM = 350;

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        let atualizacaoPendente = false;

        // Liberar o botao para controle pelo CSS

        botao.hidden = false;

        // Mostrar ou ocultar o botao

        function atualizarBotao() {

            const mostrar =
                window.scrollY > LIMITE_ROLAGEM;

            // Evitar perder o foco ao ocultar

            if (
                !mostrar &&
                document.activeElement === botao
            ) {

                const logo = document.querySelector(
                    ".header .logo"
                );

                if (logo) {

                    logo.focus({
                        preventScroll: true
                    });

                } else {

                    botao.blur();

                }

            }

            botao.classList.toggle(
                "is-visible",
                mostrar
            );

            botao.tabIndex = mostrar ? 0 : -1;

            botao.setAttribute(
                "aria-hidden",
                String(!mostrar)
            );

            atualizacaoPendente = false;

        }

        // Otimizar o evento de rolagem

        function aoRolarPagina() {

            if (atualizacaoPendente) return;

            atualizacaoPendente = true;

            window.requestAnimationFrame(
                atualizarBotao
            );

        }

        window.addEventListener(
            "scroll",
            aoRolarPagina,
            { passive: true }
        );

        // Voltar ao inicio da pagina

        botao.addEventListener(
            "click",
            function () {

                window.scrollTo({

                    top: 0,

                    behavior:
                        movimentoReduzido.matches
                            ? "instant"
                            : "smooth"

                });

            }
        );

        // Atualizar ao restaurar a pagina

        window.addEventListener(
            "pageshow",
            atualizarBotao
        );

        // Definir o estado inicial

        atualizarBotao();

        console.log(
            "🐾 Reino Felino - Voltar ao topo iniciado."
        );

    }

    // Aguardar o carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarVoltarAoTopo
        );

    } else {

        iniciarVoltarAoTopo();

    }

})();


/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 3.2.6 - NAVEGACAO SUAVE
===================================== */

(function () {

    "use strict";

    function iniciarNavegacaoSuave() {

        const cabecalho =
            document.getElementById("header");

        const navegacao =
            document.getElementById("navigation");

        // Ajustar a distancia do cabecalho

        function atualizarEspacamento() {

            if (!cabecalho) return;

            // Nao medir enquanto o menu estiver aberto

            if (
                navegacao &&
                navegacao.classList.contains("is-open")
            ) {

                return;

            }

            const altura = Math.ceil(
                cabecalho.getBoundingClientRect().height
            );

            document.documentElement.style.setProperty(

                "--reino-header-offset",

                (altura + 15) + "px"

            );

        }

        // Monitorar mudancas no tamanho do cabecalho

        if (
            cabecalho &&
            typeof ResizeObserver !== "undefined"
        ) {

            const observador = new ResizeObserver(
                atualizarEspacamento
            );

            observador.observe(cabecalho);

        }

        // Atualizar ao redimensionar a tela

        window.addEventListener(

            "resize",

            atualizarEspacamento,

            { passive: true }

        );

        // Atualizar apos carregar a pagina

        window.addEventListener(

            "load",

            atualizarEspacamento

        );

        window.addEventListener(

            "pageshow",

            atualizarEspacamento

        );

        // Definir espacamento inicial

        atualizarEspacamento();

        console.log(
            "🐾 Reino Felino - Navegacao suave iniciada."
        );

    }

    // Aguardar carregamento do HTML

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarNavegacaoSuave

        );

    } else {

        iniciarNavegacaoSuave();

    }

})();

/* =====================================
   ETAPA 3.3.1 - CONTROLE DA MAGIA
===================================== */

(function () {

    "use strict";

    function iniciarControleMagia() {

        const botao =
            document.getElementById("magicToggle");

        const texto =
            document.getElementById("magicToggleText");

        if (!botao || !texto) return;

        const chave = "reinoFelinoMagia";

        const movimentoReduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let preferencia = null;

        try {

            preferencia = localStorage.getItem(chave);

        } catch (erro) {

            console.warn(
                "Preferencia da magia indisponivel."
            );

        }

        let magiaAtiva = preferencia !== "off";

        function atualizarMagia() {

            const ativa =
                magiaAtiva && !movimentoReduzido.matches;

            document.documentElement.classList.toggle(
                "magic-disabled",
                !ativa
            );

            botao.classList.toggle(
                "is-off",
                !ativa
            );

            botao.setAttribute(
                "aria-pressed",
                String(ativa)
            );

            botao.disabled = movimentoReduzido.matches;

            texto.textContent = ativa
                ? "Magia ON"
                : "Magia OFF";

            botao.title = movimentoReduzido.matches
                ? "Movimento reduzido ativado no sistema"
                : ativa
                    ? "Desativar animacoes"
                    : "Ativar animacoes";

        }

        botao.addEventListener("click", function () {

            magiaAtiva = !magiaAtiva;

            try {

                localStorage.setItem(
                    chave,
                    magiaAtiva ? "on" : "off"
                );

            } catch (erro) {

                console.warn(
                    "Nao foi possivel salvar a preferencia."
                );

            }

            atualizarMagia();

        });

        movimentoReduzido.addEventListener(
            "change",
            atualizarMagia
        );

        atualizarMagia();

        botao.hidden = false;

        console.log(
            "🐾 Reino Felino - Controle da magia iniciado."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarControleMagia
        );

    } else {

        iniciarControleMagia();

    }

})();



/* =====================================
   ETAPA 3.3.2 - CORACOES INTERATIVOS
   VERSAO CORRIGIDA
===================================== */

(function () {

    "use strict";

    function iniciarFavoritos() {

        const painel =
            document.getElementById("favoritesSummary");

        const contador =
            document.getElementById("favoritesCount");

        const limpar =
            document.getElementById("clearFavorites");

        const cards = document.querySelectorAll(
            "#filhotes .kitten-card"
        );

        if (
            !painel ||
            !contador ||
            !limpar ||
            !cards.length
        ) return;

        const chave = "reinoFelinoFavoritos";

        const registros = new Map();

        let favoritos = new Set();

        // RECUPERAR FAVORITOS SALVOS

        try {

            const dados = JSON.parse(
                localStorage.getItem(chave) || "[]"
            );

            if (Array.isArray(dados)) {

                favoritos = new Set(
                    dados.filter(id =>
                        typeof id === "string"
                    )
                );

            }

        } catch (erro) {

            console.warn(
                "Nao foi possivel recuperar os favoritos."
            );

        }

        // SALVAR FAVORITOS

        function salvarFavoritos() {

            try {

                localStorage.setItem(
                    chave,
                    JSON.stringify([...favoritos])
                );

            } catch (erro) {

                console.warn(
                    "Nao foi possivel salvar os favoritos."
                );

            }

        }

        // ATUALIZAR CONTADOR

        function atualizarContador() {

            const total = [...registros.keys()]
                .filter(id => favoritos.has(id))
                .length;

            contador.textContent =
                total + " de " +
                registros.size +
                " pequenos tesouros favoritados";

            limpar.disabled = total === 0;

        }

        // ATUALIZAR CORACAO E CARD

        function atualizarCard(id) {

            const registro = registros.get(id);

            if (!registro) return;

            const ativo = favoritos.has(id);

            registro.botao.classList.toggle(
                "is-favorite",
                ativo
            );

            registro.card.classList.toggle(
                "is-favorite",
                ativo
            );

            registro.botao.setAttribute(
                "aria-pressed",
                String(ativo)
            );

            registro.botao.title = ativo
                ? "Retirar dos favoritos"
                : "Adicionar aos favoritos";

        }

        // CRIAR OS SEIS CORACOES

        cards.forEach(function (card) {

            const foto =
                card.querySelector(".kitten-photo");

            const titulo =
                card.querySelector(".kitten-info h3");

            const link = card.querySelector(
                '.kitten-info a[href*="#filhote-"]'
            );

            if (!foto || !titulo || !link) return;

            const id = link.hash.slice(1);

            if (
                !/^filhote-[1-6]$/.test(id) ||
                registros.has(id) ||
                foto.querySelector(".kitten-favorite")
            ) return;

            const nome = titulo.textContent.trim();

            const botao =
                document.createElement("button");

            botao.type = "button";

            botao.className = "kitten-favorite";

            botao.dataset.kittenId = id;

            botao.setAttribute(
                "aria-label",
                "Favorito: " + nome
            );

            botao.setAttribute(
                "aria-pressed",
                "false"
            );

            // ICONE PERSONALIZADO DO REINO

            const imagem =
                document.createElement("img");

            imagem.src = "img/icones/coracao.png";

            imagem.className = "favorite-heart-icon";

            imagem.alt = "";

            imagem.draggable = false;

            botao.appendChild(imagem);

            foto.appendChild(botao);

            registros.set(id, {
                card: card,
                botao: botao
            });

            // CLIQUE NO CORACAO

            botao.addEventListener(
                "click",
                function () {

                    if (favoritos.has(id)) {

                        favoritos.delete(id);

                    } else {

                        favoritos.add(id);

                    }

                    atualizarCard(id);

                    atualizarContador();

                    salvarFavoritos();

                    botao.classList.remove(
                        "heart-pop"
                    );

                    const movimentoReduzido =
                        window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches;

                    const magiaDesativada =
                        document.documentElement
                            .classList.contains(
                                "magic-disabled"
                            );

                    if (
                        favoritos.has(id) &&
                        !movimentoReduzido &&
                        !magiaDesativada
                    ) {

                        void botao.offsetWidth;

                        botao.classList.add(
                            "heart-pop"
                        );

                    }

                }
            );

            botao.addEventListener(
                "animationend",
                function () {

                    botao.classList.remove(
                        "heart-pop"
                    );

                }
            );

        });

        // REMOVER IDENTIFICADORES INVALIDOS

        favoritos = new Set(
            [...favoritos].filter(id =>
                registros.has(id)
            )
        );

        // LIMPAR TODOS OS FAVORITOS

        limpar.addEventListener(
            "click",
            function () {

                favoritos.clear();

                registros.forEach(
                    function (registro, id) {

                        atualizarCard(id);

                        registro.botao.classList.remove(
                            "heart-pop"
                        );

                    }
                );

                salvarFavoritos();

                atualizarContador();

                registros.values()
                    .next().value
                    ?.botao.focus({
                        preventScroll: true
                    });

            }
        );

        // RESTAURAR ESTADO INICIAL

        registros.forEach(
            function (registro, id) {

                atualizarCard(id);

            }
        );

        atualizarContador();

        painel.hidden = registros.size === 0;

        console.log(
            "🐾 Reino Felino - Favoritos iniciados. " +
            registros.size +
            " filhotes cadastrados."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarFavoritos
        );

    } else {

        iniciarFavoritos();

    }

})();


/* =====================================
   ETAPA 3.3.3 - FILTRO DE FAVORITOS
===================================== */

(function () {

    "use strict";

    function iniciarFiltroFavoritos() {

        const painel = document.getElementById(
            "kittenFilters"
        );

        const todos = document.getElementById(
            "filterAll"
        );

        const favoritos = document.getElementById(
            "filterFavorites"
        );

        const totalTodos = document.getElementById(
            "filterAllCount"
        );

        const totalFavoritos = document.getElementById(
            "filterFavoritesCount"
        );

        const vazio = document.getElementById(
            "favoritesEmpty"
        );

        const mostrarTodos = document.getElementById(
            "showAllKittens"
        );

        const grid = document.querySelector(
            "#filhotes .kittens-grid"
        );

        if (
            !painel ||
            !todos ||
            !favoritos ||
            !totalTodos ||
            !totalFavoritos ||
            !vazio ||
            !mostrarTodos ||
            !grid
        ) return;

        const cards = Array.from(
            grid.querySelectorAll(".kitten-card")
        );

        if (!cards.length) return;

        let filtroAtual = "todos";

        // ATUALIZAR FILTROS E CONTADORES

        function atualizarFiltro() {

            const quantidadeFavoritos = cards.filter(
                card => card.classList.contains(
                    "is-favorite"
                )
            ).length;

            const somenteFavoritos =
                filtroAtual === "favoritos";

            totalTodos.textContent =
                "Todos (" + cards.length + ")";

            totalFavoritos.textContent =
                "Favoritos (" +
                quantidadeFavoritos + ")";

            todos.classList.toggle(
                "is-active",
                !somenteFavoritos
            );

            favoritos.classList.toggle(
                "is-active",
                somenteFavoritos
            );

            todos.setAttribute(
                "aria-pressed",
                String(!somenteFavoritos)
            );

            favoritos.setAttribute(
                "aria-pressed",
                String(somenteFavoritos)
            );

            // MOSTRAR OU ESCONDER OS CARDS

            cards.forEach(function (card) {

                const favoritado =
                    card.classList.contains(
                        "is-favorite"
                    );

                const esconder =
                    somenteFavoritos && !favoritado;

                if (
                    esconder &&
                    card.contains(document.activeElement)
                ) {

                    favoritos.focus({
                        preventScroll: true
                    });

                }

                card.hidden = esconder;

            });

            // MENSAGEM QUANDO NAO HA FAVORITOS

            const semFavoritos =
                somenteFavoritos &&
                quantidadeFavoritos === 0;

            vazio.hidden = !semFavoritos;

            grid.hidden = semFavoritos;

        }

        // FILTRO TODOS

        todos.addEventListener(
            "click",
            function () {

                filtroAtual = "todos";

                atualizarFiltro();

            }
        );

        // FILTRO FAVORITOS

        favoritos.addEventListener(
            "click",
            function () {

                filtroAtual = "favoritos";

                atualizarFiltro();

            }
        );

        // VOLTAR A MOSTRAR TODOS

        mostrarTodos.addEventListener(
            "click",
            function () {

                filtroAtual = "todos";

                atualizarFiltro();

                todos.focus({
                    preventScroll: true
                });

            }
        );

        // OBSERVAR MUDANCAS NOS FAVORITOS

        const observador = new MutationObserver(
            function () {

                atualizarFiltro();

            }
        );

        cards.forEach(function (card) {

            observador.observe(card, {

                attributes: true,

                attributeFilter: ["class"]

            });

        });

        // INICIALIZACAO

        atualizarFiltro();

        painel.hidden = false;


        grade.addEventListener(

            "album:favoritos-alterados",

            function () {

                aplicarFiltro(
                    filtroAtual,
                    false
                );

            }

        );


        console.log(
            "🐾 Reino Felino - Filtro de favoritos iniciado."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarFiltroFavoritos
        );

    } else {

        iniciarFiltroFavoritos();

    }

})();


// =========================================
// ETAPA 4.1.3 - CONTADOR DA MATERNIDADE
// =========================================

(function () {

    "use strict";

    function iniciarContadorMaternidade() {

        const campoDias =
            document.getElementById("maternityDays");

        const campoSemanas =
            document.getElementById("maternityWeeks");

        // Executar somente na página que
        // possui o painel da maternidade.

        if (!campoDias || !campoSemanas) {

            return;

        }

        const nascimento = {

            ano: 2026,

            mes: 11,

            dia: 25

        };

        const dataNascimento = Date.UTC(

            nascimento.ano,

            nascimento.mes - 1,

            nascimento.dia

        );

        const milissegundosPorDia =
            24 * 60 * 60 * 1000;

        const formatador =
            new Intl.NumberFormat("pt-BR");

        function atualizarMaternidade() {

            const agora = new Date();

            const dataAtual = Date.UTC(

                agora.getFullYear(),

                agora.getMonth(),

                agora.getDate()

            );

            const dias = Math.max(

                0,

                Math.floor(

                    (dataAtual - dataNascimento) /
                    milissegundosPorDia

                )

            );

            const semanas =
                Math.floor(dias / 7);

            campoDias.textContent =
                formatador.format(dias);

            campoSemanas.textContent =
                formatador.format(semanas);

        }

        atualizarMaternidade();

        setInterval(

            atualizarMaternidade,

            60000

        );

        document.addEventListener(

            "visibilitychange",

            function () {

                if (!document.hidden) {

                    atualizarMaternidade();

                }

            }

        );

        window.addEventListener(

            "pageshow",

            atualizarMaternidade

        );

        console.log(

            "🐾 Reino Felino - Contador de maternidade iniciado."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarContadorMaternidade,

            { once: true }

        );

    } else {

        iniciarContadorMaternidade();

    }

})();


// =========================================
// ETAPA 4.1.4.2 - FILTROS DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarFiltrosAlbumMoly() {

        const album =
            document.getElementById("album-real");

        const painel =
            document.getElementById("albumFiltersPanel");

        const grade =
            document.getElementById("molyAlbumGrid");

        const resultados =
            document.getElementById("albumFilterResults");

        const totalFotos =
            document.getElementById("albumPhotoCount");

        const estadoVazio =
            document.getElementById("albumEmpty");

        const mostrarTodas =
            document.getElementById("albumShowAll");

        // Executar somente na pagina da Moly.

        if (
            !album ||
            !painel ||
            !grade ||
            !resultados ||
            !totalFotos ||
            !estadoVazio ||
            !mostrarTodas
        ) {

            return;

        }

        const botoes = Array.from(

            painel.querySelectorAll(
                "[data-album-filter]"
            )

        );

        let filtroAtual = "todas";

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // Buscar as fotografias existentes.

        function obterFotografias() {

            return Array.from(

                grade.querySelectorAll(".album-card")

            );

        }

        // Verificar se a fotografia pertence
        // a categoria selecionada.


        function correspondeAoFiltro(card, filtro) {

            if (filtro === "favoritas") {

                return card.classList.contains(
                    "is-album-favorite"
                );

            }

            return (

                filtro === "todas" ||

                card.dataset.category === filtro

            );

        }


        // Atualizar contadores dos filtros.

        function atualizarContadores(cards) {

            totalFotos.textContent =
                cards.length;

            botoes.forEach(function (botao) {

                const categoria =
                    botao.dataset.albumFilter;

                const quantidade =
                    cards.filter(function (card) {

                        return correspondeAoFiltro(
                            card,
                            categoria
                        );

                    }).length;

                const contador =
                    botao.querySelector(
                        ".album-filter-count"
                    );

                if (contador) {

                    contador.textContent =
                        quantidade;

                }

            });

        }

        // Verificar se as animacoes
        // estao permitidas.

        function podeAnimar() {

            return (

                !movimentoReduzido.matches &&

                !document.documentElement
                    .classList.contains("magic-disabled")

            );

        }

        // Aplicar filtro selecionado.

        function aplicarFiltro(
            categoria,
            animar = true
        ) {

            const categoriaValida =
                botoes.some(function (botao) {

                    return (

                        botao.dataset.albumFilter ===
                        categoria

                    );

                });

            if (!categoriaValida) {

                return;

            }

            filtroAtual = categoria;

            const cards = obterFotografias();

            let quantidadeVisivel = 0;

            // Atualizar botao ativo.

            botoes.forEach(function (botao) {

                const ativo =

                    botao.dataset.albumFilter ===
                    filtroAtual;

                botao.classList.toggle(
                    "is-active",
                    ativo
                );

                botao.setAttribute(
                    "aria-pressed",
                    String(ativo)
                );

            });

            // Mostrar ou ocultar fotografias.

            cards.forEach(function (card) {

                const visivel =
                    correspondeAoFiltro(
                        card,
                        filtroAtual
                    );

                const estavaOculto =
                    card.hidden;

                card.classList.remove(
                    "album-filter-enter"
                );

                card.hidden = !visivel;

                if (visivel) {

                    quantidadeVisivel++;

                    if (
                        animar &&
                        estavaOculto &&
                        podeAnimar()
                    ) {

                        card.classList.add(
                            "album-filter-enter"
                        );

                    }

                }

            });

            // Atualizar resultados.

            resultados.textContent =

                `Exibindo ${quantidadeVisivel} ` +
                `de ${cards.length} ` +
                `${cards.length === 1
                    ? "fotografia"
                    : "fotografias"}`;

            // Mostrar mensagem quando vazio.

            const tituloVazio =
                estadoVazio.querySelector("h3");

            const textoVazio =
                estadoVazio.querySelector("p");

            if (tituloVazio && textoVazio) {

                if (filtroAtual === "favoritas") {

                    tituloVazio.textContent =
                        "Um álbum esperando por amor";

                    textoVazio.textContent =
                        "Você ainda não possui recordações " +
                        "favoritas. Escolha as fotografias " +
                        "que encantaram seu coração!";

                } else {

                    tituloVazio.textContent =
                        "Novas recordações estão a caminho";

                    textoVazio.textContent =
                        "Ainda não temos fotografias " +
                        "nesta categoria.";

                }

            }


            estadoVazio.hidden =
                quantidadeVisivel !== 0;

            grade.hidden =
                quantidadeVisivel === 0;

            atualizarContadores(cards);

        }

        // Eventos dos botoes.

        botoes.forEach(function (botao) {

            botao.addEventListener(
                "click",
                function () {

                    aplicarFiltro(
                        botao.dataset.albumFilter
                    );

                }
            );

        });

        // Voltar para todas as fotografias.

        mostrarTodas.addEventListener(
            "click",
            function () {

                aplicarFiltro("todas");

                const botaoTodas =
                    painel.querySelector(
                        '[data-album-filter="todas"]'
                    );

                botaoTodas?.focus();

            }
        );

        // Remover classe ao finalizar animacao.

        grade.addEventListener(
            "animationend",
            function (evento) {

                if (
                    evento.animationName ===
                    "albumFilterEnter"
                ) {

                    evento.target.classList.remove(
                        "album-filter-enter"
                    );

                }

            }
        );

        // Atualizar quando novas fotografias
        // forem adicionadas ou removidas.

        const observador = new MutationObserver(

            function () {

                aplicarFiltro(
                    filtroAtual,
                    false
                );

            }

        );

        observador.observe(grade, {

            childList: true

        });

        // Inicializacao.

        painel.hidden = false;

        aplicarFiltro("todas", false);

        console.log(

            "🐾 Reino Felino - Filtros do álbum iniciados.",

            obterFotografias().length,

            "fotografias cadastradas."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarFiltrosAlbumMoly,

            { once: true }

        );

    } else {

        iniciarFiltrosAlbumMoly();

    }

})();


// =========================================
// ETAPA 4.1.4.3 - LIGHTBOX PROFISSIONAL
// =========================================

(function () {

    "use strict";

    function iniciarLightboxMoly() {

        const grade =
            document.getElementById("molyAlbumGrid");

        const lightbox =
            document.getElementById("albumLightbox");

        const imagem =
            document.getElementById("albumLightboxImage");

        const titulo =
            document.getElementById("albumLightboxTitle");

        const descricao =
            document.getElementById(
                "albumLightboxDescription"
            );

        const categoria =
            document.getElementById(
                "albumLightboxCategory"
            );

        const botaoFechar =
            document.getElementById("albumLightboxClose");

        const mensagemErro =
            document.getElementById("albumLightboxError");

        // Executar somente quando o album existir.

        if (
            !grade ||
            !lightbox ||
            !imagem ||
            !titulo ||
            !descricao ||
            !categoria ||
            !botaoFechar ||
            !mensagemErro
        ) {

            return;

        }

        if (typeof lightbox.showModal !== "function") {

            console.warn(
                "O navegador não suporta dialog."
            );

            return;

        }

        let ultimoBotao = null;

        let cliqueForaIniciado = false;

        // ABRIR FOTOGRAFIA

        function abrirFotografia(card, botao) {

            const foto =
                card.querySelector(".album-photo");

            const nome =
                card.querySelector(
                    ".album-card-info h3"
                );

            const legenda =
                card.querySelector(
                    ".album-card-info p"
                );

            const tipo =
                card.querySelector(".album-category");

            if (
                !foto ||
                card.hidden ||
                lightbox.open
            ) {

                return;

            }

            ultimoBotao = botao;

            mensagemErro.hidden = true;

            imagem.hidden = false;

            imagem.alt = foto.alt;

            titulo.textContent =

                nome?.textContent.trim() ||
                "Recordação especial";

            descricao.textContent =

                legenda?.textContent.trim() || "";

            categoria.textContent =

                tipo?.textContent.trim() ||
                "Álbum Real";

            lightbox.dataset.photoId =
                card.dataset.photoId || "";

            imagem.src =
                foto.currentSrc || foto.src;

            lightbox.showModal();

            document.documentElement
                .classList.add("album-lightbox-open");

            botaoFechar.focus({

                preventScroll: true

            });

        }

        // FECHAR FOTOGRAFIA


        // FECHAR FOTOGRAFIA

        function fecharFotografia() {

            if (lightbox.open) {

                lightbox.close();

            }

            // Restaurar a rolagem imediatamente.

            document.documentElement
                .classList.remove(
                    "album-lightbox-open"
                );

        }


        // CRIAR BOTOES DE AMPLIACAO

        function prepararFotografias() {

            const cards =
                grade.querySelectorAll(".album-card");

            cards.forEach(function (card) {

                const moldura =
                    card.querySelector(
                        ".album-photo-frame"
                    );

                const foto =
                    card.querySelector(".album-photo");

                const nome =
                    card.querySelector(
                        ".album-card-info h3"
                    );

                if (
                    !moldura ||
                    !foto ||
                    moldura.querySelector(
                        ".album-open-photo"
                    )
                ) {

                    return;

                }

                const botao =
                    document.createElement("button");

                botao.type = "button";

                botao.className =
                    "album-open-photo";

                botao.setAttribute(

                    "aria-label",

                    "Ampliar fotografia: " +

                    (
                        nome?.textContent.trim() ||
                        foto.alt ||
                        "Recordação especial"
                    )

                );

                botao.setAttribute(

                    "aria-haspopup",

                    "dialog"

                );

                botao.setAttribute(

                    "aria-controls",

                    "albumLightbox"

                );

                botao.title =
                    "Ampliar fotografia";

                // Icone de lupa.

                botao.innerHTML = `

                    <span class="album-zoom-icon"
                          aria-hidden="true">

                        <svg viewBox="0 0 24 24">

                            <circle
                                cx="10.5"
                                cy="10.5"
                                r="6.5">
                            </circle>

                            <path d="M16 16l5 5"></path>

                            <path d="M7.5 10.5h6"></path>

                            <path d="M10.5 7.5v6"></path>

                        </svg>

                    </span>

                `;

                moldura.appendChild(botao);

            });

        }

        // EVENTO DE ABERTURA

        grade.addEventListener(

            "click",

            function (evento) {

                const botao =
                    evento.target.closest(
                        ".album-open-photo"
                    );

                if (!botao) {

                    return;

                }

                const card =
                    botao.closest(".album-card");

                if (card) {

                    abrirFotografia(card, botao);

                }

            }

        );

        // BOTAO X

        botaoFechar.addEventListener(

            "click",

            fecharFotografia

        );

        // TECLA ESC

        lightbox.addEventListener(

            "cancel",

            function (evento) {

                evento.preventDefault();

                fecharFotografia();

            }

        );

        // CLIQUE FORA DA JANELA

        function estaForaDaJanela(evento) {

            const limites =
                lightbox.getBoundingClientRect();

            return (

                evento.clientX < limites.left ||

                evento.clientX > limites.right ||

                evento.clientY < limites.top ||

                evento.clientY > limites.bottom

            );

        }

        lightbox.addEventListener(

            "pointerdown",

            function (evento) {

                cliqueForaIniciado =

                    evento.target === lightbox &&

                    estaForaDaJanela(evento);

            }

        );

        lightbox.addEventListener(

            "click",

            function (evento) {

                if (

                    cliqueForaIniciado &&

                    evento.target === lightbox &&

                    estaForaDaJanela(evento)

                ) {

                    fecharFotografia();

                }

                cliqueForaIniciado = false;

            }

        );

        // ERRO DE CARREGAMENTO

        imagem.addEventListener(

            "error",

            function () {

                if (lightbox.open) {

                    imagem.hidden = true;

                    mensagemErro.hidden = false;

                }

            }

        );

        // RESTAURAR A PAGINA AO FECHAR

        lightbox.addEventListener(

            "close",

            function () {

                document.documentElement
                    .classList.remove(
                        "album-lightbox-open"
                    );

                imagem.removeAttribute("src");

                imagem.alt = "";

                mensagemErro.hidden = true;

                delete lightbox.dataset.photoId;

                cliqueForaIniciado = false;

                if (

                    ultimoBotao?.isConnected &&

                    !ultimoBotao.closest("[hidden]")

                ) {

                    ultimoBotao.focus({

                        preventScroll: true

                    });

                }

                ultimoBotao = null;

            }

        );

        // PREPARAR NOVAS FOTOGRAFIAS

        const observador = new MutationObserver(

            prepararFotografias

        );

        observador.observe(grade, {

            childList: true

        });

        // INICIALIZACAO

        prepararFotografias();

        console.log(

            "🐾 Reino Felino - Lightbox do álbum iniciado.",

            grade.querySelectorAll(
                ".album-open-photo"
            ).length,

            "fotografias preparadas."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarLightboxMoly,

            { once: true }

        );

    } else {

        iniciarLightboxMoly();

    }

})();


// =========================================
// ETAPA 4.1.4.5 - FAVORITOS DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarFavoritosAlbum() {

        const grade =
            document.getElementById("molyAlbumGrid");

        const painel =
            document.getElementById(
                "albumFavoritesSummary"
            );

        const contador =
            document.getElementById(
                "albumFavoritesCount"
            );

        const limpar =
            document.getElementById(
                "albumClearFavorites"
            );

        const lightbox =
            document.getElementById("albumLightbox");

        const favoritoLightbox =
            document.getElementById(
                "albumLightboxFavorite"
            );

        const textoLightbox =
            document.getElementById(
                "albumLightboxFavoriteText"
            );

        if (
            !grade ||
            !painel ||
            !contador ||
            !limpar ||
            !lightbox ||
            !favoritoLightbox ||
            !textoLightbox
        ) {

            return;

        }

        const CHAVE =
            "reinoFelinoAlbumFavoritos";

        let favoritos = new Set();

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // CARREGAR FAVORITOS SALVOS

        try {

            const dados = JSON.parse(

                localStorage.getItem(CHAVE) ||
                "[]"

            );

            if (Array.isArray(dados)) {

                favoritos = new Set(

                    dados.filter(

                        item =>
                            typeof item === "string"

                    )

                );

            }

        } catch (erro) {

            console.warn(
                "Não foi possível carregar favoritos.",
                erro
            );

        }

        // OBTER FOTOGRAFIAS

        function obterCards() {

            return Array.from(

                grade.querySelectorAll(
                    ".album-card[data-photo-id]"
                )

            );

        }

        // SALVAR FAVORITOS

        function salvarFavoritos() {

            try {

                localStorage.setItem(

                    CHAVE,

                    JSON.stringify(
                        Array.from(favoritos)
                    )

                );

            } catch (erro) {

                console.warn(
                    "Não foi possível salvar favoritos.",
                    erro
                );

            }

        }

        // ANIMACAO DO CORACAO

        function animarCoracao(botao) {

            if (
                !botao ||
                movimentoReduzido.matches ||
                document.documentElement
                    .classList.contains(
                        "magic-disabled"
                    )
            ) {

                return;

            }

            botao.classList.remove(
                "album-heart-pop"
            );

            void botao.offsetWidth;

            botao.classList.add(
                "album-heart-pop"
            );

        }

        // ATUALIZAR BOTAO DO LIGHTBOX

        function atualizarLightbox() {

            const id =
                lightbox.dataset.photoId;

            const ativo =
                favoritos.has(id);

            favoritoLightbox.hidden =
                !lightbox.open || !id;

            favoritoLightbox.classList.toggle(
                "is-favorite",
                ativo
            );

            favoritoLightbox.setAttribute(
                "aria-pressed",
                String(ativo)
            );

            textoLightbox.textContent = ativo

                ? "Remover dos favoritos"

                : "Guardar nos favoritos";

        }

        // ATUALIZAR INTERFACE

        function atualizarInterface() {

            const cards = obterCards();

            let quantidade = 0;

            cards.forEach(function (card) {

                const id =
                    card.dataset.photoId;

                const ativo =
                    favoritos.has(id);

                const botao =
                    card.querySelector(
                        ".album-favorite-button"
                    );

                const nome =
                    card.querySelector(
                        ".album-card-info h3"
                    )?.textContent.trim() ||
                    "Fotografia";

                card.classList.toggle(
                    "is-album-favorite",
                    ativo
                );

                if (ativo) {

                    quantidade++;

                }

                if (botao) {

                    botao.classList.toggle(
                        "is-favorite",
                        ativo
                    );

                    botao.setAttribute(
                        "aria-pressed",
                        String(ativo)
                    );

                    const acao = ativo

                        ? "Remover dos favoritos"

                        : "Adicionar aos favoritos";

                    botao.setAttribute(

                        "aria-label",

                        `${acao}: ${nome}`

                    );

                    botao.title = acao;

                }

            });

            contador.textContent =

                `${quantidade} de ${cards.length} ` +
                "recordações favoritas";

            limpar.disabled =
                quantidade === 0;

            atualizarLightbox();

            grade.dispatchEvent(

                new CustomEvent(
                    "album:favoritos-alterados"
                )

            );

        }

        // ALTERNAR FAVORITO

        function alternarFavorito(id, botao) {

            if (!id) {

                return;

            }

            if (favoritos.has(id)) {

                favoritos.delete(id);

            } else {

                favoritos.add(id);

            }

            salvarFavoritos();

            atualizarInterface();

            animarCoracao(botao);

            // Restaurar foco caso a fotografia
            // desapareca no filtro Favoritas.

            if (
                !lightbox.open &&
                botao?.closest("[hidden]")
            ) {

                document.querySelector(
                    '[data-album-filter="favoritas"]'
                )?.focus();

            }

        }

        // CRIAR CORACOES NAS FOTOGRAFIAS

        function prepararFotografias() {

            obterCards().forEach(function (card) {

                const moldura =
                    card.querySelector(
                        ".album-photo-frame"
                    );

                if (
                    !moldura ||
                    moldura.querySelector(
                        ".album-favorite-button"
                    )
                ) {

                    return;

                }

                const botao =
                    document.createElement("button");

                botao.type = "button";

                botao.className =
                    "album-favorite-button";

                botao.setAttribute(
                    "aria-pressed",
                    "false"
                );

                const coracao =
                    document.createElement("img");

                coracao.src =
                    "img/icones/coracao.png";

                coracao.alt = "";

                coracao.draggable = false;

                botao.appendChild(coracao);

                moldura.appendChild(botao);

            });

            atualizarInterface();

        }

        // CLIQUE NO CORACAO DA FOTOGRAFIA

        grade.addEventListener(

            "click",

            function (evento) {

                const botao =
                    evento.target.closest(
                        ".album-favorite-button"
                    );

                if (!botao) {

                    return;

                }

                const card =
                    botao.closest(".album-card");

                alternarFavorito(

                    card?.dataset.photoId,

                    botao

                );

            }

        );

        // FAVORITAR DENTRO DO LIGHTBOX

        favoritoLightbox.addEventListener(

            "click",

            function () {

                if (!lightbox.open) {

                    return;

                }

                alternarFavorito(

                    lightbox.dataset.photoId,

                    favoritoLightbox

                );

            }

        );

        // LIMPAR TODOS OS FAVORITOS

        limpar.addEventListener(

            "click",

            function () {

                if (!favoritos.size) {

                    return;

                }

                favoritos.clear();

                salvarFavoritos();

                atualizarInterface();

                document.querySelector(
                    '[data-album-filter="todas"]'
                )?.focus();

            }

        );

        // SINCRONIZAR COM A NAVEGACAO
        // DO LIGHTBOX

        const observadorLightbox =
            new MutationObserver(

                atualizarLightbox

            );

        observadorLightbox.observe(lightbox, {

            attributes: true,

            attributeFilter: [

                "open",

                "data-photo-id"

            ]

        });

        // PREPARAR NOVAS FOTOGRAFIAS

        const observadorGrade =
            new MutationObserver(

                prepararFotografias

            );

        observadorGrade.observe(grade, {

            childList: true

        });

        // REMOVER CLASSE DA ANIMACAO

        document.addEventListener(

            "animationend",

            function (evento) {

                if (
                    evento.animationName ===
                    "albumHeartPop"
                ) {

                    evento.target.closest(
                        ".album-heart-pop"
                    )?.classList.remove(
                        "album-heart-pop"
                    );

                }

            }

        );

        // SINCRONIZAR ENTRE ABAS

        window.addEventListener(

            "storage",

            function (evento) {

                if (
                    evento.key !== CHAVE &&
                    evento.key !== null
                ) {

                    return;

                }

                try {

                    const dados = JSON.parse(

                        localStorage.getItem(CHAVE) ||
                        "[]"

                    );

                    favoritos = new Set(

                        Array.isArray(dados)

                            ? dados.filter(
                                item =>
                                    typeof item === "string"
                            )

                            : []

                    );

                    atualizarInterface();

                } catch (erro) {

                    console.warn(
                        "Falha ao sincronizar favoritos.",
                        erro
                    );

                }

            }

        );

        // FOCO AO FECHAR O LIGHTBOX

        lightbox.addEventListener(

            "close",

            function () {

                const ativo =
                    document.activeElement;

                if (
                    ativo === document.body ||
                    ativo?.closest("[hidden]")
                ) {

                    document.querySelector(
                        '.album-filter.is-active'
                    )?.focus();

                }

            }

        );

        // INICIALIZACAO

        painel.hidden = false;

        prepararFotografias();

        console.log(

            "🐾 Reino Felino - Favoritos do álbum iniciados.",

            obterCards().length,

            "fotografias preparadas."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarFavoritosAlbum,

            { once: true }

        );

    } else {

        iniciarFavoritosAlbum();

    }

})();


// =========================================
// ETAPA 4.1.4.5 - FAVORITOS DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarFavoritosAlbum() {

        const grade =
            document.getElementById("molyAlbumGrid");

        const painel =
            document.getElementById(
                "albumFavoritesSummary"
            );

        const contador =
            document.getElementById(
                "albumFavoritesCount"
            );

        const limpar =
            document.getElementById(
                "albumClearFavorites"
            );

        const lightbox =
            document.getElementById("albumLightbox");

        const favoritoLightbox =
            document.getElementById(
                "albumLightboxFavorite"
            );

        const textoLightbox =
            document.getElementById(
                "albumLightboxFavoriteText"
            );

        if (
            !grade ||
            !painel ||
            !contador ||
            !limpar ||
            !lightbox ||
            !favoritoLightbox ||
            !textoLightbox
        ) {

            return;

        }

        const CHAVE =
            "reinoFelinoAlbumFavoritos";

        let favoritos = new Set();

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // CARREGAR FAVORITOS SALVOS

        try {

            const dados = JSON.parse(

                localStorage.getItem(CHAVE) ||
                "[]"

            );

            if (Array.isArray(dados)) {

                favoritos = new Set(

                    dados.filter(

                        item =>
                            typeof item === "string"

                    )

                );

            }

        } catch (erro) {

            console.warn(
                "Não foi possível carregar favoritos.",
                erro
            );

        }

        // OBTER FOTOGRAFIAS

        function obterCards() {

            return Array.from(

                grade.querySelectorAll(
                    ".album-card[data-photo-id]"
                )

            );

        }

        // SALVAR FAVORITOS

        function salvarFavoritos() {

            try {

                localStorage.setItem(

                    CHAVE,

                    JSON.stringify(
                        Array.from(favoritos)
                    )

                );

            } catch (erro) {

                console.warn(
                    "Não foi possível salvar favoritos.",
                    erro
                );

            }

        }

        // ANIMACAO DO CORACAO

        function animarCoracao(botao) {

            if (
                !botao ||
                movimentoReduzido.matches ||
                document.documentElement
                    .classList.contains(
                        "magic-disabled"
                    )
            ) {

                return;

            }

            botao.classList.remove(
                "album-heart-pop"
            );

            void botao.offsetWidth;

            botao.classList.add(
                "album-heart-pop"
            );

        }

        // ATUALIZAR BOTAO DO LIGHTBOX

        function atualizarLightbox() {

            const id =
                lightbox.dataset.photoId;

            const ativo =
                favoritos.has(id);

            favoritoLightbox.hidden =
                !lightbox.open || !id;

            favoritoLightbox.classList.toggle(
                "is-favorite",
                ativo
            );

            favoritoLightbox.setAttribute(
                "aria-pressed",
                String(ativo)
            );

            textoLightbox.textContent = ativo

                ? "Remover dos favoritos"

                : "Guardar nos favoritos";

        }

        // ATUALIZAR INTERFACE

        function atualizarInterface() {

            const cards = obterCards();

            let quantidade = 0;

            cards.forEach(function (card) {

                const id =
                    card.dataset.photoId;

                const ativo =
                    favoritos.has(id);

                const botao =
                    card.querySelector(
                        ".album-favorite-button"
                    );

                const nome =
                    card.querySelector(
                        ".album-card-info h3"
                    )?.textContent.trim() ||
                    "Fotografia";

                card.classList.toggle(
                    "is-album-favorite",
                    ativo
                );

                if (ativo) {

                    quantidade++;

                }

                if (botao) {

                    botao.classList.toggle(
                        "is-favorite",
                        ativo
                    );

                    botao.setAttribute(
                        "aria-pressed",
                        String(ativo)
                    );

                    const acao = ativo

                        ? "Remover dos favoritos"

                        : "Adicionar aos favoritos";

                    botao.setAttribute(

                        "aria-label",

                        `${acao}: ${nome}`

                    );

                    botao.title = acao;

                }

            });

            contador.textContent =

                `${quantidade} de ${cards.length} ` +
                "recordações favoritas";

            limpar.disabled =
                quantidade === 0;

            atualizarLightbox();

            grade.dispatchEvent(

                new CustomEvent(
                    "album:favoritos-alterados"
                )

            );

        }

        // ALTERNAR FAVORITO

        function alternarFavorito(id, botao) {

            if (!id) {

                return;

            }

            if (favoritos.has(id)) {

                favoritos.delete(id);

            } else {

                favoritos.add(id);

            }

            salvarFavoritos();

            atualizarInterface();

            animarCoracao(botao);

            // Restaurar foco caso a fotografia
            // desapareca no filtro Favoritas.

            if (
                !lightbox.open &&
                botao?.closest("[hidden]")
            ) {

                document.querySelector(
                    '[data-album-filter="favoritas"]'
                )?.focus();

            }

        }

        // CRIAR CORACOES NAS FOTOGRAFIAS

        function prepararFotografias() {

            obterCards().forEach(function (card) {

                const moldura =
                    card.querySelector(
                        ".album-photo-frame"
                    );

                if (
                    !moldura ||
                    moldura.querySelector(
                        ".album-favorite-button"
                    )
                ) {

                    return;

                }

                const botao =
                    document.createElement("button");

                botao.type = "button";

                botao.className =
                    "album-favorite-button";

                botao.setAttribute(
                    "aria-pressed",
                    "false"
                );

                const coracao =
                    document.createElement("img");

                coracao.src =
                    "img/icones/coracao.png";

                coracao.alt = "";

                coracao.draggable = false;

                botao.appendChild(coracao);

                moldura.appendChild(botao);

            });

            atualizarInterface();

        }

        // CLIQUE NO CORACAO DA FOTOGRAFIA

        grade.addEventListener(

            "click",

            function (evento) {

                const botao =
                    evento.target.closest(
                        ".album-favorite-button"
                    );

                if (!botao) {

                    return;

                }

                const card =
                    botao.closest(".album-card");

                alternarFavorito(

                    card?.dataset.photoId,

                    botao

                );

            }

        );

        // FAVORITAR DENTRO DO LIGHTBOX

        favoritoLightbox.addEventListener(

            "click",

            function () {

                if (!lightbox.open) {

                    return;

                }

                alternarFavorito(

                    lightbox.dataset.photoId,

                    favoritoLightbox

                );

            }

        );

        // LIMPAR TODOS OS FAVORITOS

        limpar.addEventListener(

            "click",

            function () {

                if (!favoritos.size) {

                    return;

                }

                favoritos.clear();

                salvarFavoritos();

                atualizarInterface();

                document.querySelector(
                    '[data-album-filter="todas"]'
                )?.focus();

            }

        );

        // SINCRONIZAR COM A NAVEGACAO
        // DO LIGHTBOX

        const observadorLightbox =
            new MutationObserver(

                atualizarLightbox

            );

        observadorLightbox.observe(lightbox, {

            attributes: true,

            attributeFilter: [

                "open",

                "data-photo-id"

            ]

        });

        // PREPARAR NOVAS FOTOGRAFIAS

        const observadorGrade =
            new MutationObserver(

                prepararFotografias

            );

        observadorGrade.observe(grade, {

            childList: true

        });

        // REMOVER CLASSE DA ANIMACAO

        document.addEventListener(

            "animationend",

            function (evento) {

                if (
                    evento.animationName ===
                    "albumHeartPop"
                ) {

                    evento.target.closest(
                        ".album-heart-pop"
                    )?.classList.remove(
                        "album-heart-pop"
                    );

                }

            }

        );

        // SINCRONIZAR ENTRE ABAS

        window.addEventListener(

            "storage",

            function (evento) {

                if (
                    evento.key !== CHAVE &&
                    evento.key !== null
                ) {

                    return;

                }

                try {

                    const dados = JSON.parse(

                        localStorage.getItem(CHAVE) ||
                        "[]"

                    );

                    favoritos = new Set(

                        Array.isArray(dados)

                            ? dados.filter(
                                item =>
                                    typeof item === "string"
                            )

                            : []

                    );

                    atualizarInterface();

                } catch (erro) {

                    console.warn(
                        "Falha ao sincronizar favoritos.",
                        erro
                    );

                }

            }

        );

        // FOCO AO FECHAR O LIGHTBOX

        lightbox.addEventListener(

            "close",

            function () {

                const ativo =
                    document.activeElement;

                if (
                    ativo === document.body ||
                    ativo?.closest("[hidden]")
                ) {

                    document.querySelector(
                        '.album-filter.is-active'
                    )?.focus();

                }

            }

        );

        // INICIALIZACAO
    
grade.addEventListener(

    "album:favoritos-alterados",

    function () {

        aplicarFiltro(
            filtroAtual,
            false
        );

    }

);


        painel.hidden = false;

        prepararFotografias();

        console.log(

            "🐾 Reino Felino - Favoritos do álbum iniciados.",

            obterCards().length,

            "fotografias preparadas."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarFavoritosAlbum,

            { once: true }

        );

    } else {

        iniciarFavoritosAlbum();

    }

})();


// =========================================
// ETAPA 4.1.4.5 - FAVORITOS DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarFavoritosAlbum() {

        const grade =
            document.getElementById("molyAlbumGrid");

        const painel =
            document.getElementById(
                "albumFavoritesSummary"
            );

        const contador =
            document.getElementById(
                "albumFavoritesCount"
            );

        const limpar =
            document.getElementById(
                "albumClearFavorites"
            );

        const lightbox =
            document.getElementById("albumLightbox");

        const favoritoLightbox =
            document.getElementById(
                "albumLightboxFavorite"
            );

        const textoLightbox =
            document.getElementById(
                "albumLightboxFavoriteText"
            );

        if (
            !grade ||
            !painel ||
            !contador ||
            !limpar ||
            !lightbox ||
            !favoritoLightbox ||
            !textoLightbox
        ) {

            return;

        }

        const CHAVE =
            "reinoFelinoAlbumFavoritos";

        let favoritos = new Set();

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // CARREGAR FAVORITOS SALVOS

        try {

            const dados = JSON.parse(

                localStorage.getItem(CHAVE) ||
                "[]"

            );

            if (Array.isArray(dados)) {

                favoritos = new Set(

                    dados.filter(

                        item =>
                            typeof item === "string"

                    )

                );

            }

        } catch (erro) {

            console.warn(
                "Não foi possível carregar favoritos.",
                erro
            );

        }

        // OBTER FOTOGRAFIAS

        function obterCards() {

            return Array.from(

                grade.querySelectorAll(
                    ".album-card[data-photo-id]"
                )

            );

        }

        // SALVAR FAVORITOS

        function salvarFavoritos() {

            try {

                localStorage.setItem(

                    CHAVE,

                    JSON.stringify(
                        Array.from(favoritos)
                    )

                );

            } catch (erro) {

                console.warn(
                    "Não foi possível salvar favoritos.",
                    erro
                );

            }

        }

        // ANIMACAO DO CORACAO

        function animarCoracao(botao) {

            if (
                !botao ||
                movimentoReduzido.matches ||
                document.documentElement
                    .classList.contains(
                        "magic-disabled"
                    )
            ) {

                return;

            }

            botao.classList.remove(
                "album-heart-pop"
            );

            void botao.offsetWidth;

            botao.classList.add(
                "album-heart-pop"
            );

        }

        // ATUALIZAR BOTAO DO LIGHTBOX

        function atualizarLightbox() {

            const id =
                lightbox.dataset.photoId;

            const ativo =
                favoritos.has(id);

            favoritoLightbox.hidden =
                !lightbox.open || !id;

            favoritoLightbox.classList.toggle(
                "is-favorite",
                ativo
            );

            favoritoLightbox.setAttribute(
                "aria-pressed",
                String(ativo)
            );

            textoLightbox.textContent = ativo

                ? "Remover dos favoritos"

                : "Guardar nos favoritos";

        }

        // ATUALIZAR INTERFACE

        function atualizarInterface() {

            const cards = obterCards();

            let quantidade = 0;

            cards.forEach(function (card) {

                const id =
                    card.dataset.photoId;

                const ativo =
                    favoritos.has(id);

                const botao =
                    card.querySelector(
                        ".album-favorite-button"
                    );

                const nome =
                    card.querySelector(
                        ".album-card-info h3"
                    )?.textContent.trim() ||
                    "Fotografia";

                card.classList.toggle(
                    "is-album-favorite",
                    ativo
                );

                if (ativo) {

                    quantidade++;

                }

                if (botao) {

                    botao.classList.toggle(
                        "is-favorite",
                        ativo
                    );

                    botao.setAttribute(
                        "aria-pressed",
                        String(ativo)
                    );

                    const acao = ativo

                        ? "Remover dos favoritos"

                        : "Adicionar aos favoritos";

                    botao.setAttribute(

                        "aria-label",

                        `${acao}: ${nome}`

                    );

                    botao.title = acao;

                }

            });

            contador.textContent =

                `${quantidade} de ${cards.length} ` +
                "recordações favoritas";

            limpar.disabled =
                quantidade === 0;

            atualizarLightbox();

            grade.dispatchEvent(

                new CustomEvent(
                    "album:favoritos-alterados"
                )

            );

        }

        // ALTERNAR FAVORITO

        function alternarFavorito(id, botao) {

            if (!id) {

                return;

            }

            if (favoritos.has(id)) {

                favoritos.delete(id);

            } else {

                favoritos.add(id);

            }

            salvarFavoritos();

            atualizarInterface();

            animarCoracao(botao);

            // Restaurar foco caso a fotografia
            // desapareca no filtro Favoritas.

            if (
                !lightbox.open &&
                botao?.closest("[hidden]")
            ) {

                document.querySelector(
                    '[data-album-filter="favoritas"]'
                )?.focus();

            }

        }

        // CRIAR CORACOES NAS FOTOGRAFIAS

        function prepararFotografias() {

            obterCards().forEach(function (card) {

                const moldura =
                    card.querySelector(
                        ".album-photo-frame"
                    );

                if (
                    !moldura ||
                    moldura.querySelector(
                        ".album-favorite-button"
                    )
                ) {

                    return;

                }

                const botao =
                    document.createElement("button");

                botao.type = "button";

                botao.className =
                    "album-favorite-button";

                botao.setAttribute(
                    "aria-pressed",
                    "false"
                );

                const coracao =
                    document.createElement("img");

                coracao.src =
                    "img/icones/coracao.png";

                coracao.alt = "";

                coracao.draggable = false;

                botao.appendChild(coracao);

                moldura.appendChild(botao);

            });

            atualizarInterface();

        }

        // CLIQUE NO CORACAO DA FOTOGRAFIA

        grade.addEventListener(

            "click",

            function (evento) {

                const botao =
                    evento.target.closest(
                        ".album-favorite-button"
                    );

                if (!botao) {

                    return;

                }

                const card =
                    botao.closest(".album-card");

                alternarFavorito(

                    card?.dataset.photoId,

                    botao

                );

            }

        );

        // FAVORITAR DENTRO DO LIGHTBOX

        favoritoLightbox.addEventListener(

            "click",

            function () {

                if (!lightbox.open) {

                    return;

                }

                alternarFavorito(

                    lightbox.dataset.photoId,

                    favoritoLightbox

                );

            }

        );

        // LIMPAR TODOS OS FAVORITOS

        limpar.addEventListener(

            "click",

            function () {

                if (!favoritos.size) {

                    return;

                }

                favoritos.clear();

                salvarFavoritos();

                atualizarInterface();

                document.querySelector(
                    '[data-album-filter="todas"]'
                )?.focus();

            }

        );

        // SINCRONIZAR COM A NAVEGACAO
        // DO LIGHTBOX

        const observadorLightbox =
            new MutationObserver(

                atualizarLightbox

            );

        observadorLightbox.observe(lightbox, {

            attributes: true,

            attributeFilter: [

                "open",

                "data-photo-id"

            ]

        });

        // PREPARAR NOVAS FOTOGRAFIAS

        const observadorGrade =
            new MutationObserver(

                prepararFotografias

            );

        observadorGrade.observe(grade, {

            childList: true

        });

        // REMOVER CLASSE DA ANIMACAO

        document.addEventListener(

            "animationend",

            function (evento) {

                if (
                    evento.animationName ===
                    "albumHeartPop"
                ) {

                    evento.target.closest(
                        ".album-heart-pop"
                    )?.classList.remove(
                        "album-heart-pop"
                    );

                }

            }

        );

        // SINCRONIZAR ENTRE ABAS

        window.addEventListener(

            "storage",

            function (evento) {

                if (
                    evento.key !== CHAVE &&
                    evento.key !== null
                ) {

                    return;

                }

                try {

                    const dados = JSON.parse(

                        localStorage.getItem(CHAVE) ||
                        "[]"

                    );

                    favoritos = new Set(

                        Array.isArray(dados)

                            ? dados.filter(
                                item =>
                                    typeof item === "string"
                            )

                            : []

                    );

                    atualizarInterface();

                } catch (erro) {

                    console.warn(
                        "Falha ao sincronizar favoritos.",
                        erro
                    );

                }

            }

        );

        // FOCO AO FECHAR O LIGHTBOX

        lightbox.addEventListener(

            "close",

            function () {

                const ativo =
                    document.activeElement;

                if (
                    ativo === document.body ||
                    ativo?.closest("[hidden]")
                ) {

                    document.querySelector(
                        '.album-filter.is-active'
                    )?.focus();

                }

            }

        );

        // INICIALIZACAO

        painel.hidden = false;

        prepararFotografias();

        console.log(

            "🐾 Reino Felino - Favoritos do álbum iniciados.",

            obterCards().length,

            "fotografias preparadas."

        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarFavoritosAlbum,

            { once: true }

        );

    } else {

        iniciarFavoritosAlbum();

    }

})();

