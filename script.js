// ============================================================
// CONFIGURAÇÃO DO SUPABASE — AFTA-PLACE
// ============================================================
const SUPABASE_URL = "https://eiwottybvuyyzddrejtw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_McUnLnI5iS2MZcl9b5tkqA_w19Op3g-";

const supabaseCliente = (typeof window.supabase !== "undefined" &&
    SUPABASE_URL.startsWith("http"))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// WhatsApp oficial da Afta-place (Moçambique +258)
const WHATSAPP_AFTA_PLACE = "258869440549";

// ============================================================
// PLANOS PAGOS PARA LOJISTAS
// ============================================================
const PLANOS_LOJA = {
    inicial: {
        nome: "Loja Inicial",
        preco: 500,
        beneficios: ["Até 30 produtos", "Página da loja no Afta-place", "Pedidos pelo WhatsApp"]
    },
    pro: {
        nome: "Loja Pro",
        preco: 1200,
        beneficios: ["Produtos ilimitados", "Destaque na vitrine", "Selo Loja Verificada"]
    },
    grossista: {
        nome: "Grossista / Empresa",
        preco: 2500,
        beneficios: ["Selo Atacado", "Venda por fardos e lotes", "Destaque na Central Grossista"]
    }
};

// ============================================================
// CATEGORIAS DE SERVIÇOS PROFISSIONAIS (preço base mensal em MT)
// O valor final depende da categoria e do pacote escolhido.
// ============================================================
const CATEGORIAS_PROFISSIONAIS = [
    {
        grupo: "Construção & Reparações",
        itens: [
            { id: "eletricista", nome: "Eletricista", base: 400 },
            { id: "canalizador", nome: "Canalizador", base: 400 },
            { id: "pedreiro", nome: "Pedreiro / Construção Civil", base: 400 },
            { id: "pintor", nome: "Pintor de Construção", base: 350 },
            { id: "carpinteiro", nome: "Carpinteiro / Marceneiro", base: 400 },
            { id: "serralheiro", nome: "Serralheiro", base: 400 },
            { id: "vidraceiro", nome: "Vidraceiro", base: 350 },
            { id: "frio", nome: "Técnico de Frio / Ar Condicionado", base: 550 }
        ]
    },
    {
        grupo: "Tecnologia",
        itens: [
            { id: "informatica", nome: "Técnico de Informática", base: 550 },
            { id: "telemoveis", nome: "Técnico de Telemóveis", base: 450 },
            { id: "programador", nome: "Programador / Criação de Websites", base: 800 },
            { id: "cctv", nome: "Instalador de CCTV / Redes", base: 600 }
        ]
    },
    {
        grupo: "Criativos & Marketing",
        itens: [
            { id: "designer", nome: "Designer Gráfico", base: 600 },
            { id: "fotografo", nome: "Fotógrafo / Videógrafo", base: 650 },
            { id: "marketing", nome: "Marketing Digital / Redes Sociais", base: 650 },
            { id: "musica", nome: "DJ / Músico para Eventos", base: 500 }
        ]
    },
    {
        grupo: "Consultoria & Escritório",
        itens: [
            { id: "contabilista", nome: "Contabilista", base: 900 },
            { id: "advogado", nome: "Advogado / Consultor Jurídico", base: 1200 },
            { id: "consultor", nome: "Consultor de Negócios", base: 900 },
            { id: "tradutor", nome: "Tradutor / Intérprete", base: 600 }
        ]
    },
    {
        grupo: "Beleza & Bem-estar",
        itens: [
            { id: "cabeleireiro", nome: "Cabeleireiro / Barbeiro", base: 350 },
            { id: "estetica", nome: "Maquilhagem / Estética / Unhas", base: 350 },
            { id: "massagista", nome: "Massagista / Terapeuta", base: 450 },
            { id: "personal", nome: "Personal Trainer", base: 450 }
        ]
    },
    {
        grupo: "Casa & Família",
        itens: [
            { id: "limpeza", nome: "Limpeza Doméstica", base: 300 },
            { id: "jardinagem", nome: "Jardinagem", base: 300 },
            { id: "baba", nome: "Babá / Cuidador(a)", base: 350 },
            { id: "cozinheiro", nome: "Cozinheiro / Catering", base: 450 },
            { id: "costureiro", nome: "Costureiro / Alfaiate", base: 350 }
        ]
    },
    {
        grupo: "Saúde & Educação",
        itens: [
            { id: "enfermeiro", nome: "Enfermeiro / Cuidados ao Domicílio", base: 700 },
            { id: "explicador", nome: "Explicador / Professor Particular", base: 400 },
            { id: "nutricionista", nome: "Nutricionista", base: 700 }
        ]
    },
    {
        grupo: "Transporte & Eventos",
        itens: [
            { id: "motorista", nome: "Motorista Particular", base: 400 },
            { id: "mudancas", nome: "Mudanças & Fretes", base: 500 },
            { id: "mecanico", nome: "Mecânico Auto", base: 550 },
            { id: "eventos", nome: "Organização & Decoração de Eventos", base: 600 }
        ]
    }
];

