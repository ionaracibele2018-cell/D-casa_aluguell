// =====================================================
// CONFIGURAÇÕES
// =====================================================

const SENHA =
    "D'casa_aluguel3321";

const WHATSAPP =
    "558496114641";

const LIMITE =
    300;


// =====================================================
// PRODUTOS INICIAIS
// =====================================================

const produtosIniciais = [

    {
        id: 1,
        nome: "Mesa para Evento",
        foto: ""
    },

    {
        id: 2,
        nome: "Conjunto de Cadeiras",
        foto: ""
    },

    {
        id: 3,
        nome: "Kit para Festa",
        foto: ""
    }

];


// =====================================================
// CARREGAR PRODUTOS
// =====================================================

let produtos =
    carregarProdutos();


function carregarProdutos() {

    const dados =
        localStorage.getItem(
            "dcasa_produtos"
        );


    if (!dados) {

        return [...produtosIniciais];

    }


    try {

        const lista =
            JSON.parse(dados);


        if (
            Array.isArray(lista)
        ) {

            return lista;

        }

    }

    catch (erro) {

        console.log(
            "Erro ao carregar produtos:",
            erro
        );

    }


    return [...produtosIniciais];

}


// =====================================================
// SALVAR PRODUTOS
// =====================================================

function salvar() {

    localStorage.setItem(
        "dcasa_produtos",
        JSON.stringify(produtos)
    );

}


// =====================================================
// IMAGEM PADRÃO
// =====================================================

function imagemPadrao() {

    return (
        "https://placehold.co/" +
        "900x600/" +
        "0757b8/" +
        "ffffff?" +
        "text=D%27Casa"
    );

}


// =====================================================
// CATÁLOGO PÚBLICO
// =====================================================

function mostrarCatalogo() {

    const area =
        document.getElementById(
            "catalogoProdutos"
        );


    if (!area) return;


    area.innerHTML = "";


    produtos.forEach(
        function(produto) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "produto";


            const foto =
                produto.foto ||
                imagemPadrao();


            card.innerHTML = `

                <img
                    src="${foto}"
                    alt="${produto.nome}"
                >

                <div class="produto-info">

                    <h3>
                        ${produto.nome}
                    </h3>

                    <button
                        type="button"
                        class="interesse"
                        onclick="interesse(${produto.id})">

                        Tenho interesse

                    </button>

                </div>

            `;


            area.appendChild(
                card
            );

        }
    );

}


// =====================================================
// WHATSAPP
// =====================================================

function interesse(id) {

    const produto =
        produtos.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    const mensagem =
        "Olá! Tenho interesse no produto: " +
        produto.nome +
        ". Gostaria de saber mais informações.";


    const link =
        "https://wa.me/" +
        WHATSAPP +
        "?text=" +
        encodeURIComponent(
            mensagem
        );


    window.open(
        link,
        "_blank"
    );

}


// =====================================================
// ABRIR CABINE
// =====================================================

function abrirCabine() {

    document
        .getElementById("login")
        .classList.add("aberta");


    document
        .getElementById("erro")
        .textContent = "";


    document
        .getElementById("senha")
        .value = "";


    setTimeout(
        function() {

            document
                .getElementById("senha")
                .focus();

        },
        100
    );

}


// =====================================================
// FECHAR LOGIN
// =====================================================

function fecharCabine() {

    document
        .getElementById("login")
        .classList.remove(
            "aberta"
        );

}


// =====================================================
// ENTRAR
// =====================================================

function entrar() {

    const senha =
        document
            .getElementById("senha")
            .value;


    if (
        senha === SENHA
    ) {

        fecharCabine();


        document
            .getElementById("cabine")
            .classList.add(
                "aberta"
            );


        mostrarPainel();

    }

    else {

        document
            .getElementById("erro")
            .textContent =
            "Senha incorreta.";

    }

}


// =====================================================
// ENTER NA SENHA
// =====================================================

document
    .getElementById("senha")
    .addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                entrar();

            }

        }
    );


// =====================================================
// SAIR
// =====================================================

function sair() {

    document
        .getElementById("cabine")
        .classList.remove(
            "aberta"
        );

}


// =====================================================
// MOSTRAR PAINEL
// =====================================================

