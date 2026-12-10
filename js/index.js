document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin, RoughEase, ExpoScaleEase, SlowMo, CustomEase)

    // página de um cliente (cliente.html?c=...): só os projetos dele
    if (document.body.dataset.pagina === "cliente" && !setupPaginaCliente()) return

    if (document.querySelector(".juworks")) {
    let juworksTween = gsap.fromTo('.juworks', .6, {
        opacity: 0,
        x: -16
    }, {
        opacity: 1,
        x: 0,
        ease: "power2.out",
        stagger: 0.18
    });

    juworksTween.delay(.4)
    juworksTween.play()
    }

    renderFiltros()
    renderProjetos("todos", false)
    document.getElementById("carregar-mais").addEventListener("click", carregarMais)
    if (document.getElementById("clientes-lista")) renderClientes()
    setupModal()
    setupLinhaTempo()
    setupMenu()
    setupContato()

    gsap.fromTo(".project-card",
        { y: 15, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: .4,
            ease: "expo.out",
            stagger: .06,
            scrollTrigger: {
                trigger: "#projetos-grid",
                start: "top 75%",
                toggleActions: "play none none none"
            }
        }
    )

    if (document.querySelector(".cliente")) gsap.fromTo(".cliente",
        { y: 20, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: .5,
            ease: "back.out(2)",
            stagger: .06,
            scrollTrigger: {
                trigger: "#clientes",
                start: "top 70%",
                toggleActions: "play none none none"
            }
        }
    )
})

let filtroAtual = "todos"
// na página de um cliente vira só os projetos dele (ver setupPaginaCliente)
let projetosBase = PROJETOS
let listaAtual = PROJETOS
let indiceAtual = 0
let visiveis = 0

// Quantos cards entram de cada vez, conforme o número de colunas do grid:
// 4 colunas (desktop) 12, 3 colunas 10, 2 colunas (tablet) 8, 1 coluna (celular) 6;
// completarFundo ainda soma alguns cards pra fechar o fundo do grid reto.
// A primeira leva nunca é menor que o número de clientes do filtro, pra caber
// um projeto de cada (a lista já começa com um de cada, ver intercalarPorCliente).
function colunasDoGrid() {
    const grid = document.getElementById("projetos-grid")
    return parseInt(getComputedStyle(grid).getPropertyValue("--cols")) || 1
}

function tamanhoPagina(lista) {
    const cols = colunasDoGrid()
    const base = { 2: 8, 3: 10, 4: 12 }[cols] || 12
    // na página de um cliente são poucos projetos: aparecem todos de uma vez
    if (projetosBase !== PROJETOS) return Math.max(base, projetosBase.length)
    if (!lista) return base
    return Math.max(base, new Set(lista.map(p => p.cliente)).size)
}

// Os verticais ocupam 3 linhas, então cortar o grid num número qualquer de
// cards deixa colunas de alturas diferentes no fim. Isto simula o posicionamento
// do CSS (grid-auto-flow: dense) dos `n` primeiros cards e, enquanto sobrar
// buraco no fim, puxa pra frente o próximo card horizontal da lista (que o CSS
// encaixa no primeiro buraco). Devolve o novo `n`; muda a ordem de `lista`.
// A posição de cada card só depende dos anteriores, então as levas seguintes
// continuam encaixando.
function completarFundo(lista, n) {
    const cols = colunasDoGrid()
    n = Math.min(n, lista.length)
    if (cols === 1) return n

    const ocupado = new Set()
    let linhas = 0
    const posicionar = p => {
        const altura = p.formato === "vertical" ? 3 : 1
        for (let r = 0; ; r++) {
            for (let c = 0; c < cols; c++) {
                let cabe = true
                for (let k = 0; k < altura; k++) if (ocupado.has((r + k) * cols + c)) cabe = false
                if (!cabe) continue
                for (let k = 0; k < altura; k++) ocupado.add((r + k) * cols + c)
                linhas = Math.max(linhas, r + altura)
                return
            }
        }
    }
    lista.slice(0, n).forEach(posicionar)

    while (ocupado.size < linhas * cols && n < lista.length) {
        // de preferência um horizontal de cliente diferente do último card
        const resto = lista.slice(n)
        const anterior = lista[n - 1].cliente
        const p = resto.find(x => x.formato !== "vertical" && x.cliente !== anterior)
            || resto.find(x => x.formato !== "vertical")
        if (!p) break
        lista.splice(lista.indexOf(p), 1)
        lista.splice(n, 0, p)
        posicionar(p)
        n++
    }
    return n
}