const PACOTES_PROFISSIONAL = {
    normal: {
        nome: "Normal",
        multiplicador: 1,
        beneficios: ["Perfil verificado", "Até 3 fotos de trabalhos", "Recomendações conforme disponibilidade"]
    },
    vip: {
        nome: "VIP",
        multiplicador: 2,
        beneficios: ["Selo VIP", "Até 10 fotos de trabalhos", "Prioridade nas recomendações", "Destaque nas pesquisas"]
    },
    diamante: {
        nome: "Diamante",
        multiplicador: 3.5,
        beneficios: ["Selo Diamante", "Fotos ilimitadas + vídeo", "Máxima prioridade nas recomendações", "Topo da categoria", "Gestor de conta dedicado"]
    }
};

// CATÁLOGO MULTI-LOJAS & PROFISSIONAIS LIBERAIS DO AFTA-PLACE
const produtos = [
    {
        id: 1,
        loja: "Urban Style MZ",
        nome: "Conjunto Streetwear Oversized",
        categoria: "vestuario",
        preco: 1450,
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        opcoes: ["Tamanho P", "Tamanho M", "Tamanho G", "Tamanho GG"]
    },
    {
        id: 2,
        loja: "Passo Firme Calçados",
        nome: "Ténis Casual Branco Urbano",
        categoria: "calcados",
        preco: 2100,
        imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        opcoes: ["Nº 39", "Nº 40", "Nº 41", "Nº 42", "Nº 43"]
    },
    {
        id: 3,
        loja: "Glamour Cosméticos",
        nome: "Kit Hidratação Facial & Sérum Vitamina C",
        categoria: "cosmeticos",
        preco: 1200,
        imagem: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
        opcoes: ["Pele Seca", "Pele Oleosa", "Todo Tipo de Pele"]
    },
    {
        id: 4,
        loja: "Essência Real Perfumaria",
        nome: "Perfume Eau de Parfum Intense 100ml",
        categoria: "perfumaria",
        preco: 2800,
        imagem: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        opcoes: ["Frasco 100ml", "Frasco 50ml"]
    },
    {
        id: 5,
        loja: "Ouro & Prata Joalharia",
        nome: "Colar Dourado Elegante Aço Inox",
        categoria: "joalharia",
        preco: 950,
        imagem: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        opcoes: ["Dourado", "Prateado"]
    },
    {
        id: 6,
        loja: "Tech Zone Eletrônicos",
        nome: "Fone Bluetooth Pro Cancelamento de Ruído",
        categoria: "eletronicos",
        preco: 1650,
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        opcoes: ["Preto", "Branco"]
    },
    {
        id: 7,
        loja: "Casa & Conforto Mobílias",
        nome: "Cadeira Moderna Escritório / Sala",
        categoria: "mobilias",
        preco: 4500,
        imagem: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500",
        opcoes: ["Cor Cinza", "Cor Preta"]
    },
    {
        id: 8,
        loja: "Bazar Tudo Aqui",
        nome: "Kit Organizadores Cozinha (6 Peças)",
        categoria: "bazar",
        preco: 650,
        imagem: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
        opcoes: ["Kit Transparente"]
    },
    {
        id: 9,
        loja: "Constrói Forte Ferragem",
        nome: "Furadeira Elétrica de Impacto 650W",
        categoria: "ferragem",
        preco: 3200,
        imagem: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500",
        opcoes: ["220V + Maleta de Brocas"]
    },
    {
        id: 10,
        loja: "Armazém Grossista Central",
        nome: "Fardo 12x T-Shirts Básicas (Revenda)",
        categoria: "grossista",
        preco: 5400,
        imagem: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500",
        opcoes: ["Cores Sortidas (P ao GG)", "Só Pretas (M ao GG)"]
    },
    {
        id: 11,
        loja: "Eletricista Verificado",
        nome: "Instalação e Manutenção Elétrica Residencial",
        categoria: "profissionais",
        preco: 1500,
        imagem: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500",
        opcoes: ["Visita Técnica + Orçamento", "Instalação Completa"]
    },
    {
        id: 12,
        loja: "Contabilista & Designer Verificados",
        nome: "Gestão Fiscal Mensal ou Identidade Visual",
        categoria: "profissionais",
        preco: 2500,
        imagem: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500",
        opcoes: ["Consultoria Contabilística", "Pacote Logotipo & Redes"]
    }
];

