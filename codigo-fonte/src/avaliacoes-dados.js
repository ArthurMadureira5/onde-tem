(() => {
    const CHAVE_AVALIACOES = "ondeTemAvaliacoes";
    const CHAVE_VOTOS = "ondeTemVotosAvaliacoes";

    const exemplos = {
        "nike-dunk-low": [
            {
                id: "ex-nike-1",
                nome: "Abner Oliveira",
                nota: 5,
                data: "2024-11-15",
                verificada: true,
                util: 47,
                titulo: "Melhor tênis que já comprei",
                texto: "Recebi em 2 dias e o produto é exatamente como descrito. O amortecimento é incrível, usei numa corrida de 10km e não senti cansaço nos pés. A qualidade do material é bem superior ao esperado pelo preço."
            },
            {
                id: "ex-nike-2",
                nome: "Sara Gonçalves",
                nota: 4,
                data: "2024-11-02",
                verificada: true,
                util: 23,
                titulo: "Muito confortável, tamanho ok",
                texto: "Comprei o tamanho normal e serviu perfeitamente. O único ponto negativo é que a cor branca suja um pouco rápido. Para o dia a dia é perfeito."
            },
            {
                id: "ex-nike-3",
                nome: "Arthur Madureira",
                nota: 5,
                data: "2024-10-28",
                verificada: false,
                util: 18,
                titulo: "Entrega rápida e produto top",
                texto: "Comprei para treinar e está excelente. O frete grátis foi um bônus. Recomendo muito, nota 10 para vendedor e produto."
            },
            {
                id: "ex-nike-4",
                nome: "José Augusto",
                nota: 4,
                data: "2024-10-15",
                verificada: true,
                util: 12,
                titulo: "Bom custo benefício",
                texto: "Para o preço com desconto está ótimo. A palmilha é mesmo diferenciada, sinto menos dor nos joelhos após as corridas."
            }
        ],
        "iphone-11-pro": [
            {
                id: "ex-iphone-1",
                nome: "Narayane Ferreira",
                nota: 5,
                data: "2024-11-10",
                verificada: true,
                util: 31,
                titulo: "Chegou impecável",
                texto: "Bateria com saúde boa, sem nenhum risco na tela. As câmeras continuam excelentes mesmo sendo um modelo mais antigo."
            },
            {
                id: "ex-iphone-2",
                nome: "Abner Oliveira",
                nota: 4,
                data: "2024-10-22",
                verificada: true,
                util: 14,
                titulo: "Ótimo, mas sem carregador",
                texto: "O aparelho é muito bom e rápido. Só precisei comprar o carregador à parte, porque veio apenas o cabo."
            },
            {
                id: "ex-iphone-3",
                nome: "Sara Gonçalves",
                nota: 5,
                data: "2024-09-30",
                verificada: false,
                util: 6,
                titulo: "Vale muito a pena",
                texto: "Pelo preço com desconto foi a melhor compra que fiz esse ano. Recomendo."
            }
        ],
        "galaxy-s23": [
            {
                id: "ex-s23-1",
                nome: "José Augusto",
                nota: 5,
                data: "2024-11-12",
                verificada: true,
                util: 27,
                titulo: "Compacto e muito rápido",
                texto: "Cabe bem na mão, a tela é linda e a câmera faz fotos ótimas à noite. A bateria dura o dia inteiro."
            },
            {
                id: "ex-s23-2",
                nome: "Arthur Madureira",
                nota: 4,
                data: "2024-10-30",
                verificada: true,
                util: 11,
                titulo: "Muito bom",
                texto: "Esquenta um pouco em jogos pesados, mas no uso normal é perfeito. Entrega dentro do prazo."
            },
            {
                id: "ex-s23-3",
                nome: "Narayane Ferreira",
                nota: 3,
                data: "2024-10-05",
                verificada: false,
                util: 4,
                titulo: "Bom, mas esperava mais da bateria",
                texto: "O celular é bonito e rápido, porém a bateria poderia durar mais para quem usa muito."
            }
        ],
        "tv-samsung": [
            {
                id: "ex-tvs-1",
                nome: "Sara Gonçalves",
                nota: 5,
                data: "2024-11-08",
                verificada: true,
                util: 19,
                titulo: "Imagem excelente",
                texto: "Cores muito vivas e o sistema é fácil de usar. Instalei sozinha em poucos minutos."
            },
            {
                id: "ex-tvs-2",
                nome: "Abner Oliveira",
                nota: 4,
                data: "2024-10-18",
                verificada: true,
                util: 9,
                titulo: "Boa TV pelo preço",
                texto: "O som poderia ser um pouco mais alto, mas a imagem compensa. Chegou bem embalada."
            }
        ],
        "tv-lg-43": [
            {
                id: "ex-tvlg-1",
                nome: "José Augusto",
                nota: 4,
                data: "2024-11-03",
                verificada: true,
                util: 15,
                titulo: "Ótima para o quarto",
                texto: "Tamanho ideal para o quarto e os aplicativos funcionam bem. O controle é prático."
            },
            {
                id: "ex-tvlg-2",
                nome: "Narayane Ferreira",
                nota: 5,
                data: "2024-10-11",
                verificada: false,
                util: 7,
                titulo: "Gostei muito",
                texto: "Imagem nítida e menu simples. Recomendo para quem quer uma TV boa sem gastar muito."
            }
        ],
        "playstation-5": [
            {
                id: "ex-ps5-1",
                nome: "Arthur Madureira",
                nota: 5,
                data: "2024-11-14",
                verificada: true,
                util: 52,
                titulo: "Carregamento muito rápido",
                texto: "Os jogos abrem em segundos e o controle com vibração é outra experiência. Melhor compra do ano."
            },
            {
                id: "ex-ps5-2",
                nome: "Abner Oliveira",
                nota: 5,
                data: "2024-10-27",
                verificada: true,
                util: 21,
                titulo: "Perfeito",
                texto: "Chegou bem embalado e funcionando. Silencioso mesmo depois de horas jogando."
            },
            {
                id: "ex-ps5-3",
                nome: "Sara Gonçalves",
                nota: 4,
                data: "2024-10-02",
                verificada: false,
                util: 8,
                titulo: "Muito bom, mas grande",
                texto: "O console é excelente, só é bem maior do que eu imaginava. Precisei mudar o rack."
            }
        ],
        "xbox-series-x": [
            {
                id: "ex-xbox-1",
                nome: "Narayane Ferreira",
                nota: 5,
                data: "2024-11-09",
                verificada: true,
                util: 25,
                titulo: "Game Pass vale demais",
                texto: "Junto com o Game Pass tenho muitos jogos para jogar. O console é rápido e silencioso."
            },
            {
                id: "ex-xbox-2",
                nome: "José Augusto",
                nota: 4,
                data: "2024-10-20",
                verificada: true,
                util: 10,
                titulo: "Muito bom",
                texto: "Ótimo desempenho. Só achei o controle um pouco pesado no começo, mas acostuma rápido."
            }
        ]
    };

    function ler(chave, padrao) {
        try {
            const valor = localStorage.getItem(chave);
            return valor === null ? padrao : JSON.parse(valor);
        } catch {
            return padrao;
        }
    }

    function salvar(chave, valor) {
        try {
            localStorage.setItem(chave, JSON.stringify(valor));
        } catch {
        }
    }

    function avaliacoesDosClientes(idProduto) {
        const salvas = ler(CHAVE_AVALIACOES, []);

        if (!Array.isArray(salvas)) return [];

        return salvas
            .filter(a => Array.isArray(a.produtos) && a.produtos.includes(idProduto))
            .map((a, indice) => ({
                id: a.id || `cliente-${a.pedido || indice}`,
                nome: a.nome || "Cliente Onde Tem",
                nota: Number(a.nota) || 0,
                data: a.data,
                verificada: Boolean(a.verificada),
                util: 0,
                titulo: a.titulo || "",
                texto: a.comentario || "",
                doCliente: true
            }));
    }

    function listar(idProduto) {
        const votos = ler(CHAVE_VOTOS, {});

        return [...(exemplos[idProduto] || []), ...avaliacoesDosClientes(idProduto)].map(a => ({
            ...a,
            voto: votos[a.id] || null,
            util: a.util + (votos[a.id] === "sim" ? 1 : 0)
        }));
    }

    function resumo(lista) {
        const contagem = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        let soma = 0;

        lista.forEach(a => {
            if (contagem[a.nota] !== undefined) contagem[a.nota]++;
            soma += a.nota;
        });

        return {
            total: lista.length,
            media: lista.length ? soma / lista.length : 0,
            contagem
        };
    }

    function votar(idAvaliacao, voto) {
        const votos = ler(CHAVE_VOTOS, {});

        if (votos[idAvaliacao] === voto) {
            delete votos[idAvaliacao];
        } else {
            votos[idAvaliacao] = voto;
        }

        salvar(CHAVE_VOTOS, votos);
    }

    window.OndeTemAvaliacoes = { CHAVE_AVALIACOES, listar, resumo, votar };
})();