function thumbDe(p) {
    if (p.thumb) return p.thumb
    return p.platform === "youtube" ? `https://i.ytimg.com/vi/${p.id}/hqdefault.jpg` : ""
}

function metaDe(p) {
    return [p.cliente && CLIENTES[p.cliente].nome, p.ano].filter(Boolean).join(" · ")
}

function embedDe(p) {
    if (p.platform === "vimeo") return `https://player.vimeo.com/video/${p.id}?autoplay=1`
    if (p.platform === "instagram") return `https://www.instagram.com/reel/${p.id}/embed/`
    return `https://www.youtube.com/embed/${p.id}?autoplay=1&rel=0`
}

// Espalha os projetos de cada cliente ao longo da lista, pra nunca ficarem
// vários do mesmo cliente seguidos. A cada passo escolhe o cliente cujo próximo
// projeto está mais "atrasado" em relação à posição ideal (k + .5) / n, sem
// repetir o último cliente. Quando um cliente tem mais projetos que todos os
// outros juntos, a repetição é inevitável: aí ela só acontece quando ele está
// atrasado, então os pares ficam espalhados em vez de amontoados no fim.
// Todo cliente aparece nas primeiras `primeiraLeva` posições (a primeira leva
// do grid, ver tamanhoPagina): quando as vagas que sobram nessa leva só dão
// pros clientes que ainda não apareceram, eles entram na frente.
// Dentro de cada cliente a ordem de projects.js é mantida.
function intercalarPorCliente(lista, primeiraLeva = lista.length) {
    const grupos = new Map()
    lista.forEach(p => {
        if (!grupos.has(p.cliente)) grupos.set(p.cliente, { itens: [], k: 0, ordem: grupos.size })
        grupos.get(p.cliente).itens.push(p)
    })

    const total = lista.length
    const ideal = g => (g.k + .5) / g.itens.length
    const resultado = []
    let ultimo = null
    let seguidos = 0

    while (resultado.length < total) {
        const vivos = [...grupos.values()].filter(g => g.k < g.itens.length)
        let candidatos = vivos.filter(g => g !== ultimo)

        const faltam = vivos.filter(g => g.k === 0)
        const vagas = primeiraLeva - resultado.length
        if (faltam.length && faltam.length >= vagas) {
            candidatos = faltam
        } else if (ultimo && ultimo.k < ultimo.itens.length) {
            const sobra = ultimo.itens.length - ultimo.k
            const outros = total - resultado.length - sobra
            // repete o último só se for inevitável, se ele estiver atrasado e nunca 3 seguidos
            if (sobra > outros && seguidos < 2 && ideal(ultimo) * total <= resultado.length + .5) candidatos = vivos
            // se não repetir agora, mais pra frente sobrariam 3 ou mais dele seguidos
            if (seguidos < 2 && sobra > 2 * outros) candidatos = [ultimo]
        }
        if (!candidatos.length) candidatos = vivos

        candidatos.sort((a, b) => ideal(a) - ideal(b) || a.ordem - b.ordem)
        const g = candidatos[0]
        resultado.push(g.itens[g.k++])
        seguidos = g === ultimo ? seguidos + 1 : 1
        ultimo = g
    }
    return resultado
}

function projetosDoFiltro(filtro) {
    const lista = filtro === "todos" ? projetosBase : projetosBase.filter(p => p.funcoes.includes(filtro))
    return intercalarPorCliente(lista, tamanhoPagina(lista))
}

// Na página de um cliente não tem o filtro "todos": começa sem filtro marcado
// (mostra tudo) e clicar no filtro ativo de novo desmarca.
function renderFiltros() {
    const wrap = document.getElementById("filtros")
    const paginaCliente = projetosBase !== PROJETOS
    const opcoes = [...(paginaCliente ? [] : [["todos", "todos"]]), ...Object.entries(FUNCOES)]

    wrap.innerHTML = opcoes
        .map(([chave, nome]) => [chave, nome, projetosDoFiltro(chave).length])
        .filter(([, , qtd]) => qtd > 0)
        .map(([chave, nome, qtd]) => `
            <button type="button" class="filtro syne${chave === filtroAtual ? " ativo" : ""}" data-filtro="${chave}" aria-pressed="${chave === filtroAtual}">
                ${nome}
            </button>`)
        .join("")

    wrap.querySelectorAll(".filtro").forEach(btn => {
        btn.addEventListener("click", () => {
            if (btn.dataset.filtro === filtroAtual) {
                if (!paginaCliente) return
                filtroAtual = "todos"
            } else {
                filtroAtual = btn.dataset.filtro
            }
            wrap.querySelectorAll(".filtro").forEach(b => {
                const ativo = b.dataset.filtro === filtroAtual
                b.classList.toggle("ativo", ativo)
                b.setAttribute("aria-pressed", ativo)
            })
            renderProjetos(filtroAtual, true)
        })
    })
}

