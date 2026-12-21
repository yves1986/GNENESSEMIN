// ===== DONNÉES DES BIENS =====
// Tous les biens sont meublés, en location courte durée (long séjour : prix à revoir).
// image: "" affiche « Photo à venir » sur la fiche.

// Appartements meublés (page Résidences)
const residences = [
    {
        "id": 1,
        "title": "Penthouse meublé 4 pièces",
        "category": "residence",
        "price": "100 000 FCFA/nuit",
        "location": "Riviera Faya, Jules Verne, Cocody",
        "rooms": 4,
        "image": "images/residences/banque-des-residences/riviera-faya-penthouse-4-pieces/photo-08.jpeg",
        "features": [
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Penthouse meublé de 4 pièces à la Riviera Faya (Jules Verne). Possible en 3 pièces à 80 000 FCFA/nuit. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 2,
        "title": "Appartement meublé 2 pièces",
        "category": "residence",
        "price": "40 000 FCFA/nuit",
        "location": "Riviera Faya, Jules Verne, Cocody",
        "rooms": 2,
        "image": "images/residences/2-pieces-faya-jules-vernes/photo-07.jpg",
        "features": [
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces à la Riviera Faya (Jules Verne). Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 3,
        "title": "Appartement meublé 3 pièces",
        "category": "residence",
        "price": "70 000 FCFA/nuit",
        "location": "Angré Nouveau CHU, Cocody",
        "rooms": 3,
        "image": "",
        "features": [
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 3 pièces à Angré, quartier du Nouveau CHU. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 4,
        "title": "Appartement meublé 4 pièces",
        "category": "residence",
        "price": "90 000 FCFA/nuit",
        "location": "Angré Nouveau CHU, Cocody",
        "rooms": 4,
        "image": "",
        "features": [
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 4 pièces à Angré, quartier du Nouveau CHU. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 5,
        "title": "Appartement meublé 3 pièces",
        "category": "residence",
        "price": "70 000 FCFA/nuit",
        "location": "Angré 7e tranche, Cocody",
        "rooms": 3,
        "image": "images/residences/banque-des-residences/angre-7e-tranche-3-pieces/photo-06.jpeg",
        "features": [
            "Ascenseur",
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 3 pièces à Angré 7e tranche, immeuble avec ascenseur. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 6,
        "title": "Appartement meublé 2 pièces",
        "category": "residence",
        "price": "40 000 FCFA/nuit",
        "location": "Angré 7e tranche, Cocody",
        "rooms": 2,
        "image": "images/residences/banque-des-residences/angre-7e-tranche-2-pieces/photo-04.jpeg",
        "features": [
            "Ascenseur",
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces à Angré 7e tranche, immeuble avec ascenseur. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 7,
        "title": "Appartement meublé 2 pièces",
        "category": "residence",
        "price": "40 000 FCFA/nuit",
        "location": "Riviera M'badon (ambassade de Chine), Cocody",
        "rooms": 2,
        "image": "images/residences/banque-des-residences/riviera-mbadon/photo-11.jpg",
        "features": [
            "Ascenseur",
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces à la Riviera M'badon, près de l'ambassade de Chine. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 8,
        "title": "Appartement meublé 2 pièces avec piscine",
        "category": "residence",
        "price": "70 000 FCFA/nuit",
        "location": "Plateau, Abidjan",
        "rooms": 2,
        "image": "",
        "features": [
            "Piscine",
            "Ascenseur",
            "Machine à laver",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces au Plateau, résidence avec piscine et ascenseur. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 9,
        "title": "Appartement meublé 2 pièces",
        "category": "residence",
        "price": "40 000 FCFA/nuit",
        "location": "Attoban, Cocody",
        "rooms": 2,
        "image": "",
        "features": [
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces à Attoban. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 10,
        "title": "Appartement meublé 4 pièces",
        "category": "residence",
        "price": "150 000 FCFA/nuit",
        "location": "Zone 4 (Kaizer), Marcory",
        "rooms": 4,
        "image": "images/residences/banque-des-residences/zone-4-kaizer-appartement-4-pieces/photo-11.jpeg",
        "features": [
            "Piscine",
            "Salle de sport",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 4 pièces en Zone 4, au Kaizer, avec piscine et salle de sport dans la résidence. Possible en 3 pièces à 100 000 FCFA/nuit. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 11,
        "title": "Appartement meublé 2 pièces",
        "category": "residence",
        "price": "70 000 FCFA/nuit",
        "location": "Zone 4 (Kaizer), Marcory",
        "rooms": 2,
        "image": "images/residences/zone-4-deux-pieces/photo-07.jpeg",
        "features": [
            "Piscine",
            "Salle de sport",
            "Balcon avec belle vue",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Appartement meublé de 2 pièces en Zone 4, au Kaizer, avec piscine et salle de sport dans la résidence. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court",
        "availability": "Occupé du 15 avril au 14 juin 2026."
    }
];

// Maisons à vendre : aucune pour le moment
const maisons = [];

// Terrains à vendre : aucun pour le moment
const terrains = [];

// Villas meublées (page Location)
const locations = [
    {
        "id": 12,
        "title": "Villa duplex meublée 5 pièces",
        "category": "location",
        "price": "130 000 FCFA/nuit",
        "location": "Angré Château, cité Groupement 4000, Cocody",
        "rooms": 5,
        "image": "images/residences/banque-des-residences/villa-chateau/photo-02.jpg",
        "features": [
            "Machine à laver",
            "Petit jardin",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Villa duplex meublée de 5 pièces près du lycée d'Angré, au Château, en face de la Sococé, dans la cité Groupement 4000. Possible en 4 pièces à 110 000 FCFA/nuit. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court",
        "availability": "Occupée du 1er au 31 mai 2026, disponible à partir du 1er juin 2026."
    },
    {
        "id": 13,
        "title": "Villa duplex meublée 4 pièces avec piscine",
        "category": "location",
        "price": "300 000 FCFA/nuit",
        "location": "Golf, Cocody",
        "rooms": 4,
        "image": "images/residences/banque-des-residences/golf-villa-4-pieces/photo-05.jpg",
        "features": [
            "Piscine privée",
            "Machine à laver",
            "Petit jardin",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Villa duplex meublée de 4 pièces au Golf, avec piscine privée. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 14,
        "title": "Villa duplex meublée 5 pièces avec piscine",
        "category": "location",
        "price": "350 000 FCFA/nuit",
        "location": "Riviera M'badon, Cocody",
        "rooms": 5,
        "image": "images/residences/banque-des-residences/riviera-mbadon-villa-5-pieces/photo-05.jpg",
        "features": [
            "Piscine privée",
            "Machine à laver",
            "Petit jardin",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Villa duplex meublée de 5 pièces à la Riviera M'badon, avec piscine privée. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 15,
        "title": "Villa duplex meublée 6 pièces avec piscine",
        "category": "location",
        "price": "500 000 FCFA/nuit",
        "location": "Angré 8e tranche, Cocody",
        "rooms": 6,
        "image": "images/residences/banque-des-residences/angre-8e-tranche-villa-6-pieces/photo-08.jpg",
        "features": [
            "Piscine privée",
            "Salle de jeux",
            "Salle de cinéma",
            "Bureau",
            "Machine à laver",
            "Petit jardin",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Villa duplex meublée de 6 pièces à Angré 8e tranche : piscine privée, salle de jeux, salle de cinéma et bureau. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    },
    {
        "id": 16,
        "title": "Villa duplex meublée 6 pièces avec piscine",
        "category": "location",
        "price": "450 000 FCFA/nuit",
        "location": "Deux Plateaux Vallon, Cocody",
        "rooms": 6,
        "image": "images/residences/banque-des-residences/deux-plateaux-vallon-villa-6-pieces/photo-01.jpg",
        "features": [
            "Piscine privée",
            "Bureau",
            "Machine à laver",
            "Grand jardin",
            "Wifi haut débit",
            "Canal+",
            "TV Android avec Netflix",
            "Chambres autonomes et spacieuses",
            "Cuisine équipée",
            "Garage"
        ],
        "description": "Villa duplex meublée de 6 pièces aux Deux Plateaux Vallon, avec piscine privée, bureau et grand jardin. Long séjour : prix à revoir ensemble.",
        "type": "location",
        "duration": "court"
    }
];

// ===== TÉMOIGNAGES =====
const temoignages = [
    {
        id: 1,
        name: "Marthe R.",
        location: "Haïti",
        text: "J'ai utilisé les services de cette entreprise durant mes nombreux séjours professionnels en Haïti. Un service irréprochable !",
        rating: 4.6,
        image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        id: 2,
        name: "Daniela J.",
        location: "Paris",
        text: "Les services d'Yves ont transformé mon expérience de location. Mes hôtes sont ravis, et moi aussi !",
        rating: 4.6,
        image: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
        id: 3,
        name: "Elvis G.",
        location: "Abidjan",
        text: "Grâce à Yves, j'ai pu augmenter significativement mes revenus locatifs sans me soucier de la gestion quotidienne. Professionnel et fiable.",
        rating: 4.8,
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 4,
        name: "Jean K.",
        location: "Cocody",
        text: "Une équipe réactive et compétente. Yves m'a trouvé la villa parfaite en moins d'une semaine !",
        rating: 5.0,
        image: "https://randomuser.me/api/portraits/men/55.jpg"
    },
    {
        id: 5,
        name: "Aïcha S.",
        location: "Plateau",
        text: "Professionnalisme et transparence. Je recommande vivement les services de Gnenessemin Immobilier.",
        rating: 4.7,
        image: "https://randomuser.me/api/portraits/women/23.jpg"
    },
    {
        id: 6,
        name: "Mohamed T.",
        location: "Riviera",
        text: "Excellent accompagnement pour l'achat de mon terrain. Yves est un agent de confiance.",
        rating: 4.9,
        image: "https://randomuser.me/api/portraits/men/12.jpg"
    }
];

// ===== PARTENAIRES =====
const partenaires = [
    { id: 1, name: "Hôtel Ivoire", category: "hotel", icon: "🏨", description: "Partenariat exclusif" },
    { id: 2, name: "Hôtel Tiama", category: "hotel", icon: "🏨", description: "Partenaire officiel" },
    { id: 3, name: "Groupe Nasa", category: "entreprise", icon: "🏢", description: "Logements d'entreprise" },
    { id: 4, name: "Orange CI", category: "entreprise", icon: "📱", description: "Partenaire télécom" },
    { id: 5, name: "Ecobank", category: "entreprise", icon: "🏦", description: "Solutions financières" },
    { id: 6, name: "Air France", category: "transport", icon: "✈️", description: "Voyages d'affaires" }
];

// ===== SÉLECTION EXPRESS VENTE =====
// Ids des biens mis en avant sur express-vente.html (ventes et locations)
const expressSelectionIds = [15, 16, 13, 1, 10, 5];

// Fonctions pour récupérer les données
function getResidences() { return residences; }
function getMaisons() { return maisons; }
function getTerrains() { return terrains; }
function getLocations() { return locations; }
function getTemoignages() { return temoignages; }
function getPartenaires() { return partenaires; }

// Tous les biens, toutes catégories confondues
function getAllProperties() {
    return [...residences, ...maisons, ...terrains, ...locations];
}

// Les biens de la sélection Express Vente, dans l'ordre de la sélection
function getExpressProperties() {
    const all = getAllProperties();
    return expressSelectionIds
        .map(id => all.find(p => p.id === id))
        .filter(Boolean);
}
