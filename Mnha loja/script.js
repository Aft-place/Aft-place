// ============================================================
// CONFIGURAÇÃO DO SUPABASE — AFTA-PLACE
// ============================================================
const SUPABASE_URL = "https://eiwottybvuyyzddrejtw.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_McUnLnI5iS2MZcl9b5tkqA_w19Op3g-";

const supabaseCliente = (typeof window.supabase !== "undefined" &&
    SUPABASE_URL.startsWith("http"))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const PACOTES_AFTA = {
    normal: {
        nome: "Pacote Normal",
        precoMensal: "500 MT/mês",
        destaque: "Listagem padrão na vitrine e suporte por WhatsApp"
    },
    diamante: {
        nome: "Pacote Diamante",
        precoMensal: "1.500 MT/mês",
        destaque: "Inclui serviços de limpeza, Aft-clim, selo verificado e destaque"
    },
    vip: {
        nome: "Pacote VIP",
        precoMensal: "3.000 MT/mês",
        destaque: "Prioridade máxima, campanhas e gestão multi-lojas/grossista"
    }
};

// CATÁLOGO MULTI-LOJAS & SERVIÇOS (COM FALLBACK SE A TABELA ESTIVER VAZIA)
const produtos = [
    {
        id: 1,
        loja: "Urban Style MZ",
        nome: "Conjunto Streetwear Oversized",
        categoria: "vestuario",
        pacote: "Pacote Normal",
        preco: 1450,
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        opcoes: ["Tamanho P", "Tamanho M", "Tamanho G", "Tamanho GG"]
    },
    {
        id: 2,
        loja: "Passo Firme Calçados",
        nome: "Ténis Casual Branco Urbano",
        categoria: "calcados",
        pacote: "Pacote Normal",
        preco: 2100,
        imagem: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        opcoes: ["Nº 39", "Nº 40", "Nº 41", "Nº 42", "Nº 43"]
    },
    {
        id: 3,
        loja: "Glamour Cosméticos",
        nome: "Kit Hidratação Facial & Sérum Vitamina C",
        categoria: "cosmeticos",
        pacote: "Pacote VIP",
        preco: 1200,
        imagem: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500",
        opcoes: ["Pele Seca", "Pele Oleosa", "Todo Tipo de Pele"]
    },
    {
        id: 4,
        loja: "Essência Real Perfumaria",
        nome: "Perfume Eau de Parfum Intense 100ml",
        categoria: "perfumaria",
        pacote: "Pacote VIP",
        preco: 2800,
        imagem: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        opcoes: ["Frasco 100ml", "Frasco 50ml"]
    },
    {
        id: 5,
        loja: "Ouro & Prata Joalharia",
        nome: "Colar Dourado Elegante Aço Inox",
        categoria: "joalharia",
        pacote: "Pacote Normal",
        preco: 950,
        imagem: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500",
        opcoes: ["Dourado", "Prateado"]
    },
    {
        id: 6,
        loja: "Tech Zone Eletrônicos",
        nome: "Fone Bluetooth Pro Cancelamento de Ruído",
        categoria: "eletronicos",
        pacote: "Pacote VIP",
        preco: 1650,
        imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        opcoes: ["Preto", "Branco"]
    },
    {
        id: 7,
        loja: "Casa & Conforto Mobílias",
        nome: "Cadeira Moderna Escritório / Sala",
        categoria: "mobilias",
        pacote: "Pacote Normal",
        preco: 4500,
        imagem: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500",
        opcoes: ["Cor Cinza", "Cor Preta"]
    },
    {
        id: 8,
        loja: "Bazar Tudo Aqui",
        nome: "Kit Organizadores Cozinha (6 Peças)",
        categoria: "bazar",
        pacote: "Pacote Normal",
        preco: 650,
        imagem: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500",
        opcoes: ["Kit Transparente"]
    },
    {
        id: 9,
        loja: "Constrói Forte Ferragem",
        nome: "Furadeira Elétrica de Impacto 650W",
        categoria: "ferragem",
        pacote: "Pacote Normal",
        preco: 3200,
        imagem: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500",
        opcoes: ["220V + Maleta de Brocas"]
    },
    {
        id: 10,
        loja: "Armazém Grossista Central",
        nome: "Fardo 12x T-Shirts Básicas (Revenda)",
        categoria: "grossista",
        pacote: "Pacote VIP",
        preco: 5400,
        imagem: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500",
        opcoes: ["Cores Sortidas (P ao GG)", "Só Pretas (M ao GG)"]
    },
    {
        id: 11,
        loja: "Aft-clim",
        nome: "Instalação, Limpeza e Manutenção de AC (Aft-clim)",
        categoria: "profissionais",
        pacote: "Pacote Diamante",
        preco: 1800,
        imagem: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=500",
        opcoes: ["Limpeza Profunda AC", "Instalação Split", "Recarga de Gás + Revisão"]
    },
    {
        id: 12,
        loja: "Afta-place Limpeza",
        nome: "Serviço de Limpeza Residencial, Escritórios e Pós-Obra",
        categoria: "profissionais",
        pacote: "Pacote Diamante",
        preco: 2200,
        imagem: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500",
        opcoes: ["Limpeza Residencial", "Escritório / Comercial", "Limpeza Pós-Obra"]
    },
    {
        id: 13,
        loja: "Studio Criativo & Contabilidade MZ",
        nome: "Gestão Fiscal Mensal ou Identidade Visual",
        categoria: "profissionais",
        pacote: "Pacote VIP",
        preco: 2500,
        imagem: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500",
        opcoes: ["Consultoria Contabilística", "Pacote Logotipo & Redes"]
    }
];