function cardDe(p, i) {
    return `
            <button type="button" class="project-card text-start${p.formato === "vertical" ? " vertical" : ""}" data-index="${i}">
                <div class="project-thumb">
                    ${thumbDe(p)
                        ? `<img src="${thumbDe(p)}" alt="" loading="lazy">`
                        : `<span class="project-sem-thumb" aria-hidden="true"><i class="bi bi-${p.platform === "instagram" ? "instagram" : "film"}"></i></span>`}
                    <span class="project-play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
                    <div class="project-info">
                        <p class="project-title bona-nova">${p.titulo}</p>
                        <p class="project-meta syne">${metaDe(p)}</p>
                    </div>
                </div>
            </button>`
}

// Desenha os cards de listaAtual[de..ate) no fim do grid e devolve os novos elementos
function adicionarCards(de, ate) {
    const grid = document.getElementById("projetos-grid")
    grid.insertAdjacentHTML("beforeend", listaAtual.slice(de, ate).map((p, k) => cardDe(p, de + k)).join(""))
    const novos = [...grid.children].slice(de)
    novos.forEach(card => card.addEventListener("click", () => abrirModal(Number(card.dataset.index))))
    return novos
}

function atualizarBotaoMais() {
    const botao = document.getElementById("carregar-mais")
    const restantes = listaAtual.length - visiveis
    botao.hidden = restantes <= 0
    botao.querySelector(".carregar-mais-qtd").textContent = restantes
}

function renderProjetos(filtro, animar) {
    const grid = document.getElementById("projetos-grid")
    listaAtual = projetosDoFiltro(filtro)

    const desenhar = () => {
        grid.innerHTML = ""
        // a primeira leva tem pelo menos tamanhoPagina cards: é lá que estão todos os clientes
        visiveis = completarFundo(listaAtual, tamanhoPagina(listaAtual))
        const novos = adicionarCards(0, visiveis)
        atualizarBotaoMais()

        if (animar) {
            gsap.fromTo(novos, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: "expo.out", stagger: .04 })
        }
        ScrollTrigger.refresh()
    }

    if (animar && grid.children.length) {
        gsap.to(grid.children, { opacity: 0, y: -10, duration: .15, stagger: .01, onComplete: desenhar })
    } else {
        desenhar()
    }
}

function carregarMais() {
    const de = visiveis
    visiveis = completarFundo(listaAtual, visiveis + tamanhoPagina())
    const novos = adicionarCards(de, visiveis)
    atualizarBotaoMais()

    gsap.fromTo(novos, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: .35, ease: "expo.out", stagger: .04 })
    // leva o foco do teclado pro primeiro card novo, sem pular a tela
    novos[0]?.focus({ preventScroll: true })
    ScrollTrigger.refresh()
}

// Filtros da linha do tempo do "sobre mim" (carreira, prêmios, formação).
// Abre com "carreira" selecionado. Sem filtro ativo mostra tudo; clicar no
// filtro ativo de novo desmarca.
function setupLinhaTempo() {
    const botoes = document.querySelectorAll("#linha-filtros .filtro")
    const itens = document.querySelectorAll(".linha-item")

    const aplicar = (filtro, animar) => {
        botoes.forEach(b => {
            const ativo = b.dataset.filtro === filtro
            b.classList.toggle("ativo", ativo)
            b.setAttribute("aria-pressed", ativo)
        })
        const visiveis = []
        itens.forEach(item => {
            const mostra = !filtro || item.dataset.categoria === filtro
            item.hidden = !mostra
            if (mostra) visiveis.push(item)
        })
        if (!animar) return
        gsap.fromTo(visiveis, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: .3, ease: "power2.out", stagger: .04 })
        ScrollTrigger.refresh()
    }

    botoes.forEach(btn => btn.addEventListener("click", () =>
        aplicar(btn.classList.contains("ativo") ? null : btn.dataset.filtro, true)))
    aplicar("carreira", false)
}

