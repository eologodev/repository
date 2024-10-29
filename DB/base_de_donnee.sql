

-- Table des types de poubelles
CREATE TABLE poubelles (
    id INT ,
    couleur VARCHAR(50) NOT NULL,
    description VARCHAR(100) NOT NULL
);



-- Table des déchets spécifiques
CREATE TABLE dechets (
    poubelle_id INT,
    nom VARCHAR(50) NOT NULL,
    FOREIGN KEY (poubelle_id) REFERENCES poubelles(id)
);

-- Insertion des données pour les poubelles
INSERT INTO poubelles (couleur, description) VALUES
(1, 'Verte', 'Verre (bouteilles, bocaux)'),
(2, 'Jaune', 'Plastiques, cartons, emballages'),
(3, 'Bleue', 'Papier, journaux, prospectus'),
(4, 'Grise', 'Ordures ménagères résiduelles'),
(5, 'Marron', 'Biodéchets(déchets non dangereux biodégradables de jardin ou de parc)'),
(6, 'Violet', 'Piles et batteries');




-- Insertion de quelques exemples de déchets
INSERT INTO dechets (nom, poubelle_id) VALUES
(1, 'Bouteille en verre'),
(2, 'Bouteille en plastique'),
(3, 'Journal'),
(2, 'Gobelet en plastique'),
(2, 'Boîte de conserve'),
(4, 'Reste de repas'),
(2, 'Couche'),
(6, 'Pile'),
(2, 'Canette en aluminium'),
(5, 'feuille de plante'),
(4, 'Pot de yaourt');