let carrinho = [];
let categoriaAtual = "todos";
let filtroLojaAtual = "";
let clienteAtivo = JSON.parse(localStorage.getItem("afta_cliente_vip")) || null;

// ============================================================
// BUSCA PRODUTOS NO SUPABASE (COM TRATAMENTO DE ERRO E FALLBACK)
// ============================================================
async function carregarProdutosSupabase() {
    renderizarProdutos(produtos);
    atualizarCarrinho();
    atualizarInterfaceCliente();
    sincronizarSelectPacotes();

    if (!supabaseCliente) {
        console.warn("Supabase não inicializado; exibindo catálogo local de contingência.");
        return;
    }

    try {
        const { data, error } = await supabaseCliente
            .from("produtos")
            .select("*")
            .order("id", { ascending: true });

        if (error) {
            console.warn("Aviso ao ler produtos no Supabase:", error.message);
            return;
        }

        if (Array.isArray(data) && data.length > 0) {
            const listaBanco = data.map(item => ({
                id: item.id,
                loja: item.loja || "Loja Parceira",
                nome: item.nome || "Produto",
                categoria: (item.categoria || "bazar").toLowerCase(),
                pacote: item.pacote || (
                    (item.loja || "").toLowerCase().includes("aft-clim") ||
                    (item.nome || "").toLowerCase().includes("limpeza")
                        ? "Pacote Diamante"
                        : "Pacote Normal"
                ),
                preco: Number(item.preco) || 0,
                imagem: item.imagem_url || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
                opcoes: item.opcoes
                    ? String(item.opcoes).split(",").map(op => op.trim()).filter(Boolean)
                    : ["Padrão"]
            }));

            produtos.splice(0, produtos.length, ...listaBanco);
            renderizarProdutos(produtos);
        }
    } catch (err) {
        console.warn("Falha inesperada ao carregar produtos do Supabase:", err);
    }
}

function sincronizarSelectPacotes() {
    const selectPlano = document.getElementById("loja-plano");
    if (!selectPlano) return;

    const opcoesDesejadas = [
        { valor: "Pacote Normal", texto: "Pacote Normal — 500 MT/mês (Vitrine padrão)" },
        { valor: "Pacote Diamante", texto: "Pacote Diamante — 1.500 MT/mês (Limpeza, Aft-clim & Destaque)" },
        { valor: "Pacote VIP", texto: "Pacote VIP — 3.000 MT/mês (Prioridade máxima & Grosso)" }
    ];

    selectPlano.innerHTML = '<option value="">Selecione seu Pacote...</option>';
    opcoesDesejadas.forEach(op => {
        const el = document.createElement("option");
        el.value = op.valor;
        el.textContent = op.texto;
        selectPlano.appendChild(el);
    });
}