// Cada cliente com projetos vira um link pra página dele (cliente.html?c=...)
function renderClientes() {
    const clientes = Object.values(CLIENTES)
    const conteudo = c => `
            <img class="cliente-logo" src="${c.logo}" alt="" loading="lazy">
            <span class="cliente-nome syne">${c.nome}</span>`
    document.getElementById("clientes-lista").innerHTML = Object.entries(CLIENTES).map(([chave, c]) => {
        const daPagina = [chave, ...(c.inclui || [])]
        const temPagina = PROJETOS.some(p => daPagina.includes(p.cliente)) || c.descricao?.length
        return temPagina
            ? `<li class="cliente"><a class="cliente-link" href="cliente.html?c=${chave}" aria-label="${c.nome}: ver página do cliente">${conteudo(c)}</a></li>`
            : `<li class="cliente"><div class="cliente-link">${conteudo(c)}</div></li>`
    }).join("")

    const creditos = clientes.filter(c => c.credito).map(c => `${c.nome}: ${c.credito}`)
    document.getElementById("clientes-creditos").textContent = creditos.join(" · ")
}

let modal

function setupModal() {
    const el = document.getElementById("projetoModal")
    modal = new bootstrap.Modal(el)

    el.addEventListener("hidden.bs.modal", () => {
        document.getElementById("modal-player").innerHTML = ""
    })

    document.getElementById("modal-prev").addEventListener("click", () => mostrarProjeto(indiceAtual - 1))
    document.getElementById("modal-next").addEventListener("click", () => mostrarProjeto(indiceAtual + 1))

    el.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") mostrarProjeto(indiceAtual - 1)
        if (e.key === "ArrowRight") mostrarProjeto(indiceAtual + 1)
    })
}

function abrirModal(i) {
    mostrarProjeto(i)
    modal.show()
}

function mostrarProjeto(i) {
    const total = listaAtual.length
    indiceAtual = (i + total) % total
    const p = listaAtual[indiceAtual]
    const vertical = p.formato === "vertical"
    document.querySelector("#projetoModal .modal-dialog").classList.toggle("is-vertical", vertical)

    document.getElementById("modal-player").innerHTML = `
        <iframe src="${embedDe(p)}" title="${p.titulo}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`
    document.getElementById("modal-titulo").textContent = p.titulo
    document.getElementById("modal-meta").textContent = metaDe(p)
    document.getElementById("modal-funcoes").innerHTML = p.funcoes
        .map(f => `<span class="modal-tag syne">${FUNCOES[f]}</span>`).join("")
    document.getElementById("modal-contador").textContent = `${indiceAtual + 1} / ${total}`
}

// Menu: abre/fecha no celular, mostra o "jubu." pequeno depois do logo grande
// e destaca o link da seção que está na tela
function setupMenu() {
    const topo = document.getElementById("topo")
    const toggle = topo.querySelector(".topo-toggle")
    const links = [...topo.querySelectorAll(".topo-link")]

    const fechar = () => {
        topo.classList.remove("aberto")
        toggle.setAttribute("aria-expanded", "false")
        toggle.setAttribute("aria-label", "Abrir menu")
    }
    toggle.addEventListener("click", () => {
        const abrir = !topo.classList.contains("aberto")
        topo.classList.toggle("aberto", abrir)
        toggle.setAttribute("aria-expanded", String(abrir))
        toggle.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu")
    })
    links.forEach(a => a.addEventListener("click", fechar))
    document.addEventListener("keydown", e => { if (e.key === "Escape") fechar() })
    document.addEventListener("click", e => { if (!topo.contains(e.target)) fechar() })

    // "jubu." pequeno: aparece quando o logo grande sai de baixo da barra
    const logoGrande = document.querySelector(".hero-logo")
    if (logoGrande) {
        new IntersectionObserver(([e]) => topo.classList.toggle("rolou", !e.isIntersecting),
            { rootMargin: "-70px 0px 0px 0px" }).observe(logoGrande)
    }

    // link ativo: a seção que cruza a faixa logo abaixo da barra
    const marcar = id => links.forEach(a => {
        const ativo = a.getAttribute("href") === "#" + id
        a.classList.toggle("ativo", ativo)
        if (ativo) a.setAttribute("aria-current", "true")
        else a.removeAttribute("aria-current")
    })
    const secoes = links.map(a => a.getAttribute("href"))
        .filter(h => h.startsWith("#")).map(h => document.querySelector(h)).filter(Boolean)
    const atualizar = () => {
        if (!secoes.length) return
        const linha = 110
        // nenhum link fica ativo antes da primeira seção do menu chegar ao topo
        // (na página de um cliente, só o contato fica nesta página)
        let atual = null
        for (const s of secoes) if (s.getBoundingClientRect().top <= linha) atual = s
        // no fim da página a última seção (contato) ganha, mesmo que não chegue no topo
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) atual = secoes[secoes.length - 1]
        marcar(atual?.id)
    }
    let pendente = false
    window.addEventListener("scroll", () => {
        if (pendente) return
        pendente = true
        requestAnimationFrame(() => { pendente = false; atualizar() })
    }, { passive: true })
    window.addEventListener("resize", atualizar)
    atualizar()
}

