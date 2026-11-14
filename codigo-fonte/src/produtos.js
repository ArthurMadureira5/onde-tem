// lista de produtos usada no site
const produtos = [
    {
        id: 'nike-dunk-low',
        name: 'Nike Youth Dunk Low Retro',
        price: 769.50,
        image: 'img/Tenis.png',
        store: 'Nike',
        category: 'Esportes',
        rating: 4.8,
        reviews: 241,
        badge: '10% OFF',
        freeShipping: true
    },
    {
        id: 'camiseta-f7',
        name: 'Camiseta F7 Feminina Proteção UV 50+',
        price: 43.90,
        image: 'img/camiseta-f7.png',
        store: 'F7 New Style',
        category: 'Moda',
        rating: 4.7,
        reviews: 234,
        badge: '25% OFF',
        freeShipping: true
    },
    {
        id: 'headset-gamer',
        name: 'Headset Gamer USB RGB com Microfone',
        price: 319.90,
        image: 'img/Headset.png',
        store: 'Fifine',
        category: 'Eletrônicos',
        rating: 4.8,
        reviews: 130,
        badge: 'Mais vendido',
        freeShipping: false
    },
    {
        id: 'relogio-smartwatch',
        name: 'Relógio Inteligente Smartwatch Alexa',
        price: 207.00,
        image: 'img/Relogio.png',
        store: 'Novanite',
        category: 'Eletrônicos',
        rating: 4.6,
        reviews: 126,
        badge: '',
        freeShipping: true
    },
    {
        id: 'kit-ferramentas',
        name: 'Caixa Jogo de Ferramentas 128 peças',
        price: 153.84,
        image: 'img/Ferramentas.png',
        store: 'Titanium',
        category: 'Casa',
        rating: 4.5,
        reviews: 212,
        badge: '25% OFF',
        freeShipping: true
    },
    {
        id: 'mario-kart',
        name: 'Jogo Mario Kart World',
        price: 439.90,
        image: 'img/Mario.png',
        store: 'Nintendo',
        category: 'Eletrônicos',
        rating: 4.9,
        reviews: 103,
        badge: '',
        freeShipping: true
    },
    {
        id: 'cafeteira-prensa',
        name: 'Cafeteira Prensa Francesa 1L',
        price: 49.99,
        image: 'img/Cafeteira.png',
        store: 'Lyca',
        category: 'Casa',
        rating: 4.5,
        reviews: 445,
        badge: '21% OFF',
        freeShipping: true
    },
    {
        id: 'principia-kit',
        name: 'Principia Kit Reparador Essencial',
        price: 167.99,
        image: 'img/SkinCare.png',
        store: 'Principia',
        category: 'Beleza',
        rating: 4.8,
        reviews: 198,
        badge: '',
        freeShipping: false
    },
    {
        id: 'oculos-unissex',
        name: 'Óculos Clubmaster Retrô',
        price: 49.99,
        image: 'img/Oculos.png',
        store: 'Óculos de Sol Polarizado Unissex',
        category: 'Acessórios',
        rating: 4.7,
        reviews: 76,
        badge: '26% OFF',
        freeShipping: false
    },
    {
        id: 'iphone-11-pro',
        name: 'iPhone 11 Pro',
        price: 899.90,
        oldPrice: 1299.00,
        image: 'img/produtos/iphone-11-pro.png',
        store: 'Amazon',
        category: 'Eletrônicos',
        rating: 4.7,
        reviews: 312,
        badge: '30% OFF',
        freeShipping: true
    },
    {
        id: 'galaxy-s23',
        name: 'Galaxy S23',
        price: 459.00,
        oldPrice: 620.00,
        image: 'img/produtos/galaxy-s23.png',
        store: 'Amazon',
        category: 'Eletrônicos',
        rating: 4.6,
        reviews: 287,
        badge: '26% OFF',
        freeShipping: true
    },
    {
        id: 'tv-samsung',
        name: 'TV Samsung',
        price: 1000.90,
        oldPrice: 3200.00,
        image: 'img/produtos/tv-samsung.jpg',
        store: 'Amazon',
        category: 'Eletrônicos',
        rating: 4.5,
        reviews: 154,
        badge: '68% OFF',
        freeShipping: true
    },
    {
        id: 'tv-lg-43',
        name: 'TV LG 43"',
        price: 860.99,
        oldPrice: 2000.00,
        image: 'img/produtos/tv-lg.png',
        store: 'KaBuM!',
        category: 'Eletrônicos',
        rating: 4.4,
        reviews: 98,
        badge: '56% OFF',
        freeShipping: false
    },
    {
        id: 'playstation-5',
        name: 'PlayStation 5',
        price: 3400.99,
        oldPrice: 4200.00,
        image: 'img/produtos/playstation-5.png',
        store: 'KaBuM!',
        category: 'Eletrônicos',
        rating: 4.9,
        reviews: 421,
        badge: '19% OFF',
        freeShipping: true
    },
    {
        id: 'xbox-series-x',
        name: 'Xbox Series X',
        price: 3600.99,
        oldPrice: 4000.00,
        image: 'img/produtos/xbox-series-x.jpg',
        store: 'Amazon',
        category: 'Eletrônicos',
        rating: 4.8,
        reviews: 265,
        badge: '10% OFF',
        freeShipping: true
    }
];

try {
    const produtosVendedor = JSON.parse(localStorage.getItem('ondeTemProdutosVendedor'));

    if (Array.isArray(produtosVendedor)) {
        produtos.splice(0, produtos.length, ...produtosVendedor);
    }
} catch (erro) {
    console.error('Não foi possível carregar os produtos do vendedor:', erro);
}