// ============================================================
// RENDERIZA VITRINE DE PRODUTOS E SERVIÇOS
// ============================================================
function renderizarProdutos(lista) {
    const vitrine = document.getElementById("vitrine-produtos");
    const contadorProdutos = document.getElementById("contador-produtos");
    if (!vitrine) return;

    if (contadorProdutos) {
        const sufixoLoja = filtroLojaAtual ? ` · Loja: ${filtroLojaAtual}` : "";
        contadorProdutos.innerText = `${lista.length} oferta(s) disponível(is)${sufixoLoja}`;
    }

    if (lista.length === 0) {
        vitrine.innerHTML = `
            <p>Nenhum produto, loja ou profissional encontrado para esta busca.
                ${filtroLojaAtual ? '<button type="button" onclick="limparFiltroLoja()">Ver todas as lojas</button>' : ""}
            </p>
        `;
        return;
    }

    vitrine.innerHTML = "";

    lista.forEach(produto => {
        const isServico = produto.categoria === "profissionais";
        const pacote = produto.pacote || "Pacote Normal";
        const opcoesHTML = produto.opcoes
            .map(op => `<option value="${op}">${op}</option>`)
            .join("");

        vitrine.innerHTML += `
            <div class="card-produto">
                <div class="card-img-wrapper">
                    <span class="selo-verificado">${pacote}</span>
                    <img src="${produto.imagem}" alt="${produto.nome}" class="card-img">
                </div>
                <div class="card-info">
                    <div class="badges-linha">
                        <span class="tag-categoria">${produto.categoria}</span>
                        <span class="tag-loja" style="cursor:pointer" onclick="filtrarPorLoja('${produto.loja.replace(/'/g, "\\'")}')">
                            ${isServico ? "🛠️" : "🏪"} ${produto.loja}
                        </span>
                    </div>
                    <h3 class="card-titulo">${produto.nome}</h3>
                    <p class="card-preco">${produto.preco.toLocaleString("pt-MZ")} MT</p>

                    <select id="opcao-${produto.id}" class="select-opcao">
                        ${opcoesHTML}
                    </select>

                    <button type="button" class="add-btn ${isServico ? "btn-servico" : ""}" onclick="adicionarAoCarrinho(${produto.id})">
                        ${isServico ? "+ Agendar Serviço" : "+ Adicionar ao Carrinho"}
                    </button>
                </div>
            </div>
        `;
    });
}

function mudarCategoria(categoria, botao) {
    categoriaAtual = categoria;
    filtroLojaAtual = "";
    document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("ativo"));
    if (botao) botao.classList.add("ativo");
    filtrarProdutos();
}

function filtrarPorLoja(nomeLoja) {
    filtroLojaAtual = nomeLoja;
    filtrarProdutos();
}

function limparFiltroLoja() {
    filtroLojaAtual = "";
    filtrarProdutos();
}

function filtrarProdutos() {
    const campoBusca = document.getElementById("campo-busca");
    const textoBusca = campoBusca ? campoBusca.value.trim().toLowerCase() : "";

    const filtrados = produtos.filter(produto => {
        const bateCategoria = categoriaAtual === "todos" || produto.categoria === categoriaAtual;
        const bateLojaFiltro = !filtroLojaAtual || produto.loja.toLowerCase() === filtroLojaAtual.toLowerCase();
        const bateTexto =
            !textoBusca ||
            produto.nome.toLowerCase().includes(textoBusca) ||
            produto.loja.toLowerCase().includes(textoBusca) ||
            (produto.pacote || "").toLowerCase().includes(textoBusca);

        return bateCategoria && bateLojaFiltro && bateTexto;
    });

    renderizarProdutos(filtrados);
}

// ============================================================
// ÁREA DO CLIENTE REGULAR (10% DE DESCONTO AUTOMÁTICO)
// ============================================================
function abrirModalCliente() {
    const modal = document.getElementById("modal-cliente");
    if (modal) modal.style.display = "flex";
}

function fecharModalCliente() {
    const modal = document.getElementById("modal-cliente");
    if (modal) modal.style.display = "none";
}

function salvarCliente(event) {
    event.preventDefault();
    const nome = document.getElementById("cliente-nome").value.trim();
    const telefone = document.getElementById("cliente-telefone").value.trim();
    const cidade = document.getElementById("cliente-cidade").value.trim();

    clienteAtivo = { nome, telefone, cidade, vip: true };
    localStorage.setItem("afta_cliente_vip", JSON.stringify(clienteAtivo));

    atualizarInterfaceCliente();
    atualizarCarrinho();
    fecharModalCliente();
    alert(`Bem-vindo ao Afta-place, ${nome}! Seu desconto de 10% de Cliente Regular está ativo.`);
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
        if (vipMsg) vipMsg.innerText = `★ Cliente Regular: ${clienteAtivo.nome} — Desconto VIP de 10% ativo no seu carrinho!`;
        if (btnCliente) btnCliente.innerText = `★ ${clienteAtivo.nome.split(" ")[0]} (10% OFF)`;
    } else {
        if (vipBar) vipBar.style.display = "none";
        if (btnCliente) btnCliente.innerText = "👤 Entrar / Cadastrar";
    }
}