// Formulário de contato: envia pelo FormSubmit (ver comentário no index.html)
// sem sair da página, e mostra o resultado embaixo do formulário
function setupContato() {
    const form = document.getElementById("form-contato")
    const status = document.getElementById("contato-status")
    const botao = form.querySelector(".contato-enviar")
    const campos = [...form.querySelectorAll(".contato-campo")]
    const avisar = (texto, tipo = "") => {
        status.textContent = texto
        status.className = "contato-status bona-nova " + tipo
    }

    campos.forEach(c => c.addEventListener("input", () => c.classList.remove("invalido")))

    form.addEventListener("submit", async e => {
        e.preventDefault()
        const invalidos = campos.filter(c => !c.value.trim() || !c.checkValidity())
        campos.forEach(c => c.classList.toggle("invalido", invalidos.includes(c)))
        if (invalidos.length) {
            const email = form.querySelector("#contato-email")
            avisar(invalidos.includes(email) && email.value.trim()
                ? "esse e-mail parece incompleto, dá uma olhadinha."
                : "preencha todos os campos pra eu poder te responder :)", "erro")
            invalidos[0].focus()
            return
        }

        botao.disabled = true
        avisar("enviando…")
        try {
            const dados = Object.fromEntries(new FormData(form))
            const resp = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(dados)
            })
            const json = await resp.json().catch(() => ({}))
            if (!resp.ok || String(json.success) === "false") throw new Error(json.message || resp.status)
            form.reset()
            avisar("mensagem enviada! obrigada pelo contato :)", "ok")
        } catch (erro) {
            avisar("não consegui enviar agora. tenta de novo ou me escreve em contato.jubu@gmail.com", "erro")
        } finally {
            botao.disabled = false
        }
    })
}

// Página de um cliente: lê ?c= do endereço, preenche foto, nome e infos e deixa
// no grid só os projetos dele. Cliente sem projetos (mas com texto) fica sem o
// grid. Cliente inexistente, ou sem projetos e sem texto, volta pra lista de
// clientes da página principal. Devolve false nesse caso.
function setupPaginaCliente() {
    const chave = new URLSearchParams(location.search).get("c")
    const cliente = CLIENTES[chave]
    const daPagina = [chave, ...(cliente?.inclui || [])]
    const projetos = PROJETOS.filter(p => daPagina.includes(p.cliente))
    if (!cliente || (!projetos.length && !cliente.descricao?.length)) {
        location.replace("./#clientes")
        return false
    }
    projetosBase = projetos
    listaAtual = projetos
    if (!projetos.length) {
        document.getElementById("projetos").hidden = true
        document.querySelector(".cliente-hero-rotulo").hidden = true
    }

    document.title = `Jubu | ${cliente.nome}`
    const foto = document.getElementById("cliente-foto")
    foto.src = cliente.logo
    foto.alt = `Foto de ${cliente.nome}`
    const nome = document.getElementById("cliente-nome")
    nome.textContent = cliente.nome
    const cores = ["fita-azul", "fita-rosa", "fita-laranja"]
    nome.classList.add(cores[Math.floor(Math.random() * cores.length)])

    const anos = projetos.map(p => p.ano).filter(Boolean)
    const periodo = anos.length
        ? (Math.min(...anos) === Math.max(...anos) ? `${anos[0]}` : `${Math.min(...anos)} — ${Math.max(...anos)}`)
        : ""
    document.getElementById("cliente-info").textContent = periodo

    // texto opcional do cliente (descricao em js/projects.js)
    if (cliente.descricao?.length) {
        const texto = document.getElementById("cliente-texto")
        cliente.descricao.forEach(par => {
            const p = document.createElement("p")
            p.textContent = par
            texto.append(p)
        })
        texto.hidden = false
    }

    gsap.fromTo(".cliente-hero-conteudo > *, .cliente-hero-texto:not([hidden])", { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: .6, ease: "power2.out", stagger: .12 })
    return true
}
