/* ============================================
   PERIODIC TABLE DATA
   Contains all 118 elements with their properties
   ============================================ */

const elements = [
    // Period 1
    { number: 1, symbol: 'H', name: 'Hydrogen', mass: '1.008', category: 'nonmetal', period: 1, group: 1 },
    { number: 2, symbol: 'He', name: 'Helium', mass: '4.003', category: 'noble-gas', period: 1, group: 18 },
    
    // Period 2
    { number: 3, symbol: 'Li', name: 'Lithium', mass: '6.941', category: 'alkali-metal', period: 2, group: 1 },
    { number: 4, symbol: 'Be', name: 'Beryllium', mass: '9.012', category: 'alkaline-earth', period: 2, group: 2 },
    { number: 5, symbol: 'B', name: 'Boron', mass: '10.81', category: 'metalloid', period: 2, group: 13 },
    { number: 6, symbol: 'C', name: 'Carbon', mass: '12.01', category: 'nonmetal', period: 2, group: 14 },
    { number: 7, symbol: 'N', name: 'Nitrogen', mass: '14.01', category: 'nonmetal', period: 2, group: 15 },
    { number: 8, symbol: 'O', name: 'Oxygen', mass: '16.00', category: 'nonmetal', period: 2, group: 16 },
    { number: 9, symbol: 'F', name: 'Fluorine', mass: '19.00', category: 'nonmetal', period: 2, group: 17 },
    { number: 10, symbol: 'Ne', name: 'Neon', mass: '20.18', category: 'noble-gas', period: 2, group: 18 },
    
    // Period 3
    { number: 11, symbol: 'Na', name: 'Sodium', mass: '22.99', category: 'alkali-metal', period: 3, group: 1 },
    { number: 12, symbol: 'Mg', name: 'Magnesium', mass: '24.31', category: 'alkaline-earth', period: 3, group: 2 },
    { number: 13, symbol: 'Al', name: 'Aluminum', mass: '26.98', category: 'post-transition', period: 3, group: 13 },
    { number: 14, symbol: 'Si', name: 'Silicon', mass: '28.09', category: 'metalloid', period: 3, group: 14 },
    { number: 15, symbol: 'P', name: 'Phosphorus', mass: '30.97', category: 'nonmetal', period: 3, group: 15 },
    { number: 16, symbol: 'S', name: 'Sulfur', mass: '32.07', category: 'nonmetal', period: 3, group: 16 },
    { number: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.45', category: 'nonmetal', period: 3, group: 17 },
    { number: 18, symbol: 'Ar', name: 'Argon', mass: '39.95', category: 'noble-gas', period: 3, group: 18 },
    
    // Period 4
    { number: 19, symbol: 'K', name: 'Potassium', mass: '39.10', category: 'alkali-metal', period: 4, group: 1 },
    { number: 20, symbol: 'Ca', name: 'Calcium', mass: '40.08', category: 'alkaline-earth', period: 4, group: 2 },
    { number: 21, symbol: 'Sc', name: 'Scandium', mass: '44.96', category: 'transition-metal', period: 4, group: 3 },
    { number: 22, symbol: 'Ti', name: 'Titanium', mass: '47.87', category: 'transition-metal', period: 4, group: 4 },
    { number: 23, symbol: 'V', name: 'Vanadium', mass: '50.94', category: 'transition-metal', period: 4, group: 5 },
    { number: 24, symbol: 'Cr', name: 'Chromium', mass: '52.00', category: 'transition-metal', period: 4, group: 6 },
    { number: 25, symbol: 'Mn', name: 'Manganese', mass: '54.94', category: 'transition-metal', period: 4, group: 7 },
    { number: 26, symbol: 'Fe', name: 'Iron', mass: '55.85', category: 'transition-metal', period: 4, group: 8 },
    { number: 27, symbol: 'Co', name: 'Cobalt', mass: '58.93', category: 'transition-metal', period: 4, group: 9 },
    { number: 28, symbol: 'Ni', name: 'Nickel', mass: '58.69', category: 'transition-metal', period: 4, group: 10 },
    { number: 29, symbol: 'Cu', name: 'Copper', mass: '63.55', category: 'transition-metal', period: 4, group: 11 },
    { number: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', category: 'transition-metal', period: 4, group: 12 },
    { number: 31, symbol: 'Ga', name: 'Gallium', mass: '69.72', category: 'post-transition', period: 4, group: 13 },
    { number: 32, symbol: 'Ge', name: 'Germanium', mass: '72.64', category: 'metalloid', period: 4, group: 14 },
    { number: 33, symbol: 'As', name: 'Arsenic', mass: '74.92', category: 'metalloid', period: 4, group: 15 },
    { number: 34, symbol: 'Se', name: 'Selenium', mass: '78.97', category: 'nonmetal', period: 4, group: 16 },
    { number: 35, symbol: 'Br', name: 'Bromine', mass: '79.90', category: 'nonmetal', period: 4, group: 17 },
    { number: 36, symbol: 'Kr', name: 'Krypton', mass: '83.80', category: 'noble-gas', period: 4, group: 18 },
    
    // Period 5
    { number: 37, symbol: 'Rb', name: 'Rubidium', mass: '85.47', category: 'alkali-metal', period: 5, group: 1 },
    { number: 38, symbol: 'Sr', name: 'Strontium', mass: '87.62', category: 'alkaline-earth', period: 5, group: 2 },
    { number: 39, symbol: 'Y', name: 'Yttrium', mass: '88.91', category: 'transition-metal', period: 5, group: 3 },
    { number: 40, symbol: 'Zr', name: 'Zirconium', mass: '91.22', category: 'transition-metal', period: 5, group: 4 },
    { number: 41, symbol: 'Nb', name: 'Niobium', mass: '92.91', category: 'transition-metal', period: 5, group: 5 },
    { number: 42, symbol: 'Mo', name: 'Molybdenum', mass: '95.96', category: 'transition-metal', period: 5, group: 6 },
    { number: 43, symbol: 'Tc', name: 'Technetium', mass: '[98]', category: 'transition-metal', period: 5, group: 7 },
    { number: 44, symbol: 'Ru', name: 'Ruthenium', mass: '101.1', category: 'transition-metal', period: 5, group: 8 },
    { number: 45, symbol: 'Rh', name: 'Rhodium', mass: '102.9', category: 'transition-metal', period: 5, group: 9 },
    { number: 46, symbol: 'Pd', name: 'Palladium', mass: '106.4', category: 'transition-metal', period: 5, group: 10 },
    { number: 47, symbol: 'Ag', name: 'Silver', mass: '107.9', category: 'transition-metal', period: 5, group: 11 },
    { number: 48, symbol: 'Cd', name: 'Cadmium', mass: '112.4', category: 'transition-metal', period: 5, group: 12 },
    { number: 49, symbol: 'In', name: 'Indium', mass: '114.8', category: 'post-transition', period: 5, group: 13 },
    { number: 50, symbol: 'Sn', name: 'Tin', mass: '118.7', category: 'post-transition', period: 5, group: 14 },
    { number: 51, symbol: 'Sb', name: 'Antimony', mass: '121.8', category: 'metalloid', period: 5, group: 15 },
    { number: 52, symbol: 'Te', name: 'Tellurium', mass: '127.6', category: 'metalloid', period: 5, group: 16 },
    { number: 53, symbol: 'I', name: 'Iodine', mass: '126.9', category: 'nonmetal', period: 5, group: 17 },
    { number: 54, symbol: 'Xe', name: 'Xenon', mass: '131.3', category: 'noble-gas', period: 5, group: 18 },
    
    // Period 6
    { number: 55, symbol: 'Cs', name: 'Cesium', mass: '132.9', category: 'alkali-metal', period: 6, group: 1 },
    { number: 56, symbol: 'Ba', name: 'Barium', mass: '137.3', category: 'alkaline-earth', period: 6, group: 2 },
    { number: 57, symbol: 'La', name: 'Lanthanum', mass: '138.9', category: 'lanthanide', period: 6, group: 3 },
    { number: 72, symbol: 'Hf', name: 'Hafnium', mass: '178.5', category: 'transition-metal', period: 6, group: 4 },
    { number: 73, symbol: 'Ta', name: 'Tantalum', mass: '180.9', category: 'transition-metal', period: 6, group: 5 },
    { number: 74, symbol: 'W', name: 'Tungsten', mass: '183.8', category: 'transition-metal', period: 6, group: 6 },
    { number: 75, symbol: 'Re', name: 'Rhenium', mass: '186.2', category: 'transition-metal', period: 6, group: 7 },
    { number: 76, symbol: 'Os', name: 'Osmium', mass: '190.2', category: 'transition-metal', period: 6, group: 8 },
    { number: 77, symbol: 'Ir', name: 'Iridium', mass: '192.2', category: 'transition-metal', period: 6, group: 9 },
    { number: 78, symbol: 'Pt', name: 'Platinum', mass: '195.1', category: 'transition-metal', period: 6, group: 10 },
    { number: 79, symbol: 'Au', name: 'Gold', mass: '197.0', category: 'transition-metal', period: 6, group: 11 },
    { number: 80, symbol: 'Hg', name: 'Mercury', mass: '200.6', category: 'post-transition', period: 6, group: 12 },
    { number: 81, symbol: 'Tl', name: 'Thallium', mass: '204.4', category: 'post-transition', period: 6, group: 13 },
    { number: 82, symbol: 'Pb', name: 'Lead', mass: '207.2', category: 'post-transition', period: 6, group: 14 },
    { number: 83, symbol: 'Bi', name: 'Bismuth', mass: '208.9', category: 'post-transition', period: 6, group: 15 },
    { number: 84, symbol: 'Po', name: 'Polonium', mass: '[209]', category: 'metalloid', period: 6, group: 16 },
    { number: 85, symbol: 'At', name: 'Astatine', mass: '[210]', category: 'metalloid', period: 6, group: 17 },
    { number: 86, symbol: 'Rn', name: 'Radon', mass: '[222]', category: 'noble-gas', period: 6, group: 18 },
    
    // Period 7
    { number: 87, symbol: 'Fr', name: 'Francium', mass: '[223]', category: 'alkali-metal', period: 7, group: 1 },
    { number: 88, symbol: 'Ra', name: 'Radium', mass: '[226]', category: 'alkaline-earth', period: 7, group: 2 },
    { number: 89, symbol: 'Ac', name: 'Actinium', mass: '[227]', category: 'actinide', period: 7, group: 3 },
    { number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: '[267]', category: 'transition-metal', period: 7, group: 4 },
    { number: 105, symbol: 'Db', name: 'Dubnium', mass: '[268]', category: 'transition-metal', period: 7, group: 5 },
    { number: 106, symbol: 'Sg', name: 'Seaborgium', mass: '[269]', category: 'transition-metal', period: 7, group: 6 },
    { number: 107, symbol: 'Bh', name: 'Bohrium', mass: '[270]', category: 'transition-metal', period: 7, group: 7 },
    { number: 108, symbol: 'Hs', name: 'Hassium', mass: '[277]', category: 'transition-metal', period: 7, group: 8 },
    { number: 109, symbol: 'Mt', name: 'Meitnerium', mass: '[278]', category: 'transition-metal', period: 7, group: 9 },
    { number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: '[281]', category: 'transition-metal', period: 7, group: 10 },
    { number: 111, symbol: 'Rg', name: 'Roentgenium', mass: '[282]', category: 'transition-metal', period: 7, group: 11 },
    { number: 112, symbol: 'Cn', name: 'Copernicium', mass: '[285]', category: 'transition-metal', period: 7, group: 12 },
    { number: 113, symbol: 'Nh', name: 'Nihonium', mass: '[286]', category: 'post-transition', period: 7, group: 13 },
    { number: 114, symbol: 'Fl', name: 'Flerovium', mass: '[289]', category: 'post-transition', period: 7, group: 14 },
    { number: 115, symbol: 'Mc', name: 'Moscovium', mass: '[290]', category: 'post-transition', period: 7, group: 15 },
    { number: 116, symbol: 'Lv', name: 'Livermorium', mass: '[293]', category: 'post-transition', period: 7, group: 16 },
    { number: 117, symbol: 'Ts', name: 'Tennessine', mass: '[294]', category: 'nonmetal', period: 7, group: 17 },
    { number: 118, symbol: 'Og', name: 'Oganesson', mass: '[294]', category: 'noble-gas', period: 7, group: 18 },
    
    // Lanthanides (Period 6, but displayed separately)
    { number: 58, symbol: 'Ce', name: 'Cerium', mass: '140.1', category: 'lanthanide', period: 6, group: -1 },
    { number: 59, symbol: 'Pr', name: 'Praseodymium', mass: '140.9', category: 'lanthanide', period: 6, group: -1 },
    { number: 60, symbol: 'Nd', name: 'Neodymium', mass: '144.2', category: 'lanthanide', period: 6, group: -1 },
    { number: 61, symbol: 'Pm', name: 'Promethium', mass: '[145]', category: 'lanthanide', period: 6, group: -1 },
    { number: 62, symbol: 'Sm', name: 'Samarium', mass: '150.4', category: 'lanthanide', period: 6, group: -1 },
    { number: 63, symbol: 'Eu', name: 'Europium', mass: '152.0', category: 'lanthanide', period: 6, group: -1 },
    { number: 64, symbol: 'Gd', name: 'Gadolinium', mass: '157.3', category: 'lanthanide', period: 6, group: -1 },
    { number: 65, symbol: 'Tb', name: 'Terbium', mass: '158.9', category: 'lanthanide', period: 6, group: -1 },
    { number: 66, symbol: 'Dy', name: 'Dysprosium', mass: '162.5', category: 'lanthanide', period: 6, group: -1 },
    { number: 67, symbol: 'Ho', name: 'Holmium', mass: '164.9', category: 'lanthanide', period: 6, group: -1 },
    { number: 68, symbol: 'Er', name: 'Erbium', mass: '167.3', category: 'lanthanide', period: 6, group: -1 },
    { number: 69, symbol: 'Tm', name: 'Thulium', mass: '168.9', category: 'lanthanide', period: 6, group: -1 },
    { number: 70, symbol: 'Yb', name: 'Ytterbium', mass: '173.0', category: 'lanthanide', period: 6, group: -1 },
    { number: 71, symbol: 'Lu', name: 'Lutetium', mass: '175.0', category: 'lanthanide', period: 6, group: -1 },
    
    // Actinides (Period 7, but displayed separately)
    { number: 90, symbol: 'Th', name: 'Thorium', mass: '232.0', category: 'actinide', period: 7, group: -1 },
    { number: 91, symbol: 'Pa', name: 'Protactinium', mass: '231.0', category: 'actinide', period: 7, group: -1 },
    { number: 92, symbol: 'U', name: 'Uranium', mass: '238.0', category: 'actinide', period: 7, group: -1 },
    { number: 93, symbol: 'Np', name: 'Neptunium', mass: '[237]', category: 'actinide', period: 7, group: -1 },
    { number: 94, symbol: 'Pu', name: 'Plutonium', mass: '[244]', category: 'actinide', period: 7, group: -1 },
    { number: 95, symbol: 'Am', name: 'Americium', mass: '[243]', category: 'actinide', period: 7, group: -1 },
    { number: 96, symbol: 'Cm', name: 'Curium', mass: '[247]', category: 'actinide', period: 7, group: -1 },
    { number: 97, symbol: 'Bk', name: 'Berkelium', mass: '[247]', category: 'actinide', period: 7, group: -1 },
    { number: 98, symbol: 'Cf', name: 'Californium', mass: '[251]', category: 'actinide', period: 7, group: -1 },
    { number: 99, symbol: 'Es', name: 'Einsteinium', mass: '[252]', category: 'actinide', period: 7, group: -1 },
    { number: 100, symbol: 'Fm', name: 'Fermium', mass: '[257]', category: 'actinide', period: 7, group: -1 },
    { number: 101, symbol: 'Md', name: 'Mendelevium', mass: '[258]', category: 'actinide', period: 7, group: -1 },
    { number: 102, symbol: 'No', name: 'Nobelium', mass: '[259]', category: 'actinide', period: 7, group: -1 },
    { number: 103, symbol: 'Lr', name: 'Lawrencium', mass: '[266]', category: 'actinide', period: 7, group: -1 }
];

/* ============================================
   PERIODIC TABLE POSITION MAPPING
   Maps atomic number to grid position (row, col)
   The grid is 9 rows x 18 columns
   ============================================ */

const positionMap = {
    // Period 1
    1: { row: 1, col: 1 },   // H
    2: { row: 1, col: 18 },  // He
    
    // Period 2
    3: { row: 2, col: 1 },   // Li
    4: { row: 2, col: 2 },   // Be
    5: { row: 2, col: 13 },  // B
    6: { row: 2, col: 14 },  // C
    7: { row: 2, col: 15 },  // N
    8: { row: 2, col: 16 },  // O
    9: { row: 2, col: 17 },  // F
    10: { row: 2, col: 18 }, // Ne
    
    // Period 3
    11: { row: 3, col: 1 },  // Na
    12: { row: 3, col: 2 },  // Mg
    13: { row: 3, col: 13 }, // Al
    14: { row: 3, col: 14 }, // Si
    15: { row: 3, col: 15 }, // P
    16: { row: 3, col: 16 }, // S
    17: { row: 3, col: 17 }, // Cl
    18: { row: 3, col: 18 }, // Ar
    
    // Period 4
    19: { row: 4, col: 1 },  // K
    20: { row: 4, col: 2 },  // Ca
    21: { row: 4, col: 3 },  // Sc
    22: { row: 4, col: 4 },  // Ti
    23: { row: 4, col: 5 },  // V
    24: { row: 4, col: 6 },  // Cr
    25: { row: 4, col: 7 },  // Mn
    26: { row: 4, col: 8 },  // Fe
    27: { row: 4, col: 9 },  // Co
    28: { row: 4, col: 10 }, // Ni
    29: { row: 4, col: 11 }, // Cu
    30: { row: 4, col: 12 }, // Zn
    31: { row: 4, col: 13 }, // Ga
    32: { row: 4, col: 14 }, // Ge
    33: { row: 4, col: 15 }, // As
    34: { row: 4, col: 16 }, // Se
    35: { row: 4, col: 17 }, // Br
    36: { row: 4, col: 18 }, // Kr
    
    // Period 5
    37: { row: 5, col: 1 },  // Rb
    38: { row: 5, col: 2 },  // Sr
    39: { row: 5, col: 3 },  // Y
    40: { row: 5, col: 4 },  // Zr
    41: { row: 5, col: 5 },  // Nb
    42: { row: 5, col: 6 },  // Mo
    43: { row: 5, col: 7 },  // Tc
    44: { row: 5, col: 8 },  // Ru
    45: { row: 5, col: 9 },  // Rh
    46: { row: 5, col: 10 }, // Pd
    47: { row: 5, col: 11 }, // Ag
    48: { row: 5, col: 12 }, // Cd
    49: { row: 5, col: 13 }, // In
    50: { row: 5, col: 14 }, // Sn
    51: { row: 5, col: 15 }, // Sb
    52: { row: 5, col: 16 }, // Te
    53: { row: 5, col: 17 }, // I
    54: { row: 5, col: 18 }, // Xe
    
    // Period 6
    55: { row: 6, col: 1 },  // Cs
    56: { row: 6, col: 2 },  // Ba
    57: { row: 6, col: 3 },  // La
    72: { row: 6, col: 4 },  // Hf
    73: { row: 6, col: 5 },  // Ta
    74: { row: 6, col: 6 },  // W
    75: { row: 6, col: 7 },  // Re
    76: { row: 6, col: 8 },  // Os
    77: { row: 6, col: 9 },  // Ir
    78: { row: 6, col: 10 }, // Pt
    79: { row: 6, col: 11 }, // Au
    80: { row: 6, col: 12 }, // Hg
    81: { row: 6, col: 13 }, // Tl
    82: { row: 6, col: 14 }, // Pb
    83: { row: 6, col: 15 }, // Bi
    84: { row: 6, col: 16 }, // Po
    85: { row: 6, col: 17 }, // At
    86: { row: 6, col: 18 }, // Rn
    
    // Period 7
    87: { row: 7, col: 1 },  // Fr
    88: { row: 7, col: 2 },  // Ra
    89: { row: 7, col: 3 },  // Ac
    104: { row: 7, col: 4 }, // Rf
    105: { row: 7, col: 5 }, // Db
    106: { row: 7, col: 6 }, // Sg
    107: { row: 7, col: 7 }, // Bh
    108: { row: 7, col: 8 }, // Hs
    109: { row: 7, col: 9 }, // Mt
    110: { row: 7, col: 10 }, // Ds
    111: { row: 7, col: 11 }, // Rg
    112: { row: 7, col: 12 }, // Cn
    113: { row: 7, col: 13 }, // Nh
    114: { row: 7, col: 14 }, // Fl
    115: { row: 7, col: 15 }, // Mc
    116: { row: 7, col: 16 }, // Lv
    117: { row: 7, col: 17 }, // Ts
    118: { row: 7, col: 18 }, // Og
    
    // Lanthanides (row 8)
    58: { row: 8, col: 4 },  // Ce
    59: { row: 8, col: 5 },  // Pr
    60: { row: 8, col: 6 },  // Nd
    61: { row: 8, col: 7 },  // Pm
    62: { row: 8, col: 8 },  // Sm
    63: { row: 8, col: 9 },  // Eu
    64: { row: 8, col: 10 }, // Gd
    65: { row: 8, col: 11 }, // Tb
    66: { row: 8, col: 12 }, // Dy
    67: { row: 8, col: 13 }, // Ho
    68: { row: 8, col: 14 }, // Er
    69: { row: 8, col: 15 }, // Tm
    70: { row: 8, col: 16 }, // Yb
    71: { row: 8, col: 17 }, // Lu
    
    // Actinides (row 9)
    90: { row: 9, col: 4 },  // Th
    91: { row: 9, col: 5 },  // Pa
    92: { row: 9, col: 6 },  // U
    93: { row: 9, col: 7 },  // Np
    94: { row: 9, col: 8 },  // Pu
    95: { row: 9, col: 9 },  // Am
    96: { row: 9, col: 10 }, // Cm
    97: { row: 9, col: 11 }, // Bk
    98: { row: 9, col: 12 }, // Cf
    99: { row: 9, col: 13 }, // Es
    100: { row: 9, col: 14 }, // Fm
    101: { row: 9, col: 15 }, // Md
    102: { row: 9, col: 16 }, // No
    103: { row: 9, col: 17 }  // Lr
};

/* ============================================
   CATEGORY NAME MAPPING
   Converts category codes to readable names
   ============================================ */

const categoryNames = {
    'alkali-metal': 'Alkali Metal',
    'alkaline-earth': 'Alkaline Earth Metal',
    'transition-metal': 'Transition Metal',
    'post-transition': 'Post-Transition Metal',
    'metalloid': 'Metalloid',
    'nonmetal': 'Nonmetal',
    'noble-gas': 'Noble Gas',
    'lanthanide': 'Lanthanide',
    'actinide': 'Actinide',
    'unknown': 'Unknown Properties'
};

/* ============================================
   INITIALIZE PERIODIC TABLE
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const tableContainer = document.getElementById('periodic-table');
    
    // Create a 9x18 grid (9 rows, 18 columns)
    const totalCells = 9 * 18;
    
    // Initialize all cells as empty
    for (let i = 0; i < totalCells; i++) {
        const cell = document.createElement('div');
        cell.className = 'element element-empty';
        tableContainer.appendChild(cell);
    }
    
    // Place elements in their correct positions
    elements.forEach(element => {
        const pos = positionMap[element.number];
        if (pos) {
            const cellIndex = (pos.row - 1) * 18 + (pos.col - 1);
            const cell = tableContainer.children[cellIndex];
            
            // Remove empty class and add element data
            cell.className = `element ${element.category}`;
            
            // Create element content
            cell.innerHTML = `
                <div class="element-number">${element.number}</div>
                <div class="element-symbol">${element.symbol}</div>
                <div class="element-name">${element.name}</div>
                <div class="element-details">
                    <div class="detail-row">
                        <span class="detail-label">Name:</span>
                        <span>${element.name}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Symbol:</span>
                        <span>${element.symbol}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Atomic Number:</span>
                        <span>${element.number}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Atomic Mass:</span>
                        <span>${element.mass} u</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Category:</span>
                        <span>${categoryNames[element.category] || element.category}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Period:</span>
                        <span>${element.period}</span>
                    </div>
                </div>
            `;
        }
    });
    
    console.log('Periodic table initialized with', elements.length, 'elements');
});