// ============================================================
// CARRINHO COM DESCONTO AUTOMÁTICO PARA CLIENTES REGULARES
// ============================================================
function adicionarAoCarrinho(idProduto) {
    const produto = produtos.find(p => p.id === idProduto);
    if (!produto) return;

    const selectEl = document.getElementById(`opcao-${idProduto}`);
    const opcaoEscolhida = selectEl ? selectEl.value : "Padrão";

    carrinho.push({
        loja: produto.loja,
        nome: produto.nome,
        pacote: produto.pacote || "Pacote Normal",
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
        listaHTML.innerHTML = `<p class="vazio-msg">Seu carrinho está vazio.</p>`;
        if (subtotalEl) subtotalEl.innerText = "0 MT";
        if (linhaDesconto) linhaDesconto.style.display = "none";
        totalEl.innerText = "0 MT";
        return;
    }

    let subtotal = 0;
    listaHTML.innerHTML = "";

    carrinho.forEach((item, index) => {
        subtotal += item.preco;
        listaHTML.innerHTML += `
            <div class="item-carrinho">
                <div>
                    <span class="item-loja-nome">${item.loja} · ${item.pacote || "Pacote Normal"}</span><br>
                    <strong>${item.nome}</strong><br>
                    <small>${item.opcao} — ${item.preco.toLocaleString("pt-MZ")} MT</small>
                </div>
                <button type="button" class="remover-btn" onclick="removerDoCarrinho(${index})">Remover</button>
            </div>
        `;
    });

    const desconto = clienteAtivo ? Math.round(subtotal * 0.10) : 0;
    const totalFinal = subtotal - desconto;

    if (subtotalEl) subtotalEl.innerText = `${subtotal.toLocaleString("pt-MZ")} MT`;
    if (linhaDesconto && valorDescontoEl) {
        if (desconto > 0) {
            linhaDesconto.style.display = "flex";
            valorDescontoEl.innerText = `- ${desconto.toLocaleString("pt-MZ")} MT`;
        } else {
            linhaDesconto.style.display = "none";
        }
    }
    totalEl.innerText = `${totalFinal.toLocaleString("pt-MZ")} MT`;
}

function abrirCarrinho() {
    const modal = document.getElementById("carrinho-modal");
    if (modal) modal.style.display = "flex";
}

function fecharCarrinho() {
    const modal = document.getElementById("carrinho-modal");
    if (modal) modal.style.display = "none";
}

// ============================================================
// CADASTRO DE LOJAS & PROFISSIONAIS (SEM FALHA SILENCIOSA)
// ============================================================
function abrirModalLoja() {
    const modal = document.getElementById("modal-nova-loja");
    if (modal) modal.style.display = "flex";
}

function fecharModalLoja() {
    const modal = document.getElementById("modal-nova-loja");
    if (modal) modal.style.display = "none";
}

async function enviarCadastroLoja(event) {
    event.preventDefault();

    const planoInput = document.getElementById("loja-plano").value;
    const nomeLoja = document.getElementById("loja-nome").value.trim();
    const responsavel = document.getElementById("loja-responsavel").value.trim();
    const categoria = document.getElementById("loja-categoria").value;
    const telefone = document.getElementById("loja-telefone").value.trim();
    const cidade = document.getElementById("loja-cidade").value.trim();

    const nomeLower = nomeLoja.toLowerCase();
    const pacoteResolvido =
        nomeLower.includes("aft-clim") || categoria === "limpeza"
            ? "Pacote Diamante"
            : (planoInput || "Pacote Normal");

    let msg = `Olá *Afta-place*! Quero ativar minha Loja Virtual / Perfil Profissional:\n\n`;
    msg += `*Pacote:* ${pacoteResolvido}\n`;
    msg += `*Nome da Loja/Profissional:* ${nomeLoja}\n`;
    msg += `*Responsável:* ${responsavel}\n`;
    msg += `*Categoria:* ${categoria}\n`;
    msg += `*WhatsApp:* ${telefone}\n`;
    msg += `*Cidade/Província:* ${cidade}`;

    const whatsappAdminAftaPlace = "258840000000"; // Troque pelo seu número de WhatsApp
    const urlWhatsApp = `https://wa.me/${whatsappAdminAftaPlace}?text=${encodeURIComponent(msg)}`;

    if (!supabaseCliente) {
        const prosseguir = confirm(
            "Aviso: o Supabase não está configurado neste navegador. O cadastro NÃO ficará salvo na base de dados.\n\nDeseja abrir o WhatsApp mesmo assim?"
        );
        if (prosseguir) {
            window.open(urlWhatsApp, "_blank");
            fecharModalLoja();
        }
        return;
    }

    const { error } = await supabaseCliente.from("lojas").insert([{
        nome_loja: `${nomeLoja} (${pacoteResolvido})`,
        responsavel,
        categoria_principal: categoria,
        whatsapp: telefone,
        cidade,
        status: "pendente"
    }]);

    if (error) {
        console.error("Erro ao guardar loja no Supabase:", error);
        const prosseguir = confirm(
            `Não foi possível guardar a loja na base de dados (${error.message}).\n\nDeseja abrir o WhatsApp mesmo assim?`
        );
        if (prosseguir) {
            window.open(urlWhatsApp, "_blank");
            fecharModalLoja();
        }
        return;
    }

    alert(`Cadastro guardado com o ${pacoteResolvido}! A seguir abriremos o WhatsApp para confirmação.`);
    window.open(urlWhatsApp, "_blank");
    fecharModalLoja();
}

// ============================================================
// FINALIZAR COMPRA (SEM FALHA SILENCIOSA)
// ============================================================
async function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ou serviço ao carrinho.");
        return;
    }

    let subtotal = 0;
    let mensagem = "Olá *Afta-place*! Gostaria de confirmar este pedido:\n\n";

    if (clienteAtivo) {
        mensagem += `*Cliente Regular VIP:* ${clienteAtivo.nome} (${clienteAtivo.telefone})\n`;
        mensagem += `*Entrega:* ${clienteAtivo.cidade}\n\n`;
    }

    carrinho.forEach(item => {
        mensagem += `• *[${item.loja} · ${item.pacote || "Pacote Normal"}]* ${item.nome} (${item.opcao}) - ${item.preco.toLocaleString("pt-MZ")} MT\n`;
        subtotal += item.preco;
    });

    const desconto = clienteAtivo ? Math.round(subtotal * 0.10) : 0;
    const total = subtotal - desconto;

    mensagem += `\n*Subtotal:* ${subtotal.toLocaleString("pt-MZ")} MT`;
    if (desconto > 0) {
        mensagem += `\n*Desconto Cliente Regular (10%):* -${desconto.toLocaleString("pt-MZ")} MT`;
    }
    mensagem += `\n*Total Final: ${total.toLocaleString("pt-MZ")} MT*`;

    const whatsappAdminAftaPlace = "258840000000"; // Troque pelo seu número de WhatsApp
    const urlWhatsApp = `https://wa.me/${whatsappAdminAftaPlace}?text=${encodeURIComponent(mensagem)}`;

    if (!supabaseCliente) {
        const prosseguir = confirm(
            "Aviso: o Supabase não está ligado. Este pedido NÃO ficará guardado na base de dados.\n\nDeseja enviar pelo WhatsApp mesmo assim?"
        );
        if (prosseguir) window.open(urlWhatsApp, "_blank");
        return;
    }

    const { error } = await supabaseCliente.from("pedidos").insert([{
        cliente_nome: clienteAtivo ? clienteAtivo.nome : "Cliente Visitante",
        telefone: clienteAtivo ? clienteAtivo.telefone : "Via WhatsApp",
        endereco: clienteAtivo ? clienteAtivo.cidade : "A combinar",
        metodo_pagamento: "WhatsApp / M-Pesa / e-Mola",
        itens_json: JSON.stringify(carrinho),
        total_mt: total,
        status: "pendente"
    }]);

    if (error) {
        console.error("Erro ao guardar pedido no Supabase:", error);
        const prosseguir = confirm(
            `Atenção: o pedido NÃO foi guardado na base de dados (${error.message}).\n\nDeseja abrir o WhatsApp mesmo assim para enviar manualmente?`
        );
        if (prosseguir) window.open(urlWhatsApp, "_blank");
        return;
    }

    window.open(urlWhatsApp, "_blank");
}

// Inicializa o Afta-place
carregarProdutosSupabase();