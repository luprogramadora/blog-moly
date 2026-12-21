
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

        const painel =
            document.getElementById("kittenFilters");

        const botaoTodos =
            document.getElementById("filterAll");

        const botaoFavoritos =
            document.getElementById("filterFavorites");

        const contadorTodos =
            document.getElementById("filterAllCount");

        const contadorFavoritos =
            document.getElementById("filterFavoritesCount");

        const estadoVazio =
            document.getElementById("favoritesEmpty");

        const mostrarTodos =
            document.getElementById("showAllKittens");

        const cards = Array.from(
            document.querySelectorAll(
                "#filhotes .kitten-card"
            )
        );

        if (
            !painel ||
            !botaoTodos ||
            !botaoFavoritos ||
            !contadorTodos ||
            !contadorFavoritos ||
            !estadoVazio ||
            !mostrarTodos ||
            !cards.length
        ) return;

        let filtroAtual = "todos";

        // VERIFICAR SE O FILHOTE E FAVORITO

        function ehFavorito(card) {

            return card.classList.contains(
                "is-favorite"
            );

        }

        // ATUALIZAR CONTADORES

        function atualizarContadores() {

            const quantidadeFavoritos =
                cards.filter(ehFavorito).length;

            contadorTodos.textContent =
                cards.length;

            contadorFavoritos.textContent =
                quantidadeFavoritos;

        }

        // APLICAR FILTRO SELECIONADO

        function aplicarFiltro(filtro) {

            filtroAtual = filtro;

            const exibirTodos =
                filtroAtual === "todos";

            let quantidadeVisivel = 0;

            cards.forEach(function (card) {

                const mostrar =
                    exibirTodos || ehFavorito(card);

                card.hidden = !mostrar;

                if (mostrar) {

                    quantidadeVisivel++;

                }

            });

            // ATUALIZAR BOTOES

            botaoTodos.classList.toggle(
                "is-active",
                exibirTodos
            );

            botaoFavoritos.classList.toggle(
                "is-active",
                !exibirTodos
            );

            botaoTodos.setAttribute(
                "aria-pressed",
                String(exibirTodos)
            );

            botaoFavoritos.setAttribute(
                "aria-pressed",
                String(!exibirTodos)
            );

            // EXIBIR MENSAGEM DE LISTA VAZIA

            estadoVazio.hidden =
                exibirTodos ||
                quantidadeVisivel !== 0;

            atualizarContadores();

        }

        // BOTAO TODOS

        botaoTodos.addEventListener(
            "click",
            function () {

                aplicarFiltro("todos");

            }
        );

        // BOTAO FAVORITOS

        botaoFavoritos.addEventListener(
            "click",
            function () {

                aplicarFiltro("favoritos");

            }
        );

        // VOLTAR A EXIBIR TODOS OS FILHOTES

        mostrarTodos.addEventListener(
            "click",
            function () {

                aplicarFiltro("todos");

                botaoTodos.focus({
                    preventScroll: true
                });

            }
        );

        // MONITORAR ALTERACOES NOS CORACOES

        const observador = new MutationObserver(
            function () {

                const elementoAtivo =
                    document.activeElement;

                aplicarFiltro(filtroAtual);

                if (
                    elementoAtivo &&
                    elementoAtivo.closest(
                        ".kitten-card[hidden]"
                    )
                ) {

                    botaoFavoritos.focus({
                        preventScroll: true
                    });

                }

            }
        );

        cards.forEach(function (card) {

            observador.observe(card, {

                attributes: true,

                attributeFilter: ["class"]

            });

        });

        // INICIALIZAR FILTROS

        painel.hidden = false;

        aplicarFiltro("todos");

        console.log(
            "🐾 Reino Felino - Filtro de favoritos iniciado."
        );

    }

    // AGUARDAR CARREGAMENTO DO HTML

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarFiltroFavoritos
        );

    } else {

        iniciarFiltroFavoritos();

    }

})();



