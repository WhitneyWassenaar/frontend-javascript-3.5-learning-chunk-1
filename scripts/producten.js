//Werken met collecties
//Ik neem het voorbeeld niet over, ik maak zelf een data verzameling van schoenen
// indentation corrigeren: CTRL + ALT + L

const inventory = [
    {
        type: 'Slingback',
        name: 'Honora',
        brand: 'Dune London',
        gender: 'Women',
        price: 119,
        availableSizes: [36, 37, 38, 39, 40, 41],
        options: {
            removableInsole: false,
            customColor: true,
            waterproof: true,
            archSupport: false,
            lightWeight: true,
            'anti-slip': false,
        },
            originalStock: 10,
            sold: 7,
    },

    {
        type: 'Espadrilles',
        name: 'Eevi',
        brand: 'L.K.Bennett',
        gender: 'Women',
        price: 138,
        availableSizes: [35,36, 37, 38, 39, 40, 41,42],
        options: {
            removableInsole: false,
            customColor: false,
            waterproof: false,
            archSupport: false,
            lightWeight: true,
            'anti-slip': false,
        },
            originalStock: 3,
            sold: 1,
    },

    {
        type: 'Slipper',
        name: 'Elea',
        brand: 'UGG',
        gender: 'Women',
        price: 97.96,
        availableSizes: [37,38,39],
        options: {
            removableInsole: false,
            customColor: false,
            waterproof: false,
            archSupport: false,
            lightWeight: true,
            'anti-slip': false,
        },
            originalStock: 34,
            sold: 18,
    },

    {
        type: 'Sneaker',
        name: 'Gel-Kayano',
        brand: 'ASICS',
        gender: 'Women',
        price: 170,
        availableSizes: [37,38,39,40,43],
        options: {
            removableInsole: true,
            customColor: true,
            waterproof: true,
            archSupport: true,
            lightWeight: false,
            'anti-slip': true,
        },
            originalStock: 6,
            sold: 5,
    },
    {
        type: 'Loafer',
        name: 'Tabi',
        brand: 'Maison Margiela',
        gender: 'Men',
        price: 990,
        availableSizes: [40,41,45],
        options: {
            removableInsole:  true,
            customColor: true,
            waterproof: true,
            archSupport: true,
            lightWeight: false,
            'anti-slip': false,
        },
        originalStock: 44,
        sold: 23,
    },

    {
        type: 'Biker boot',
        name: 'D-Hammer BT D',
        brand: 'Diesel',
        gender: 'Men',
        price: 575,
        availableSizes: [41,43,45],
        options: {
            removableInsole: true,
            customColor: false,
            waterproof: true,
            archSupport: true,
            lightWeight: true,
            'anti-slip': true,
        },
        originalStock: 2,
        sold: 1,
    }
];

console.log(inventory[0].name);
console.log(inventory[2].availableSizes[1]);
console.log(inventory[1].options.removableInsole);
console.log(inventory[1].options['anti-slip']); // object-key met een '-' moeten in blokhaken worden aangeroepen want doe je dat niet, en gebruik je de normale puntnotatie, dn zie het programma het als 2 aparte properties