let carrinho = [];
let categoriaAtual = "todos";
let clienteAtivo = lerClienteGuardado();
let servicoSelecionado = null;

function lerClienteGuardado() {
    try {
        const guardado = JSON.parse(localStorage.getItem("afta_cliente_vip"));
        return guardado && typeof guardado.nome === "string" ? guardado : null;
    } catch {
        return null;
    }
}

// ============================================================
// UTILITÁRIOS
// ============================================================
function escaparHTML(valor) {
    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function urlImagemSegura(url) {
    const fallback = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500";
    return typeof url === "string" && /^https?:\/\//i.test(url) ? url : fallback;
}

function formatarMT(valor) {
    return `${Number(valor || 0).toLocaleString("pt-MZ")} MT`;
}

function abrirWhatsApp(mensagem) {
    window.open(`https://wa.me/${WHATSAPP_AFTA_PLACE}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

async function registarNoSupabase(tabela, dados) {
    if (!supabaseCliente) return;
    try {
        const { error } = await supabaseCliente.from(tabela).insert([dados]);
        if (error) console.warn(`Aviso Supabase (${tabela}):`, error.message);
    } catch (err) {
        console.warn(`Falha ao registar em ${tabela}:`, err);
    }
}

function abrirModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.style.display = "flex";
    const primeiroCampo = modal.querySelector("input, select, textarea, button");
    if (primeiroCampo) primeiroCampo.focus();
}

function fecharModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "none";
}

function encontrarCategoriaProfissional(id) {
    for (const grupo of CATEGORIAS_PROFISSIONAIS) {
        const item = grupo.itens.find(cat => cat.id === id);
        if (item) return item;
    }
    return null;
}

function calcularPrecoProfissional(categoriaId, pacoteId) {
    const categoria = encontrarCategoriaProfissional(categoriaId);
    const pacote = PACOTES_PROFISSIONAL[pacoteId];
    if (!categoria || !pacote) return 0;
    return Math.round((categoria.base * pacote.multiplicador) / 50) * 50;
}

// ============================================================
// BUSCA PRODUTOS NO SUPABASE (COM FALLBACK SEGURO)
// ============================================================
async function carregarProdutosSupabase() {
    filtrarProdutos();
    atualizarCarrinho();
    atualizarInterfaceCliente();

    if (!supabaseCliente) return;

    try {
        const { data, error } = await supabaseCliente
            .from("produtos")
            .select("id, loja, nome, categoria, preco, imagem_url, opcoes")
            .order("id", { ascending: true });

        if (error) {
            console.warn("Aviso Supabase:", error.message);
            return;
        }

        if (data && data.length > 0) {
            produtos.length = 0;
            data.forEach(item => {
                const opcoes = Array.isArray(item.opcoes)
                    ? item.opcoes
                    : String(item.opcoes || "").split(",");
                const opcoesLimpas = opcoes.map(op => String(op).trim()).filter(Boolean);

                produtos.push({
                    id: Number(item.id),
                    loja: item.loja || "Loja Parceira",
                    nome: item.nome || "Produto",
                    categoria: String(item.categoria || "bazar").toLowerCase(),
                    preco: Number(item.preco) || 0,
                    imagem: urlImagemSegura(item.imagem_url),
                    opcoes: opcoesLimpas.length ? opcoesLimpas : ["Padrão"]
                });
            });
            filtrarProdutos();
        }
    } catch (err) {
        console.warn("Usando catálogo local:", err);
    }
}

// ============================================================
// RENDERIZA VITRINE DE PRODUTOS E PROFISSIONAIS
// ============================================================
function renderizarProdutos(lista) {
    const vitrine = document.getElementById("vitrine-produtos");
    const contadorProdutos = document.getElementById("contador-produtos");
    if (!vitrine) return;

    if (contadorProdutos) {
        contadorProdutos.innerText = `${lista.length} oferta(s) disponível(is)`;
    }

    if (lista.length === 0) {
        vitrine.innerHTML = `<p class="vazio-msg">Nenhum produto, loja ou profissional encontrado para esta busca.</p>`;
        return;
    }

    vitrine.innerHTML = lista.map(produto => {
        const isServico = produto.categoria === "profissionais";
        const opcoesHTML = produto.opcoes
            .map(op => `<option value="${escaparHTML(op)}">${escaparHTML(op)}</option>`)
            .join("");

        const acao = isServico
            ? `<button type="button" class="add-btn btn-servico" onclick="abrirModalServico(${produto.id})">Solicitar via Afta-place</button>`
            : `<button type="button" class="add-btn" onclick="adicionarAoCarrinho(${produto.id})">+ Adicionar ao Carrinho</button>`;

        return `
            <article class="card-produto">
                <div class="card-img-wrapper">
                    <span class="selo-verificado">${isServico ? "Recomendado pela Afta-place" : "✓ Loja Verificada"}</span>
                    <img src="${escaparHTML(produto.imagem)}" alt="${escaparHTML(produto.nome)}" class="card-img" loading="lazy">
                </div>
                <div class="card-info">
                    <div class="badges-linha">
                        <span class="tag-categoria">${isServico ? "Serviço" : escaparHTML(produto.categoria)}</span>
                        <span class="tag-loja">${escaparHTML(produto.loja)}</span>
                    </div>
                    <h3 class="card-titulo">${escaparHTML(produto.nome)}</h3>
                    <p class="card-preco">${isServico ? "A partir de " : ""}${formatarMT(produto.preco)}</p>

                    <label class="sr-only" for="opcao-${produto.id}">Opção de ${escaparHTML(produto.nome)}</label>
                    <select id="opcao-${produto.id}" class="select-opcao">
                        ${opcoesHTML}
                    </select>
                    ${isServico ? `<p class="nota-servico">Pagamento feito directamente à Afta-place</p>` : ""}
                    ${acao}
                </div>
            </article>
        `;
    }).join("");
}

function mudarCategoria(categoria, botao) {
    categoriaAtual = categoria;
    document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("ativo"));
    const alvo = botao || document.querySelector(`.cat-btn[data-categoria="${categoria}"]`);
    if (alvo) alvo.classList.add("ativo");

    const aviso = document.getElementById("aviso-servicos");
    if (aviso) aviso.style.display = categoria === "profissionais" ? "block" : "none";

    filtrarProdutos();
    const vitrine = document.getElementById("titulo-secao");
    if (vitrine && categoria !== "todos") vitrine.scrollIntoView({ behavior: "smooth", block: "start" });
}

function filtrarProdutos() {
    const campoBusca = document.getElementById("campo-busca");
    const textoBusca = campoBusca ? campoBusca.value.trim().toLowerCase() : "";

    const filtrados = produtos.filter(produto => {
        const bateCategoria = categoriaAtual === "todos" || produto.categoria === categoriaAtual;
        const bateTexto = !textoBusca ||
            produto.nome.toLowerCase().includes(textoBusca) ||
            produto.loja.toLowerCase().includes(textoBusca) ||
            produto.categoria.toLowerCase().includes(textoBusca);
        return bateCategoria && bateTexto;
    });

    renderizarProdutos(filtrados);
}

// ============================================================
// ÁREA DO CLIENTE REGULAR (10% DE DESCONTO EM PRODUTOS)
// ============================================================
function abrirModalCliente() {
    abrirModal("modal-cliente");
}

function fecharModalCliente() {
    fecharModal("modal-cliente");
}

function salvarCliente(event) {
    event.preventDefault();
    const nome = document.getElementById("cliente-nome").value.trim();
    const telefone = document.getElementById("cliente-telefone").value.trim();
    const cidade = document.getElementById("cliente-cidade").value.trim();
    if (!nome || !telefone || !cidade) return;

    clienteAtivo = { nome, telefone, cidade, vip: true };
    localStorage.setItem("afta_cliente_vip", JSON.stringify(clienteAtivo));

    atualizarInterfaceCliente();
    atualizarCarrinho();
    fecharModalCliente();
    event.target.reset();
    alert(`Bem-vindo ao Afta-place, ${nome}! O seu desconto de 10% de Cliente Regular está activo.`);
}

function sairCliente() {
    clienteAtivo = null;
    localStorage.removeItem("afta_cliente_vip");
    atualizarInterfaceCliente();
    atualizarCarrinho();
}

function atualizarInterfaceCliente() {
    const vipBar = document.getElementById("vip-bar");
    const vipMsg = document.getElementById("vip-mensagem");
    const btnCliente = document.getElementById("btn-area-cliente");

    if (clienteAtivo) {
        if (vipBar) vipBar.style.display = "flex";
        if (vipMsg) vipMsg.innerText = `★ Cliente Regular: ${clienteAtivo.nome} — Desconto VIP de 10% activo no seu carrinho!`;
        if (btnCliente) btnCliente.innerText = `★ ${clienteAtivo.nome.split(" ")[0]} (10% OFF)`;
    } else {
        if (vipBar) vipBar.style.display = "none";
        if (btnCliente) btnCliente.innerText = "👤 Entrar / Cadastrar";
    }
}

// ============================================================
// CARRINHO (APENAS PRODUTOS) COM DESCONTO PARA CLIENTES REGULARES
// ============================================================
function adicionarAoCarrinho(idProduto) {
    const produto = produtos.find(p => p.id === idProduto);
    if (!produto || produto.categoria === "profissionais") return;

    const selectEl = document.getElementById(`opcao-${idProduto}`);
    const opcaoEscolhida = selectEl ? selectEl.value : "Padrão";

    carrinho.push({
        id: produto.id,
        loja: produto.loja,
        nome: produto.nome,
        preco: produto.preco,
        opcao: opcaoEscolhida
    });

    atualizarCarrinho();
    abrirCarrinho();
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function calcularTotais() {
    const subtotal = carrinho.reduce((soma, item) => soma + item.preco, 0);
    const desconto = clienteAtivo ? Math.round(subtotal * 0.10) : 0;
    return { subtotal, desconto, total: subtotal - desconto };
}

function atualizarCarrinho() {
    const listaHTML = document.getElementById("lista-carrinho");
    const contador = document.getElementById("contador-carrinho");
    const subtotalEl = document.getElementById("valor-subtotal");
    const linhaDesconto = document.getElementById("linha-desconto");
    const valorDescontoEl = document.getElementById("valor-desconto");
    const totalEl = document.getElementById("valor-total");

    if (contador) contador.innerText = carrinho.length;
    if (!listaHTML || !totalEl) return;

    if (carrinho.length === 0) {
        listaHTML.innerHTML = `<p class="vazio-msg">O seu carrinho está vazio.</p>`;
        if (subtotalEl) subtotalEl.innerText = "0 MT";
        if (linhaDesconto) linhaDesconto.style.display = "none";
        totalEl.innerText = "0 MT";
        return;
    }

    listaHTML.innerHTML = carrinho.map((item, index) => `
        <div class="item-carrinho">
            <div>
                <span class="item-loja-nome">${escaparHTML(item.loja)}</span><br>
                <strong>${escaparHTML(item.nome)}</strong><br>
                <small>${escaparHTML(item.opcao)} — ${formatarMT(item.preco)}</small>
            </div>
            <button type="button" class="remover-btn" onclick="removerDoCarrinho(${index})">Remover</button>
        </div>
    `).join("");

    const { subtotal, desconto, total } = calcularTotais();

    if (subtotalEl) subtotalEl.innerText = formatarMT(subtotal);
    if (linhaDesconto && valorDescontoEl) {
        if (desconto > 0) {
            linhaDesconto.style.display = "flex";
            valorDescontoEl.innerText = `- ${formatarMT(desconto)}`;
        } else {
            linhaDesconto.style.display = "none";
        }
    }
    totalEl.innerText = formatarMT(total);
}

function abrirCarrinho() {
    abrirModal("carrinho-modal");
}

function fecharCarrinho() {
    fecharModal("carrinho-modal");
}

// ============================================================
// FINALIZAR COMPRA (ENVIA WHATSAPP + REGISTA NO SUPABASE)
// ============================================================
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ao carrinho.");
        return;
    }

    const { subtotal, desconto, total } = calcularTotais();
    let mensagem = "Olá *Afta-place*! Gostaria de confirmar este pedido:\n\n";

    if (clienteAtivo) {
        mensagem += `*Cliente Regular VIP:* ${clienteAtivo.nome} (${clienteAtivo.telefone})\n`;
        mensagem += `*Entrega:* ${clienteAtivo.cidade}\n\n`;
    }

    carrinho.forEach(item => {
        mensagem += `• *[${item.loja}]* ${item.nome} (${item.opcao}) - ${formatarMT(item.preco)}\n`;
    });

    mensagem += `\n*Subtotal:* ${formatarMT(subtotal)}`;
    if (desconto > 0) {
        mensagem += `\n*Desconto Cliente Regular (10%):* -${formatarMT(desconto)}`;
    }
    mensagem += `\n*Total Final: ${formatarMT(total)}*`;

    abrirWhatsApp(mensagem);

    registarNoSupabase("pedidos", {
        cliente_nome: clienteAtivo ? clienteAtivo.nome : "Cliente Visitante",
        telefone: clienteAtivo ? clienteAtivo.telefone : "Via WhatsApp",
        endereco: clienteAtivo ? clienteAtivo.cidade : "A combinar",
        metodo_pagamento: "WhatsApp / M-Pesa / e-Mola",
        itens_json: carrinho.map(({ loja, nome, preco, opcao }) => ({ loja, nome, preco, opcao })),
        total_mt: total
    });

    carrinho = [];
    atualizarCarrinho();
    fecharCarrinho();
}

// ============================================================
// SOLICITAÇÃO DE SERVIÇOS PROFISSIONAIS (MEDIADA PELA AFTA-PLACE)
// ============================================================
function abrirModalServico(idProduto) {
    servicoSelecionado = produtos.find(p => p.id === idProduto) || null;
    const campoServico = document.getElementById("servico-pedido");
    const campoNome = document.getElementById("servico-nome");
    const campoTelefone = document.getElementById("servico-telefone");
    const campoCidade = document.getElementById("servico-cidade");

    if (campoServico) {
        if (servicoSelecionado) {
            const opcao = document.getElementById(`opcao-${idProduto}`);
            campoServico.value = `${servicoSelecionado.nome}${opcao ? ` — ${opcao.value}` : ""}`;
        } else {
            campoServico.value = "";
        }
    }

    if (clienteAtivo) {
        if (campoNome && !campoNome.value) campoNome.value = clienteAtivo.nome;
        if (campoTelefone && !campoTelefone.value) campoTelefone.value = clienteAtivo.telefone;
        if (campoCidade && !campoCidade.value) campoCidade.value = clienteAtivo.cidade;
    }

    abrirModal("modal-servico");
}

function fecharModalServico() {
    fecharModal("modal-servico");
}

function enviarSolicitacaoServico(event) {
    event.preventDefault();

    const servico = document.getElementById("servico-pedido").value.trim();
    const nome = document.getElementById("servico-nome").value.trim();
    const telefone = document.getElementById("servico-telefone").value.trim();
    const cidade = document.getElementById("servico-cidade").value.trim();
    const descricao = document.getElementById("servico-descricao").value.trim();
    if (!servico || !nome || !telefone || !cidade) return;

    let msg = "Olá *Afta-place*! Preciso de um profissional recomendado por vocês:\n\n";
    msg += `*Serviço:* ${servico}\n`;
    msg += `*Nome:* ${nome}\n`;
    msg += `*Telefone:* ${telefone}\n`;
    msg += `*Cidade/Bairro:* ${cidade}\n`;
    if (descricao) msg += `*Detalhes:* ${descricao}\n`;
    msg += `\nEntendo que o pagamento é feito directamente à Afta-place e que o serviço será acompanhado pela Afta-place.`;

    abrirWhatsApp(msg);

    registarNoSupabase("solicitacoes_servico", {
        servico,
        cliente_nome: nome,
        telefone,
        cidade,
        descricao: descricao || null
    });

    event.target.reset();
    servicoSelecionado = null;
    fecharModalServico();
}

// ============================================================
// CADASTRO PAGO: LOJISTAS & PROFISSIONAIS LIBERAIS
// ============================================================
function abrirModalLoja(tipo) {
    mudarTipoCadastro(tipo === "profissional" ? "profissional" : "lojista");
    abrirModal("modal-nova-loja");
}

function fecharModalLoja() {
    fecharModal("modal-nova-loja");
}

function mudarTipoCadastro(tipo) {
    document.querySelectorAll(".tab-cadastro").forEach(tab => {
        const ativa = tab.dataset.tipo === tipo;
        tab.classList.toggle("ativo", ativa);
        tab.setAttribute("aria-selected", String(ativa));
    });
    const formLoja = document.getElementById("form-cadastro-loja");
    const formProf = document.getElementById("form-cadastro-profissional");
    if (formLoja) formLoja.hidden = tipo !== "lojista";
    if (formProf) formProf.hidden = tipo !== "profissional";
}

function montarPlanosLoja() {
    const container = document.getElementById("planos-loja");
    if (!container) return;
    container.innerHTML = Object.entries(PLANOS_LOJA).map(([id, plano], i) => `
        <label class="plano-card">
            <input type="radio" name="loja-plano" value="${id}" ${i === 1 ? "checked" : ""} required>
            <span class="plano-conteudo">
                <span class="plano-nome">${escaparHTML(plano.nome)}</span>
                <span class="plano-preco">${formatarMT(plano.preco)}<small>/mês</small></span>
                <span class="plano-beneficios">${plano.beneficios.map(escaparHTML).join(" · ")}</span>
            </span>
        </label>
    `).join("");
}

function montarCategoriasProfissionais() {
    const select = document.getElementById("prof-categoria");
    if (!select) return;
    select.innerHTML = `<option value="">Escolha a sua área de serviço...</option>` +
        CATEGORIAS_PROFISSIONAIS.map(grupo => `
            <optgroup label="${escaparHTML(grupo.grupo)}">
                ${grupo.itens.map(cat => `<option value="${cat.id}">${escaparHTML(cat.nome)}</option>`).join("")}
            </optgroup>
        `).join("");
}

function montarPacotesProfissionais() {
    const container = document.getElementById("pacotes-profissional");
    if (!container) return;
    const categoriaId = document.getElementById("prof-categoria")?.value || "";
    const selecionado = container.querySelector("input:checked")?.value || "normal";

    container.innerHTML = Object.entries(PACOTES_PROFISSIONAL).map(([id, pacote]) => {
        const preco = calcularPrecoProfissional(categoriaId, id);
        return `
            <label class="plano-card pacote-${id}">
                <input type="radio" name="prof-pacote" value="${id}" ${id === selecionado ? "checked" : ""} required>
                <span class="plano-conteudo">
                    <span class="plano-nome">${escaparHTML(pacote.nome)}</span>
                    <span class="plano-preco">${categoriaId ? `${formatarMT(preco)}<small>/mês</small>` : "Escolha a área"}</span>
                    <span class="plano-beneficios">${pacote.beneficios.map(escaparHTML).join(" · ")}</span>
                </span>
            </label>
        `;
    }).join("");

    atualizarResumoProfissional();
}

function atualizarResumoProfissional() {
    const resumo = document.getElementById("resumo-profissional");
    if (!resumo) return;
    const categoriaId = document.getElementById("prof-categoria")?.value || "";
    const pacoteId = document.querySelector('input[name="prof-pacote"]:checked')?.value || "normal";
    const categoria = encontrarCategoriaProfissional(categoriaId);

    if (!categoria) {
        resumo.textContent = "Escolha a sua área de serviço para ver o valor mensal.";
        return;
    }
    const preco = calcularPrecoProfissional(categoriaId, pacoteId);
    resumo.textContent = `${categoria.nome} · Pacote ${PACOTES_PROFISSIONAL[pacoteId].nome}: ${formatarMT(preco)} por mês`;
}

function enviarCadastroLoja(event) {
    event.preventDefault();

    const planoId = document.querySelector('input[name="loja-plano"]:checked')?.value;
    const plano = PLANOS_LOJA[planoId];
    const nomeLoja = document.getElementById("loja-nome").value.trim();
    const responsavel = document.getElementById("loja-responsavel").value.trim();
    const categoria = document.getElementById("loja-categoria").value;
    const telefone = document.getElementById("loja-telefone").value.trim();
    const cidade = document.getElementById("loja-cidade").value.trim();
    if (!plano || !nomeLoja || !responsavel || !categoria || !telefone || !cidade) return;

    let msg = `Olá *Afta-place*! Quero abrir a minha Loja Virtual (cadastro pago):\n\n`;
    msg += `*Plano:* ${plano.nome} — ${formatarMT(plano.preco)}/mês\n`;
    msg += `*Nome da Loja:* ${nomeLoja}\n`;
    msg += `*Responsável:* ${responsavel}\n`;
    msg += `*Categoria:* ${categoria}\n`;
    msg += `*WhatsApp:* ${telefone}\n`;
    msg += `*Cidade/Província:* ${cidade}\n\n`;
    msg += `Aguardo os dados para pagamento e activação.`;

    abrirWhatsApp(msg);

    registarNoSupabase("lojas", {
        nome_loja: nomeLoja,
        responsavel,
        categoria_principal: categoria,
        whatsapp: telefone,
        cidade,
        plano: plano.nome,
        valor_mensal: plano.preco
    });

    event.target.reset();
    montarPlanosLoja();
    fecharModalLoja();
}

function enviarCadastroProfissional(event) {
    event.preventDefault();

    const categoriaId = document.getElementById("prof-categoria").value;
    const categoria = encontrarCategoriaProfissional(categoriaId);
    const pacoteId = document.querySelector('input[name="prof-pacote"]:checked')?.value;
    const pacote = PACOTES_PROFISSIONAL[pacoteId];
    const nome = document.getElementById("prof-nome").value.trim();
    const experiencia = document.getElementById("prof-experiencia").value;
    const telefone = document.getElementById("prof-telefone").value.trim();
    const cidade = document.getElementById("prof-cidade").value.trim();
    const descricao = document.getElementById("prof-descricao").value.trim();
    if (!categoria || !pacote || !nome || !telefone || !cidade) return;

    const preco = calcularPrecoProfissional(categoriaId, pacoteId);

    let msg = `Olá *Afta-place*! Quero cadastrar-me como Profissional (cadastro pago):\n\n`;
    msg += `*Área de Serviço:* ${categoria.nome}\n`;
    msg += `*Pacote:* ${pacote.nome} — ${formatarMT(preco)}/mês\n`;
    msg += `*Nome:* ${nome}\n`;
    if (experiencia) msg += `*Experiência:* ${experiencia}\n`;
    msg += `*WhatsApp:* ${telefone}\n`;
    msg += `*Cidade/Província:* ${cidade}\n`;
    if (descricao) msg += `*Serviços que ofereço:* ${descricao}\n`;
    msg += `\nAguardo a verificação e os dados para pagamento.`;

    abrirWhatsApp(msg);

    registarNoSupabase("profissionais", {
        nome,
        categoria_servico: categoria.nome,
        pacote: pacote.nome,
        valor_mensal: preco,
        experiencia: experiencia || null,
        whatsapp: telefone,
        cidade,
        descricao: descricao || null
    });

    event.target.reset();
    montarPacotesProfissionais();
    fecharModalLoja();
}

// ============================================================
// FECHAR JANELAS COM ESC OU CLIQUE FORA
// ============================================================
const JANELAS = ["carrinho-modal", "modal-cliente", "modal-nova-loja", "modal-servico"];

document.addEventListener("keydown", event => {
    if (event.key === "Escape") JANELAS.forEach(fecharModal);
});

JANELAS.forEach(id => {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.addEventListener("click", event => {
        if (event.target === overlay) fecharModal(id);
    });
});

document.getElementById("prof-categoria")?.addEventListener("change", montarPacotesProfissionais);
document.getElementById("pacotes-profissional")?.addEventListener("change", atualizarResumoProfissional);

// Inicializa o Afta-place
montarPlanosLoja();
montarCategoriasProfissionais();
montarPacotesProfissionais();
carregarProdutosSupabase();