function mostrarPainel() {

    const area =
        document
            .getElementById(
                "produtosCabine"
            );


    area.innerHTML = "";


    produtos.forEach(
        function(produto) {

            criarProdutoAdmin(
                produto,
                area
            );

        }
    );


    document
        .getElementById(
            "quantidade"
        )
        .textContent =
        produtos.length;

}


// =====================================================
// CRIAR CARD ADMIN
// =====================================================

function criarProdutoAdmin(
    produto,
    area
) {

    const card =
        document.createElement(
            "div"
        );


    card.className =
        "admin-produto";


    const foto =
        produto.foto ||
        imagemPadrao();


    card.innerHTML = `

        <img
            id="imagem-${produto.id}"
            src="${foto}"
            alt="${produto.nome}"
        >

        <div class="admin-info">

            <h3>
                Produto #${produto.id}
            </h3>

            <label>
                Nome
            </label>

            <input
                id="nome-${produto.id}"
                type="text"
                value="${produto.nome}"
            >

            <label>
                Foto
            </label>

            <input
                id="foto-${produto.id}"
                type="file"
                accept="image/*"
            >

            <button
                type="button"
                class="salvar"
                onclick="salvarProduto(${produto.id})">

                Salvar alterações

            </button>

            <button
                type="button"
                class="excluir"
                onclick="excluirProduto(${produto.id})">

                Excluir produto

            </button>

        </div>

    `;


    area.appendChild(
        card
    );


    // PREVISUALIZAÇÃO

    const arquivo =
        document.getElementById(
            `foto-${produto.id}`
        );


    arquivo.addEventListener(
        "change",
        function() {

            const imagem =
                this.files[0];


            if (!imagem) return;


            if (
                !imagem.type.startsWith(
                    "image/"
                )
            ) {

                alert(
                    "Selecione uma imagem válida."
                );

                this.value = "";

                return;

            }


            const leitor =
                new FileReader();


            leitor.onload =
                function(event) {

                    document
                        .getElementById(
                            `imagem-${produto.id}`
                        )
                        .src =
                        event.target.result;

                };


            leitor.readAsDataURL(
                imagem
            );

        }
    );

}


// =====================================================
// SALVAR PRODUTO
// =====================================================

function salvarProduto(id) {

    const produto =
        produtos.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    const nome =
        document
            .getElementById(
                `nome-${id}`
            )
            .value
            .trim();


    const arquivo =
        document
            .getElementById(
                `foto-${id}`
            )
            .files[0];


    if (!nome) {

        alert(
            "Digite o nome do produto."
        );

        return;

    }


    produto.nome =
        nome;


    if (!arquivo) {

        salvar();

        mostrarCatalogo();

        mostrarPainel();

        return;

    }


    const leitor =
        new FileReader();


    leitor.onload =
        function(event) {

            produto.foto =
                event.target.result;


            salvar();

            mostrarCatalogo();

            mostrarPainel();

        };


    leitor.readAsDataURL(
        arquivo
    );

}


// =====================================================
// NOVO PRODUTO
// =====================================================

function novoProduto() {

    if (
        produtos.length >=
        LIMITE
    ) {

        alert(
            "Limite de 300 produtos atingido."
        );

        return;

    }


    let id = 1;


    if (
        produtos.length > 0
    ) {

        id =
            Math.max(
                ...produtos.map(
                    function(item) {

                        return Number(
                            item.id
                        ) || 0;

                    }
                )
            ) + 1;

    }


    produtos.push({

        id: id,

        nome:
            "Novo produto " + id,

        foto: ""

    });


    salvar();

    mostrarCatalogo();

    mostrarPainel();


    setTimeout(
        function() {

            const campo =
                document.getElementById(
                    `nome-${id}`
                );


            if (campo) {

                campo.focus();

                campo.select();

            }

        },
        100
    );

}


// =====================================================
// EXCLUIR PRODUTO
// =====================================================

function excluirProduto(id) {

    const produto =
        produtos.find(
            function(item) {

                return item.id === id;

            }
        );


    if (!produto) return;


    const confirmar =
        confirm(
            "Deseja excluir " +
            produto.nome +
            "?"
        );


    if (!confirmar) return;


    produtos =
        produtos.filter(
            function(item) {

                return item.id !== id;

            }
        );


    salvar();

    mostrarCatalogo();

    mostrarPainel();

}


// =====================================================
// INICIAR
// =====================================================

mostrarCatalogo();