/* =====================================
   MEU PEQUENO REINO FELINO
   ETAPA 4.1.3 - CONTADOR DA MATERNIDADE
===================================== */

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

        // INTEGRACAO CORRIGIDA COM OS FAVORITOS

        grade.addEventListener(
            "album:favoritos-alterados",
            function () {

                aplicarFiltro(
                    filtroAtual,
                    false
                );

            }
        );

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
            document.getElementById("albumLightboxDescription");

        const categoria =
            document.getElementById("albumLightboxCategory");

        const fechar =
            document.getElementById("albumLightboxClose");

        const mensagemErro =
            document.getElementById("albumLightboxError");

        // Executar somente na pagina da Moly.

        if (
            !grade ||
            !lightbox ||
            !imagem ||
            !titulo ||
            !descricao ||
            !categoria ||
            !fechar ||
            !mensagemErro
        ) {

            return;

        }

        let ultimoBotao = null;

        let pressionouFora = false;

        // ABRIR FOTOGRAFIA

        function abrirFotografia(card, botao) {

            const foto =
                card.querySelector(".album-photo");

            const nome =
                card.querySelector(".album-card-info h3");

            const texto =
                card.querySelector(".album-card-info p");

            const grupo =
                card.querySelector(".album-category");

            if (!foto) return;

            ultimoBotao = botao;

            mensagemErro.hidden = true;

            imagem.hidden = false;

            imagem.alt = foto.alt;

            titulo.textContent =
                nome?.textContent.trim() ||
                "Recordação especial";

            descricao.textContent =
                texto?.textContent.trim() || "";

            categoria.textContent =
                grupo?.textContent.trim() || "";

            lightbox.dataset.photoId =
                card.dataset.photoId || "";

            imagem.src =
                foto.currentSrc || foto.src;

            if (!lightbox.open) {

                lightbox.showModal();

            }

            document.documentElement.classList.add(
                "album-lightbox-open"
            );

            fechar.focus({

                preventScroll: true

            });

        }

        // FECHAR FOTOGRAFIA

        function fecharFotografia() {

            if (lightbox.open) {

                lightbox.close();

            }

            document.documentElement.classList.remove(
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

                botao.className = "album-open-photo";

                const nomeFotografia =
                    nome?.textContent.trim() ||
                    foto.alt ||
                    "Recordação especial";

                botao.setAttribute(

                    "aria-label",

                    "Ampliar fotografia: " +
                    nomeFotografia

                );

                botao.title = "Ampliar fotografia";

                const icone =
                    document.createElement("span");

                icone.className = "album-zoom-icon";

                icone.setAttribute(
                    "aria-hidden",
                    "true"
                );

                icone.innerHTML = `
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <circle
                            cx="11"
                            cy="11"
                            r="7"
                        ></circle>

                        <line
                            x1="16"
                            y1="16"
                            x2="21"
                            y2="21"
                        ></line>

                        <line
                            x1="8"
                            y1="11"
                            x2="14"
                            y2="11"
                        ></line>

                        <line
                            x1="11"
                            y1="8"
                            x2="11"
                            y2="14"
                        ></line>
                    </svg>
                `;

                botao.appendChild(icone);

                moldura.appendChild(botao);

            });

        }

        // ABRIR AO CLICAR NA FOTOGRAFIA

        grade.addEventListener(

            "click",

            function (evento) {

                const botao =
                    evento.target.closest(
                        ".album-open-photo"
                    );

                if (!botao) return;

                const card =
                    botao.closest(".album-card");

                if (!card || card.hidden) return;

                abrirFotografia(card, botao);

            }

        );

        // FECHAR PELO BOTAO X

        fechar.addEventListener(

            "click",

            fecharFotografia

        );

        // FECHAR COM A TECLA ESC

        lightbox.addEventListener(

            "cancel",

            function (evento) {

                evento.preventDefault();

                fecharFotografia();

            }

        );

        // IDENTIFICAR CLIQUE FORA DA JANELA

        lightbox.addEventListener(

            "pointerdown",

            function (evento) {

                pressionouFora =
                    evento.target === lightbox;

            }

        );

        lightbox.addEventListener(

            "click",

            function (evento) {

                if (
                    pressionouFora &&
                    evento.target === lightbox
                ) {

                    fecharFotografia();

                }

                pressionouFora = false;

            }

        );

        // TRATAR ERRO DE CARREGAMENTO

        imagem.addEventListener(

            "error",

            function () {

                if (!lightbox.open) return;

                imagem.hidden = true;

                mensagemErro.hidden = false;

            }

        );

        // RESTAURAR IMAGEM APOS CARREGAMENTO

        imagem.addEventListener(

            "load",

            function () {

                imagem.hidden = false;

                mensagemErro.hidden = true;

            }

        );

        // LIMPAR INFORMACOES AO FECHAR

        lightbox.addEventListener(

            "close",

            function () {

                if (lightbox.open) return;

                document.documentElement
                    .classList.remove(
                        "album-lightbox-open"
                    );

                imagem.removeAttribute("src");

                imagem.alt = "";

                imagem.hidden = false;

                mensagemErro.hidden = true;

                delete lightbox.dataset.photoId;

                pressionouFora = false;

                // Restaurar o foco da fotografia.

                if (
                    ultimoBotao &&
                    ultimoBotao.isConnected &&
                    !ultimoBotao.closest("[hidden]")
                ) {

                    ultimoBotao.focus({

                        preventScroll: true

                    });

                }

                ultimoBotao = null;

            }

        );

        // MONITORAR NOVAS FOTOGRAFIAS

        const observador = new MutationObserver(

            prepararFotografias

        );

        observador.observe(grade, {

            childList: true

        });

        // INICIALIZAR LIGHTBOX

        prepararFotografias();

        console.log(

            "🐾 Reino Felino - Lightbox do álbum iniciado."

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
// ETAPA 4.1.4.4 - NAVEGACAO DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarNavegacaoAlbum() {

        const el = id => document.getElementById(id);

        const grade = el("molyAlbumGrid"),
            lightbox = el("albumLightbox"),
            imagem = el("albumLightboxImage"),
            titulo = el("albumLightboxTitle"),
            descricao = el("albumLightboxDescription"),
            categoria = el("albumLightboxCategory"),
            erro = el("albumLightboxError"),
            anterior = el("albumPrevious"),
            proxima = el("albumNext"),
            contador = el("albumLightboxCounter"),
            navegacao = el("albumLightboxNavigation"),
            pontos = el("albumLightboxDots"),
            ajuda = el("albumNavigationHelp"),
            moldura = lightbox?.querySelector(
                ".album-lightbox-frame"
            );

        if (![grade, lightbox, imagem, titulo,
            descricao, categoria, erro, anterior,
            proxima, contador, navegacao, pontos,
            ajuda, moldura].every(Boolean)) return;

        let fotos = [];
        let indice = 0;
        let toque = null;

        const reduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        // ATUALIZAR CONTROLES

        function atualizar() {

            contador.textContent =
                `${fotos.length ? indice + 1 : 0} / ${fotos.length}`;

            anterior.disabled =
                proxima.disabled = fotos.length <= 1;

            navegacao.hidden = !fotos.length;

            pontos.hidden =
                ajuda.hidden = fotos.length <= 1;

            Array.from(pontos.children).forEach((b, i) => {

                b.classList.toggle(
                    "is-active",
                    i === indice
                );

                b.setAttribute(
                    "aria-pressed",
                    String(i === indice)
                );

            });

        }

        // MOSTRAR FOTOGRAFIA

        function mostrar(i) {

            if (!lightbox.open || !fotos.length) return;

            indice = (i + fotos.length) % fotos.length;

            const card = fotos[indice];

            const foto = card.querySelector(".album-photo");

            erro.hidden = true;

            imagem.hidden = false;

            imagem.alt = foto.alt;

            titulo.textContent =
                card.querySelector(".album-card-info h3")
                    ?.textContent.trim() ||
                "Recordação especial";

            descricao.textContent =
                card.querySelector(".album-card-info p")
                    ?.textContent.trim() || "";

            categoria.textContent =
                card.querySelector(".album-category")
                    ?.textContent.trim() || "Álbum Real";

            lightbox.dataset.photoId =
                card.dataset.photoId || "";

            imagem.src = foto.currentSrc || foto.src;

            atualizar();

            imagem.classList.remove("album-photo-change");

            if (
                !reduzido.matches &&
                !document.documentElement.classList.contains(
                    "magic-disabled"
                )
            ) {

                void imagem.offsetWidth;

                imagem.classList.add("album-photo-change");

            }

        }

        // PREPARAR FOTOGRAFIAS VISIVEIS

        function preparar() {

            if (!lightbox.open) return;

            fotos = Array.from(
                grade.querySelectorAll(
                    ".album-card:not([hidden])"
                )
            ).filter(c => c.querySelector(".album-photo"));

            indice = Math.max(
                0,
                fotos.findIndex(
                    c => c.dataset.photoId ===
                        lightbox.dataset.photoId
                )
            );

            pontos.replaceChildren();

            fotos.forEach((c, i) => {

                const b = document.createElement("button");

                b.type = "button";

                b.className = "album-dot";

                b.dataset.albumIndex = i;

                b.textContent = i + 1;

                b.setAttribute(
                    "aria-label",
                    `Fotografia ${i + 1}`
                );

                b.addEventListener(
                    "click",
                    () => mostrar(i)
                );

                pontos.appendChild(b);

            });

            atualizar();

        }

        // BOTOES ANTERIOR E PROXIMA

        anterior.addEventListener(
            "click",
            () => mostrar(indice - 1)
        );

        proxima.addEventListener(
            "click",
            () => mostrar(indice + 1)
        );

        // MONITORAR ABERTURA DO LIGHTBOX

        new MutationObserver(() => {

            if (lightbox.open) preparar();

        }).observe(lightbox, {

            attributes: true,

            attributeFilter: ["open"]

        });

        // LIMPAR NAVEGACAO AO FECHAR

        lightbox.addEventListener("close", () => {

            navegacao.hidden =
                pontos.hidden =
                ajuda.hidden = true;

            fotos = [];

            toque = null;

            imagem.classList.remove("album-photo-change");

        });

        // NAVEGACAO PELO TECLADO

        lightbox.addEventListener("keydown", e => {

            if (
                !lightbox.open ||
                e.ctrlKey ||
                e.altKey ||
                e.metaKey ||
                !fotos.length
            ) return;

            const destinos = {

                ArrowLeft: indice - 1,

                ArrowRight: indice + 1,

                Home: 0,

                End: fotos.length - 1

            };

            if (Object.hasOwn(destinos, e.key)) {

                e.preventDefault();

                mostrar(destinos[e.key]);

            }

        });

        // GESTOS EM CELULARES

        moldura.addEventListener("touchstart", e => {

            toque = e.touches.length === 1

                ? {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY
                }

                : null;

        }, { passive: true });

        moldura.addEventListener("touchmove", e => {

            if (e.touches.length !== 1) {

                toque = null;

            }

        }, { passive: true });

        moldura.addEventListener("touchcancel", () => {

            toque = null;

        });

        moldura.addEventListener("touchend", e => {

            if (!toque || !e.changedTouches.length) return;

            const dx =
                e.changedTouches[0].clientX - toque.x;

            const dy =
                e.changedTouches[0].clientY - toque.y;

            toque = null;

            if (
                Math.abs(dx) >= 50 &&
                Math.abs(dx) > 1.5 * Math.abs(dy) &&
                fotos.length > 1
            ) {

                mostrar(indice + (dx < 0 ? 1 : -1));

            }

        }, { passive: true });

        imagem.addEventListener("animationend", () => {

            imagem.classList.remove("album-photo-change");

        });

        console.log(
            "🐾 Reino Felino - Navegação do álbum iniciada."
        );

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            iniciarNavegacaoAlbum,
            { once: true }
        );

    } else {

        iniciarNavegacaoAlbum();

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

        const CHAVE = "reinoFelinoAlbumFavoritos";

        let favoritos = new Set();

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        // CARREGAR FAVORITOS SALVOS

        try {

            const dados = JSON.parse(
                localStorage.getItem(CHAVE) || "[]"
            );

            if (Array.isArray(dados)) {

                favoritos = new Set(
                    dados.filter(
                        item => typeof item === "string"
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
                    JSON.stringify(Array.from(favoritos))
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
                    .classList.contains("magic-disabled")
            ) {

                return;

            }

            botao.classList.remove("album-heart-pop");

            void botao.offsetWidth;

            botao.classList.add("album-heart-pop");

        }

        // ATUALIZAR BOTAO DO LIGHTBOX

        function atualizarLightbox() {

            const id = lightbox.dataset.photoId;

            const ativo = favoritos.has(id);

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

                const id = card.dataset.photoId;

                const ativo = favoritos.has(id);

                const botao = card.querySelector(
                    ".album-favorite-button"
                );

                const nome = card.querySelector(
                    ".album-card-info h3"
                )?.textContent.trim() || "Fotografia";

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

            limpar.disabled = quantidade === 0;

            atualizarLightbox();

            grade.dispatchEvent(
                new CustomEvent(
                    "album:favoritos-alterados"
                )
            );

        }

        // ALTERNAR FAVORITO

        function alternarFavorito(id, botao) {

            if (!id) return;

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

                const moldura = card.querySelector(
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

                coracao.src = "img/icones/coracao.png";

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

                const botao = evento.target.closest(
                    ".album-favorite-button"
                );

                if (!botao) return;

                const card = botao.closest(".album-card");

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

                if (!lightbox.open) return;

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

                if (!favoritos.size) return;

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
            new MutationObserver(atualizarLightbox);

        observadorLightbox.observe(lightbox, {

            attributes: true,

            attributeFilter: [
                "open",
                "data-photo-id"
            ]

        });

        // PREPARAR NOVAS FOTOGRAFIAS

        const observadorGrade =
            new MutationObserver(prepararFotografias);

        observadorGrade.observe(grade, {

            childList: true

        });

        // REMOVER CLASSE DA ANIMACAO

        document.addEventListener(
            "animationend",
            function (evento) {

                if (
                    evento.animationName === "albumHeartPop"
                ) {

                    evento.target.closest(
                        ".album-heart-pop"
                    )?.classList.remove("album-heart-pop");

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
                        localStorage.getItem(CHAVE) || "[]"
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

                const ativo = document.activeElement;

                if (
                    ativo === document.body ||
                    ativo?.closest("[hidden]")
                ) {

                    document.querySelector(
                        ".album-filter.is-active"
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
// ETAPA 4.1.4.6
// MODO APRESENTACAO DO ALBUM REAL
// =========================================

(function () {

    "use strict";

    function iniciarApresentacaoAlbum() {

        const el = id =>
            document.getElementById(id);

        const lightbox =
            el("albumLightbox");

        const painel =
            el("albumSlideshow");

        const botao =
            el("albumSlideshowToggle");

        const icone =
            el("albumSlideshowIcon");

        const texto =
            el("albumSlideshowText");

        const velocidade =
            el("albumSlideshowSpeed");

        const progresso =
            el("albumSlideshowProgress");

        const barra =
            el("albumSlideshowBar");

        const status =
            el("albumSlideshowStatus");

        const proxima =
            el("albumNext");

        const pontos =
            el("albumLightboxDots");

        // EXECUTAR SOMENTE NA PAGINA DA MOLY

        if (
            !lightbox ||
            !painel ||
            !botao ||
            !icone ||
            !texto ||
            !velocidade ||
            !progresso ||
            !barra ||
            !status ||
            !proxima ||
            !pontos
        ) {

            return;

        }


        // =================================
        // CONFIGURACOES
        // =================================

        const velocidadesPermitidas = [

            3000,
            5000,
            8000

        ];

        const movimentoReduzido =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );

        let reproduzindo = false;

        let animacao = null;

        let inicio = 0;

        let duracao = 5000;

        let ultimoPercentual = -1;


        // =================================
        // OBTER QUANTIDADE DE FOTOGRAFIAS
        // =================================

        function quantidadeFotografias() {

            return pontos.querySelectorAll(
                ".album-dot"
            ).length;

        }


        // =================================
        // VERIFICAR DISPONIBILIDADE
        // =================================

        function podeReproduzir() {

            return (

                lightbox.open &&

                !document.hidden &&

                quantidadeFotografias() > 1 &&

                !proxima.disabled

            );

        }


        // =================================
        // ATUALIZAR VELOCIDADE
        // =================================

        function obterVelocidade() {

            const valor =
                Number(velocidade.value);

            return velocidadesPermitidas.includes(valor)

                ? valor

                : 5000;

        }


        // =================================
        // ATUALIZAR BARRA DE PROGRESSO
        // =================================

        function atualizarProgresso(valor) {

            const percentual = Math.max(

                0,

                Math.min(100, valor)

            );

            const arredondado =
                Math.floor(percentual);

            if (
                movimentoReduzido.matches ||
                document.documentElement.classList.contains(
                    "magic-disabled"
                )
            ) {

                barra.style.width =
                    `${arredondado}%`;

            } else {

                barra.style.width =
                    `${percentual}%`;

            }

            if (
                arredondado !== ultimoPercentual
            ) {

                progresso.setAttribute(

                    "aria-valuenow",

                    String(arredondado)

                );

                ultimoPercentual =
                    arredondado;

            }

        }


        // =================================
        // CANCELAR TEMPORIZADOR
        // =================================

        function cancelarAnimacao() {

            if (animacao !== null) {

                cancelAnimationFrame(animacao);

                animacao = null;

            }

        }


        // =================================
        // ATUALIZAR INTERFACE
        // =================================

        function atualizarInterface(mensagem) {

            painel.classList.toggle(

                "is-playing",

                reproduzindo

            );

            botao.setAttribute(

                "aria-pressed",

                String(reproduzindo)

            );

            icone.textContent =
                reproduzindo ? "Ⅱ" : "▶";

            texto.textContent =
                reproduzindo ? "Pausar" : "Reproduzir";

            const disponivel =
                quantidadeFotografias() > 1 &&
                !proxima.disabled;

            botao.disabled = !disponivel;

            velocidade.disabled = !disponivel;

            if (!disponivel) {

                status.textContent =
                    "São necessárias pelo menos duas fotografias.";

                return;

            }

            status.textContent = mensagem ||

                (

                    reproduzindo

                        ? "Apresentação em andamento..."

                        : "Apresentação pausada"

                );

        }


        // =================================
        // PAUSAR APRESENTACAO
        // =================================

        function pausar(mensagem) {

            reproduzindo = false;

            cancelarAnimacao();

            atualizarProgresso(0);

            atualizarInterface(mensagem);

        }


        // =================================
        // EXECUTAR APRESENTACAO
        // =================================

        function executar(agora) {

            animacao = null;

            if (!reproduzindo) {

                return;

            }

            if (!podeReproduzir()) {

                pausar();

                return;

            }

            const tempoDecorrido =
                agora - inicio;

            const percentual =
                tempoDecorrido / duracao * 100;

            atualizarProgresso(percentual);

            // AVANCAR PARA PROXIMA FOTOGRAFIA

            if (tempoDecorrido >= duracao) {

                inicio = agora;

                atualizarProgresso(0);

                // Reutilizar a navegacao existente.
                // Assim, os filtros sao respeitados.

                proxima.click();

            }

            if (
                reproduzindo &&
                animacao === null
            ) {

                animacao =
                    requestAnimationFrame(executar);

            }

        }


        // =================================
        // REINICIAR CONTAGEM
        // =================================

        function reiniciarContagem() {

            cancelarAnimacao();

            duracao = obterVelocidade();

            inicio = performance.now();

            atualizarProgresso(0);

            if (reproduzindo) {

                animacao =
                    requestAnimationFrame(executar);

            }

        }


        // =================================
        // INICIAR APRESENTACAO
        // =================================

        function reproduzir() {

            if (
                reproduzindo ||
                !podeReproduzir()
            ) {

                return;

            }

            reproduzindo = true;

            atualizarInterface();

            reiniciarContagem();

        }


        // =================================
        // BOTAO REPRODUZIR E PAUSAR
        // =================================

        botao.addEventListener(

            "click",

            function () {

                if (reproduzindo) {

                    pausar();

                } else {

                    reproduzir();

                }

            }

        );


        // =================================
        // ALTERAR VELOCIDADE
        // =================================

        velocidade.addEventListener(

            "change",

            function () {

                duracao = obterVelocidade();

                if (reproduzindo) {

                    reiniciarContagem();

                    atualizarInterface();

                } else {

                    atualizarProgresso(0);

                }

            }

        );


        // =================================
        // ABERTURA DO LIGHTBOX
        // =================================

        function prepararApresentacao() {

            pausar();

            painel.hidden = false;

            atualizarInterface();

        }


        // =================================
        // FECHAMENTO DO LIGHTBOX
        // =================================

        function encerrarApresentacao() {

            pausar();

            painel.hidden = true;

        }


        // =================================
        // MONITORAR NAVEGACAO
        // =================================

        const observadorLightbox =
            new MutationObserver(

                function (alteracoes) {

                    const mudouAbertura =
                        alteracoes.some(

                            item =>
                                item.attributeName === "open"

                        );

                    if (mudouAbertura) {

                        if (lightbox.open) {

                            prepararApresentacao();

                        } else {

                            encerrarApresentacao();

                        }

                        return;

                    }

                    // Reiniciar o tempo quando
                    // a fotografia for alterada.

                    if (
                        lightbox.open &&
                        reproduzindo
                    ) {

                        reiniciarContagem();

                    }

                }

            );

        observadorLightbox.observe(

            lightbox,

            {

                attributes: true,

                attributeFilter: [

                    "open",

                    "data-photo-id"

                ]

            }

        );


        // =================================
        // MONITORAR QUANTIDADE DE FOTOGRAFIAS
        // =================================

        const observadorPontos =
            new MutationObserver(

                function () {

                    if (!lightbox.open) {

                        return;

                    }

                    if (
                        reproduzindo &&
                        !podeReproduzir()
                    ) {

                        pausar();

                    } else {

                        atualizarInterface();

                    }

                }

            );

        observadorPontos.observe(

            pontos,

            {

                childList: true

            }

        );


        // =================================
        // PAUSAR AO TROCAR DE ABA
        // =================================

        document.addEventListener(

            "visibilitychange",

            function () {

                if (
                    document.hidden &&
                    reproduzindo
                ) {

                    pausar(
                        "Apresentação pausada ao sair da aba."
                    );

                }

            }

        );


        // =================================
        // ENCERRAR AO SAIR DA PAGINA
        // =================================

        window.addEventListener(

            "pagehide",

            function () {

                pausar();

            }

        );


        // =================================
        // GARANTIR ENCERRAMENTO DO LIGHTBOX
        // =================================

        lightbox.addEventListener(

            "close",

            function () {

                if (!lightbox.open) {

                    encerrarApresentacao();

                }

            }

        );


        // =================================
        // INICIALIZACAO
        // =================================

        atualizarProgresso(0);

        atualizarInterface();

        painel.hidden = !lightbox.open;

        console.log(

            "🐾 Reino Felino - Modo apresentação iniciado."

        );

    }


    // =====================================
    // AGUARDAR CARREGAMENTO DA PAGINA
    // =====================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            iniciarApresentacaoAlbum,

            { once: true }

        );

    } else {

        iniciarApresentacaoAlbum();

    }

})();

// FIM - MODO APRESENTACAO
