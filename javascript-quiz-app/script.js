const quiz = [
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel sport de raquette se joue avec une petite balle jaune et un filet ?",
    choices: ["Tennis", "Badminton", "Squash", "Ping-pong"],
    answer: 0,
    explanation: "Le tennis est un sport de raquette qui peut se jouer en simple (un contre un) ou en double (deux contre deux), offrant ainsi différentes dynamiques de jeu et stratégies pour les joueurs.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel club de football a remporté le plus de titres de champion d'Angleterre ?",
    choices: ["Manchester United", "Liverpool", "Arsenal", "Chelsea"],
    answer: 0,
    explanation: "Manchester United détient le record du plus grand nombre de titres de champion d'Angleterre, avec 20 titres à son actif.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a remporté le plus de titres de MVP (Most Valuable Player) en NBA ?",
    choices: ["Michael Jordan", "Kareem Abdul-Jabbar", "LeBron James", "Bill Russell"],
    answer: 1,
    explanation: "Kareem Abdul-Jabbar a remporté le titre de MVP de la NBA à six reprises, ce qui est un record dans l'histoire de la ligue.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel joueur de tennis a remporté le plus de titres du Grand Chelem ?",
    choices: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
    answer: 2,
    explanation: "Novak Djokovic détient le record du plus grand nombre de titres du Grand Chelem en simple, avec 24 titres à son actif.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel joueur de tennis a remporté le Golden Slam (les 4 tournois du Grand Chelem et la médaille d'or olympique) en une seule année ?",
    choices: ["Steffi Graf", "Serena Williams", "Martina Navratilova", "Chris Evert"],
    answer: 0,
    explanation: "Steffi Graf est la seule joueuse de tennis à avoir remporté le Golden Slam en 1988, en remportant les quatre tournois du Grand Chelem et la médaille d'or olympique la même année.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel est le nom du vainqueur des Jeux Olympiques de tennis de table en simple à Paris en 2024 ?",
    choices: ["Ma Long", "Fan Zhendong", "Tomokazu Harimoto", "Hugo Calderano"],
    answer: 1,
    explanation: "Fan Zhendong a remporté la médaille d'or en simple aux Jeux Olympiques de Paris 2024, consolidant ainsi sa position parmi les meilleurs joueurs de tennis de table au monde.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel cycliste a été surnommé 'Le Cannibale' pour sa domination dans les courses ?",
    choices: ["Eddy Merckx", "Bernard Hinault", "Miguel Indurain", "Lance Armstrong"],
    answer: 0,
    explanation: "Eddy Merckx, surnommé 'Le Cannibale', est considéré comme l'un des plus grands cyclistes de tous les temps en raison de sa domination dans les courses et de ses nombreux succès, notamment cinq victoires au Tour de France.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a remporté la première Coupe du Monde de football en 1930 ?",
    choices: ["Uruguay", "Argentine", "Brésil", "Italie"],
    answer: 0,
    explanation: "L'Uruguay a remporté la première Coupe du Monde de football en 1930, battant l'Argentine en finale.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur est connu pour son célèbre 'Sky Hook' ?",
    choices: ["Michael Jordan", "Kareem Abdul-Jabbar", "LeBron James", "Shaquille O'Neal"],
    answer: 1,
    explanation: "Kareem Abdul-Jabbar est connu pour son célèbre 'Sky Hook', un tir efficace qu'il utilisait souvent dans les situations de jeu.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Combien de joueurs composent une équipe de football sur le terrain ?",
    choices: ["9", "10", "11", "12"],
    answer: 2,
    explanation: "Une équipe de football sur le terrain est composée de 11 joueurs.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel joueur est surnommé 'La Pulga' ?",
    choices: ["Cristiano Ronaldo", "Lionel Messi", "Neymar", "Kylian Mbappé"],
    answer: 1,
    explanation: "Lionel Messi est surnommé 'La Pulga' en raison de sa taille imposante et de sa capacité à dribbler les défenseurs.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel est le nom de la célèbre course cycliste qui se déroule en France chaque année ?",
    choices: ["Giro d'Italia", "Tour de France", "Vuelta a España", "Tour de Guangxi"],
    answer: 1,
    explanation: "Le Tour de France est la course cycliste la plus célèbre en France, se déroulant chaque année.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel cycliste a remporté le Tour de France en 2019 ?",
    choices: ["Egan Bernal", "Geraint Thomas", "Chris Froome", "Primož Roglič"],
    answer: 0,
    explanation: "Egan Bernal a remporté le Tour de France en 2019, devenant ainsi le premier Américain à remporter ce prestigieux tour.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel est le nom de la célèbre montée cycliste située dans les Alpes françaises ?",
    choices: ["Col du Tourmalet", "Alpe d'Huez", "Col de la Madeleine", "Col du Galibier"],
    answer: 1,
    explanation: "L'Alpe d'Huez est l'une des montées cyclistes les plus célèbres des Alpes françaises, souvent utilisée lors du Tour de France.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel est le nom de la ligue professionnelle de basket-ball aux États-Unis ?",
    choices: ["NBA", "NFL", "MLB", "NHL"],
    answer: 0,
    explanation: "La NBA (National Basketball Association) est la ligue professionnelle de basket-ball aux États-Unis.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Combien de pays seront présents à la Coupe du Monde de football 2026 ?",
    choices: ["32", "48", "64", "80"],
    answer: 1,
    explanation: "La Coupe du Monde de football 2026 sera jouée au Canada, aux États-Unis et au Mexique, avec 48 pays participants.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Combien de joueurs composent une équipe de basket-ball sur le terrain ?",
    choices: ["5", "7", "9", "11"],
    answer: 0,
    explanation: "Une équipe de basket-ball sur le terrain est composée de 5 joueurs.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Dans quel sport peut-on marquer un but avec la tête ?",
    choices: ["Natation", "Volley-ball", "Football", "Cyclisme"],
    answer: 2,
    explanation: "Dans le football, il est possible de marquer un but avec la tête, notamment lors de corners ou de tirs à la volée.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur a remporté le plus de Tours de France ?",
    choices: ["Miguel Indurain", "Bernard Hinault", "Eddy Merckx", "Lance Armstrong"],
    answer: 2,
    explanation: "Eddy Merckx a remporté le plus de Tours de France, avec cinq victoires entre 1969 et 1974.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel est le nombre maximum de remplaçants autorisés dans un match de football moderne ?",
    choices: ["5", "7", "9", "11"],
    answer: 1,
    explanation: "Le nombre maximum de remplaçants autorisés dans un match de football moderne est de 7.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel pays a remporté l'Euro 2021 de football ?",
    choices: ["Angleterre", "Italie", "Espagne", "France"],
    answer: 1,
    explanation: "L'Italie a remporté l'Euro 2021 de football, battant l'Angleterre en finale.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel joueur détient le record du plus grand nombre de buts en une seule saison de Ligue des champions ?",
    choices: ["Lionel Messi", "Cristiano Ronaldo", "Robert Lewandowski", "Kylian Mbappé"],
    answer: 1,
    explanation: "Cristiano Ronaldo détient le record du plus grand nombre de buts en une seule saison de Ligue des champions.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quelle couleur de carton est utilisée pour sanctionner une faute grave mais non expulsive ?",
    choices: ["Vert", "Jaune", "Rouge", "Bleu"],
    answer: 1,
    explanation: "Le carton jaune est utilisé pour sanctionner une faute grave mais non expulsive.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel gardien a remporté le plus de Ballons d'Or ?",
    choices: ["Peter Schmeichel", "Gianluigi Buffon", "Lev Yashin", "Manuel Neuer"],
    answer: 2,
    explanation: "Lev Yashin a remporté le plus de Ballons d'Or, avec une victoire en 1963.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quelle est la durée normale d'un match de football sans les prolongations ?",
    choices: ["75 minutes", "80 minutes", "90 minutes", "95 minutes"],
    answer: 2,
    explanation: "La durée normale d'un match de football sans les prolongations est de 90 minutes.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Combien de points rapporte une victoire dans la plupart des championnats de football ?",
    choices: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Une victoire dans la plupart des championnats de football rapporte 3 points.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel est le nom du trophée remis au vainqueur du championnat d'Angleterre de Premier League ?",
    choices: ["Le Bouclier", "Le Trophée", "La Coupe", "Le Trophée Premier League"],
    answer: 3,
    explanation: "Le trophée remis au vainqueur du championnat d'Angleterre de Premier League est connu sous le nom de 'Le Trophée Premier League'.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel club italien est surnommé 'Les Rossoneri' ?",
    choices: ["Juventus", "AC Milan", "Inter Milan", "AS Rome"],
    answer: 1,
    explanation: "Le club italien surnommé 'Les Rossoneri' est l'AC Milan.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel pays a remporté la Coupe du Monde féminine de football en 2019 ?",
    choices: ["États-Unis", "Pays-Bas", "Suède", "Allemagne"],
    answer: 0,
    explanation: "Les États-Unis ont remporté la Coupe du Monde féminine de football en 2019.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quelle nation est la plus titrée en Coupe d'Afrique des Nations ?",
    choices: ["Égypte", "Cameroun", "Nigeria", "Algérie"],
    answer: 0,
    explanation: "L'Égypte est la nation la plus titrée en Coupe d'Afrique des Nations.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel joueur a remporté le plus grand nombre de Ballons d'Or ?",
    choices: ["Lionel Messi", "Cristiano Ronaldo", "Michel Platini", "Johan Cruyff"],
    answer: 0,
    explanation: "Lionel Messi a remporté le plus grand nombre de Ballons d'Or, avec 8 victoires entre 2009 et 2017.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quelle est la couleur du maillot traditionnel du Real Madrid ?",
    choices: ["Rouge", "Bleu", "Blanc", "Noir"],
    answer: 2,
    explanation: "Le maillot traditionnel du Real Madrid est blanc.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Sur quel continent se déroule la Copa América ?",
    choices: ["Europe", "Asie", "Amérique du Sud", "Afrique"],
    answer: 2,
    explanation: "La Copa América se déroule sur le continent sud-américain.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel joueur détient le record du plus grand nombre de buts en un seul match de Ligue 1 française ?",
    choices: ["Hervé Revelli", "Olivier Giroud", "Kylian Mbappé", "Théo Hernandez"],
    answer: 0,
    explanation: "Hervé Revelli détient le record du plus grand nombre de buts en un seul match de Ligue 1 française, avec 7 buts marqués lors d'un match en 1972.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel est le nom du plus grand stade de football en Espagne ?",
    choices: ["Santiago Bernabéu", "Camp Nou", "Wanda Metropolitano", "Mestalla"],
    answer: 1,
    explanation: "Le Camp Nou, situé à Barcelone, est le plus grand stade de football en Espagne et l'un des plus grands au monde.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a accueilli la Coupe du Monde de football en 2002 ?",
    choices: ["Corée du Sud et Japon", "France", "Allemagne et Pologne", "Brésil et Uruguay"],
    answer: 0,
    explanation: "La Coupe du Monde de football en 2002 a été accueillie par la Corée du Sud et le Japon.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a été élu MVP des finales NBA 2016 ?",
    choices: ["LeBron James", "Stephen Curry", "Kyrie Irving", "Kevin Durant"],
    answer: 0,
    explanation: "LeBron James a été élu MVP des finales NBA 2016.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Combien de points vaut un dunks réussi ?",
    choices: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Un dunk réussi vaut 2 points.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quelle équipe a remporté le plus de titres NBA ?",
    choices: ["Lakers", "Bulls", "Celtics", "Warriors"],
    answer: 2,
    explanation: "Les Boston Celtics détiennent le record du plus grand nombre de titres NBA, avec 17 victoires à leur actif.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a le record de points en un seul match NBA ?",
    choices: ["Kobe Bryant", "Wilt Chamberlain", "Michael Jordan", "LeBron James"],
    answer: 1,
    explanation: "Wilt Chamberlain détient le record de points en un seul match NBA, avec 100 points marqués en 1962.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel est le diamètre officiel d'un ballon de basket-ball de compétition ?",
    choices: ["20 cm", "24 cm", "30 cm", "28 cm"],
    answer: 2,
    explanation: "Le diamètre officiel d'un ballon de basket-ball de compétition est de 24 cm.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur est surnommé 'King James' ?",
    choices: ["LeBron James", "James Harden", "Jimmy Butler", "Karl-Anthony Towns"],
    answer: 0,
    explanation: "LeBron James est surnommé 'King James'.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel pays a remporté le championnat FIBA en 2019 ?",
    choices: ["Espagne", "États-Unis", "France", "Argentine"],
    answer: 0,
    explanation: "L'Espagne a remporté le championnat FIBA en 2019.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel geste consiste à faire rebondir le ballon en marchant ?",
    choices: ["Passing", "Dribble", "Dunk", "Lay-up"],
    answer: 1,
    explanation: "Le dribble consiste à faire rebondir le ballon en marchant.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Combien de temps dure un quart-temps en NBA ?",
    choices: ["8 minutes", "10 minutes", "12 minutes", "15 minutes"],
    answer: 2,
    explanation: "Un quart-temps en NBA dure 12 minutes.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a obtenu le plus grand nombre de triple-doubles en carrière NBA ?",
    choices: ["Magic Johnson", "Russell Westbrook", "Oscar Robertson", "LeBron James"],
    answer: 1,
    explanation: "Russell Westbrook a obtenu le plus grand nombre de triple-doubles en carrière NBA.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel est le nom du panier placé à chaque extrémité du terrain ?",
    choices: ["Cerceau", "Panneau", "Filet", "Panier"],
    answer: 0,
    explanation: "Le panier placé à chaque extrémité du terrain est appelé 'cerceau'.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur porte le numéro 23 et a marqué l'histoire de la NBA ?",
    choices: ["Michael Jordan", "LeBron James", "Kobe Bryant", "Scottie Pippen"],
    answer: 0,
    explanation: "Michael Jordan porte le numéro 23 et a marqué l'histoire de la NBA.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quelle équipe a gagné les NBA Finals 2017 ?",
    choices: ["Golden State Warriors", "Cleveland Cavaliers", "San Antonio Spurs", "Boston Celtics"],
    answer: 0,
    explanation: "Les Golden State Warriors ont gagné les NBA Finals 2017.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel sport se pratique sur une table et avec une petite balle blanche ?",
    choices: ["Tennis", "Badminton", "Squash", "Ping-pong"],
    answer: 3,
    explanation: "Le ping-pong se pratique sur une table et avec une petite balle blanche.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel sport de raquette se joue avec un volant ?",
    choices: ["Tennis", "Badminton", "Squash", "Pickleball"],
    answer: 1,
    explanation: "Le badminton se joue avec un volant.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quelle est la surface officielle pour un match de badminton en simple ?",
    choices: ["Terrasse", "Gazon", "Sol synthétique", "Dure"],
    answer: 2,
    explanation: "La surface officielle pour un match de badminton en simple est le sol synthétique.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quelle raquette est généralement plus petite : tennis ou squash ?",
    choices: ["Tennis", "Squash", "Badminton", "Ping-pong"],
    answer: 1,
    explanation: "La raquette de squash est généralement plus petite que celle de tennis.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Dans quel sport utilise-t-on un cordage très serré et des balles légèrement pressurisées ?",
    choices: ["Ping-pong", "Tennis", "Badminton", "Squash"],
    answer: 1,
    explanation: "Le tennis utilise un cordage très serré et des balles légèrement pressurisées.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel tournoi de tennis se déroule sur gazon ?",
    choices: ["Roland-Garros", "Wimbledon", "US Open", "Australian Open"],
    answer: 1,
    explanation: "Le tournoi de Wimbledon se déroule sur gazon.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel sport se joue avec une cage et un filet au fond ?",
    choices: ["Squash", "Tennis", "Badminton", "Ping-pong"],
    answer: 0,
    explanation: "Le squash se joue avec une cage et un filet au fond.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel joueur de tennis a remporté le plus de titres à Roland-Garros en simple hommes ?",
    choices: ["Rafael Nadal", "Roger Federer", "Novak Djokovic", "Björn Borg"],
    answer: 0,
    explanation: "Rafael Nadal a remporté le plus de titres à Roland-Garros en simple hommes.(14 titres)",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quelle est la longueur maximale d'une raquette de tennis en centimètres ?",
    choices: ["70 cm", "73,7 cm", "75 cm", "77 cm"],
    answer: 1,
    explanation: "La longueur maximale d'une raquette de tennis est de 73,7 cm.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel sport utilise une raquette et se joue en intérieur sur un court en verre ?",
    choices: ["Tennis", "Badminton", "Padel", "Ping-pong"],
    answer: 2,
    explanation: "Le padel utilise une raquette et se joue en intérieur sur un court en verre.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel joueur de tennis a remporté le tournoi de Wimbledon en 2019 chez les hommes ?",
    choices: ["Roger Federer", "Novak Djokovic", "Rafael Nadal", "Andy Murray"],
    answer: 1,
    explanation: "Novak Djokovic a remporté le tournoi de Wimbledon en 2019 chez les hommes.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quelle course cycliste est réputée pour ses pavés et se déroule en France ?",
    choices: ["Paris-Roubaix", "Tour de France", "Giro d'Italia", "Vuelta a España"],
    answer: 0,
    explanation: "La course de Paris-Roubaix est réputée pour ses pavés et se déroule en France.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel grand tour cycliste se termine traditionnellement sur les Champs-Élysées ?",
    choices: ["Giro d'Italia", "Tour de France", "Vuelta a España", "Tour de Suisse"],
    answer: 1,
    explanation: "Le Tour de France se termine traditionnellement sur les Champs-Élysées.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel grimpeur a remporté le Tour de France à cinq reprises avant 1990 ?",
    choices: ["Miguel Indurain", "Bernard Hinault", "Jacques Anquetil", "Miguel Poblet"],
    answer: 1,
    explanation: "Bernard Hinault a remporté le Tour de France à cinq reprises avant 1990.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel cycliste a gagné le Tour de France en 2013 ?",
    choices: ["Thibaut Pinot", "Julian Alaphilippe", "Bernard Hinault", "Chris Froome"],
    answer: 3,
    explanation: "Chris Froome a gagné le Tour de France en 2013.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur a remporté le Giro d'Italia 2023 ?",
    choices: ["Tadej Pogačar", "Primož Roglič", "Vincenzo Nibali", "Richard Carapaz"],
    answer: 0,
    explanation: "Tadej Pogačar a remporté le Giro d'Italia 2023.",
  },
  { 
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel maillot est porté par le leader du Giro d'Italia ?",
    choices: ["Jaune", "Rose", "Violet", "Vert"],
    answer: 1,
    explanation: "Le maillot rose est porté par le leader du Giro d'Italia.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel est le nom du coureur ayant remporté plusieurs Tours de France et surnommé 'Le Pirate' ?",
    choices: ["Marco Pantani", "Bernard Hinault", "Greg LeMond", "Lance Armstrong"],
    answer: 0,
    explanation: "Marco Pantani, surnommé 'Le Pirate', a remporté plusieurs Tours de France et est célèbre pour son style de grimpeur agressif.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel cycliste a porté le maillot jaune du Tour de France sur les Champs-Élysées en 2022 ?",
    choices: ["Tadej Pogačar", "Primož Roglič", "Jonas Vingegaard", "Egan Bernal"],
    answer: 2,
    explanation: "Jonas Vingegaard a porté le maillot jaune du Tour de France sur les Champs-Élysées en 2022.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel est le nom de la classique cycliste italienne surnommée 'la course des deux mers' ?",
    choices: ["Milan-San Remo", "Tirreno-Adriatico", "Strade Bianche", "Giro di Lombardia"],
    answer: 1,
    explanation: "La classique cycliste italienne surnommée 'la course des deux mers' est le Tirreno-Adriatico, qui relie la mer Tyrrhénienne à la mer Adriatique.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Combien de roues a un vélo de course standard ?",
    choices: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Un vélo de course standard a deux roues.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel coureur belge a remporté le Tour de France cinq fois ?",
    choices: ["Eddy Merckx", "Philippe Gilbert", "Tom Boonen", "Greg LeMond"],
    answer: 0,
    explanation: "Eddy Merckx a remporté le Tour de France cinq fois.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel pays est célèbre pour sa course cycliste le Giro d'Italia ?",
    choices: ["France", "Espagne", "Italie", "Belgique"],
    answer: 2,
    explanation: "L'Italie est célèbre pour sa course cycliste le Giro d'Italia.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel sprinteur italien a gagné plusieurs étapes du Tour de France ?",
    choices: ["Vincenzo Nibali", "Elia Viviani", "Fabio Aru", "Michele Scarponi"],
    answer: 1,
    explanation: "Elia Viviani a gagné plusieurs étapes du Tour de France.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quelle technique est utilisée pour économiser l'énergie en peloton ?",
    choices: ["Drafting", "Shooting", "Jumping", "Diving"],
    answer: 0,
    explanation: "Le drafting est une technique utilisée pour économiser l'énergie en peloton, en ralentissant le vent et en réduisant la résistance aérodynamique.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel est le nom de la montée mythique du Tour de France située en Isère ?",
    choices: ["Col du Tourmalet", "Alpe d'Huez", "Col d'Aubisque", "Col du Galibier"],
    answer: 1,
    explanation: "La montée mythique du Tour de France située en Isère est l'Alpe d'Huez.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel est le rôle principal d'un attaquant ?",
    choices: ["Tirer les coups francs", "Marquer des buts", "Garder le but", "Coach"],
    answer: 1,
    explanation: "Le rôle principal d'un attaquant est de marquer des buts.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel pays a remporté la Coupe du Monde 2014 ?",
    choices: ["Brésil", "Allemagne", "Argentine", "Espagne"],
    answer: 1,
    explanation: "L'Allemagne a remporté la Coupe du Monde 2014.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel joueur a inscrit un triplé lors de la finale de la Ligue des champions 1999 ?",
    choices: ["Cristiano Ronaldo", "Andriy Shevchenko", "Ole Gunnar Solskjær", "Teddy Sheringham"],
    answer: 2,
    explanation: "Ole Gunnar Solskjær a inscrit un triplé lors de la finale de la Ligue des champions 1999.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel est le nom du trophée remporté par l'équipe championne d'Europe des clubs ?",
    choices: ["Coupe du Monde", "Ligue des Champions", "Euro", "Copa"],
    answer: 1,
    explanation: "Le trophée remporté par l'équipe championne d'Europe des clubs est la Ligue des Champions.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel club espagnol détient le record de victoires en Ligue des champions ?",
    choices: ["Real Madrid", "Barcelona", "Atletico Madrid", "Sevilla"],
    answer: 0,
    explanation: "Le Real Madrid détient le record de victoires en Ligue des champions.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a gagné la Coupe d'Afrique des Nations en 2019 ?",
    choices: ["Sénégal", "Algérie", "Cameroun", "Égypte"],
    answer: 1,
    explanation: "L'Algérie a gagné la Coupe d'Afrique des Nations en 2019.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel pays a pour équipe nationale le surnom 'Les Bleus' ?",
    choices: ["France", "Italie", "Brésil", "Argentine"],
    answer: 0,
    explanation: "La France est l'équipe nationale ayant le surnom 'Les Bleus'.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quelle action rapporte trois points en basket ?",
    choices: ["Lay-up", "Tir à 3 points", "Dunk", "Passe"],
    answer: 1,
    explanation : "Un tir à 3 points rapporte trois points en basket-ball lorsqu'il est réussi derrière la ligne des 3 points, qui est située à une distance spécifique du panier. Cette action est plus difficile que les tirs à 2 points, mais elle offre une récompense plus élevée en termes de points.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel est le nom du trophée remis au champion de la NBA ?",
    choices: ["Larry O'Brien Trophy", "Stanley Cup", "Vince Lombardi Trophy", "World Series Trophy"],
    answer: 0,
    explanation : "Le Larry O'Brien Trophy est le trophée remis au champion de la NBA chaque année. Il a été nommé en l'honneur de Larry O'Brien, qui a été commissaire de la NBA de 1975 à 1984. Ce trophée est l'un des plus prestigieux dans le monde du sport et représente l'aboutissement du travail acharné et du talent des équipes qui participent à la ligue.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a remporté le plus de titres NBA avec une même franchise ?",
    choices: ["Bill Russell", "Michael Jordan", "Kobe Bryant", "Tim Duncan"],
    answer: 0,
    explanation: "Bill Russell a remporté 11 titres NBA avec les Boston Celtics, ce qui est un record pour un joueur avec une même franchise. Sa contribution à l'équipe et son impact sur le jeu ont été déterminants pour la domination des Celtics pendant cette période.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel terme désigne la derniere passe avant le score d'un panier ?",
    choices: ["Dribble", "Rebond", "Passe décisive", "Dunk"],
    answer: 2,
    explanation: "La passe décisive, également connue sous le nom d'assist, est la dernière passe effectuée par un joueur avant que son coéquipier ne marque un panier. C'est une action importante qui contribue à la fluidité du jeu et à la réussite de l'équipe.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel sport de raquette se joue en simple ou en double ?",
    choices: ["Basket-ball", "Golf", "Tennis", "Natation"],
    answer: 2,
    explanation: "Le tennis est un sport de raquette qui peut se jouer en simple (un contre un) ou en double (deux contre deux), offrant ainsi différentes dynamiques de jeu et stratégies pour les joueurs.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quelle surface est typique pour le tournoi de Roland-Garros ?",
    choices: ["Gazon", "Terre battue", "Dur", "Moquette"],
    answer: 1,
    explanation : "Roland-Garros est célèbre pour sa surface en terre battue, qui offre des conditions de jeu uniques, favorisant les joueurs avec une bonne endurance et une excellente technique de glisse. Cette surface ralentit la balle et rend les échanges plus longs, ce qui peut être un défi pour les joueurs habitués à des surfaces plus rapides comme le gazon ou le dur.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel joueur a remporté l'Open d'Australie en 2023 ?",
    choices: ["Novak Djokovic", "Rafael Nadal", "Daniil Medvedev", "Carlos Alcaraz"],
    answer: 0,
    explanation: "Novak Djokovic a remporté l'Open d'Australie en 2023, ajoutant ainsi un 10e titre à son palmarès dans ce tournoi, ce qui renforce sa position parmi les plus grands joueurs de tennis de tous les temps.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel équipement de protection est essentiel pour un cycliste ?",
    choices: ["Casque", "Gants", "Lunettes", "Chaussettes"],
    answer: 0,
    explanation: "Le casque est un équipement de protection essentiel pour les cyclistes, car il protège la tête en cas de chute ou d'accident, réduisant ainsi le risque de blessures graves.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur a gagné le Tour de France en 2020 et 2021 ?",
    choices: ["Chris Froome", "Tadej Pogačar", "Primož Roglič", "Egan Bernal"],
    answer: 1,
    explanation: "Tadej Pogačar a remporté le Tour de France en 2020 et 2021, devenant ainsi l'un des plus jeunes vainqueurs de l'histoire de la course et marquant une étape importante dans sa carrière prometteuse.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quelle est la durée moyenne d'une étape du Tour de France ?",
    choices: ["2 heures", "3 heures", "4 heures", "5 heures"],
    answer: 2,
    explanation: "La durée moyenne d'une étape du Tour de France varie généralement entre 3 et 4 heures, en fonction de la distance, du terrain et des conditions météorologiques. Les étapes de montagne peuvent être plus longues en raison de la difficulté du parcours, tandis que les étapes de plaine peuvent être plus rapides.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel type de vélo est utilisé pour les courses en montagne ?",
    choices: ["Vélo de piste", "Vélo de route", "VTT", "BMX"],
    answer: 2,
    explanation: "Les vélos de montagne sont conçus pour affronter les défis du terrain accidenté et offrent une meilleure traction et stabilité sur les chemins de randonnée.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel pays a produit de grands cyclistes comme Eddy Merckx ?",
    choices: ["France", "Belgique", "Italie", "Espagne"],
    answer: 1,
    explanation: "La Belgique a produit de grands cyclistes comme Eddy Merckx, considéré comme l'un des meilleurs cyclistes de tous les temps, avec cinq victoires au Tour de France et de nombreux autres succès dans les classiques et les courses par étapes.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel geste déclenche un penalty ?",
    choices: ["Hors-jeu", "Fautes sur l'arrière", "Main dans la surface", "Touche"],
    answer: 2,
    explanation: "Un penalty est déclenché lorsqu'un joueur commet une faute dans sa propre surface de jeu.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel club français a remporté la Ligue des champions en 1993 ?",
    choices: ["PSG", "Olympique de Marseille", "Lyon", "Monaco"],
    answer: 1,
    explanation: "L'Olympique de Marseille a remporté la Ligue des champions en 1993, devenant ainsi le premier club français à remporter ce prestigieux trophée européen.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a gagné le plus de Copa América ?",
    choices: ["Brésil", "Argentine", "Uruguay", "Chili"],
    answer: 2,
    explanation: "L'Uruguay détient le record du plus grand nombre de victoires en Copa América, avec un total de 15 titres remportés à ce jour.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel geste permet de marquer au panier après une course et un saut ?",
    choices: ["Dunk", "Passe", "Bloc", "Contre"],
    answer: 0,
    explanation: "Le dunk est un geste de basket-ball qui consiste à marquer un panier en sautant et en lançant le ballon avec une main sur le panier.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quelle équipe a battu les Warriors en finale NBA 2022 ?",
    choices: ["Boston Celtics", "Miami Heat", "Dallas Mavericks", "Milwaukee Bucks"],
    answer: 3,
    explanation: "Les Milwaukee Bucks ont remporté les NBA Finals 2022 en battant les Golden State Warriors en six matchs, avec une performance exceptionnelle de Giannis Antetokounmpo qui a été nommé MVP des finales.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel événement de tennis se joue sur terre battue chaque année en France ?",
    choices: ["Wimbledon", "Roland-Garros", "US Open", "Australian Open"],
    answer: 1,
    explanation: "Le tournoi de Roland-Garros se joue sur terre battue chaque année en France.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel joueur de tennis a gagné l'Open d'Australie 2024 chez les hommes ?",
    choices: ["Novak Djokovic", "Carlos Alcaraz", "Daniil Medvedev", "Jannik Sinner"],
    answer: 3,
    explanation: "Jannik Sinner a remporté l'Open d'Australie 2024 chez les hommes, marquant une étape importante dans sa carrière et affirmant son statut de jeune talent prometteur dans le monde du tennis.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel cycliste français a remporté le Tour de France en 1985 ?",
    choices: ["Bernard Hinault", "Laurent Fignon", "Richard Virenque", "Chris Froome"],
    answer: 0,
    explanation: "Bernard Hinault a remporté le Tour de France en 1985.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel maillot est porté par le meilleur sprinteur du Tour de France ?",
    choices: ["Jaune", "Vert", "Blanc", "Rose"],
    answer: 1,
    explanation: "Le maillot vert est porté par le meilleur sprinteur du Tour de France, récompensant le coureur qui accumule le plus de points lors des sprints intermédiaires et à l'arrivée des étapes.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel est le nom de la course cycliste d'une seule étape qui part de Paris et arrive à Roubaix ?",
    choices: ["Paris-Roubaix", "Paris-Nice", "Paris-Tours", "Paris-Brest"],
    answer: 0,
    explanation: "La course cycliste d'une seule étape qui part de Paris et arrive à Roubaix est appelée la Paris-Roubaix.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Combien de mi-temps comporte un match de football ?",
    choices: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Un match de football standard comporte deux mi-temps de 45 minutes chacune, séparées par une pause de 15 minutes.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel club allemand a gagné la Ligue des champions en 2020 ?",
    choices: ["Bayern Munich", "Borussia Dortmund", "RB Leipzig", "Bayer Leverkusen"],
    answer: 0,
    explanation: "Le Bayern Munich a gagné la Ligue des champions en 2020 en battant le Paris Saint-Germain en finale.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel a été le score final de la finale de la Coupe du Monde 2018  ?",
    choices: ["3-1", "4-2", "2-1", "1-0"],
    answer: 1,
    explanation: "La finale de la Coupe du Monde 2018 a été remportée par la France, qui a battu la Croatie 4-2 en finale.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur a marqué 100 points en un seul match NBA ?",
    choices: ["Wilt Chamberlain", "Kobe Bryant", "Michael Jordan", "LeBron James"],
    answer: 0,
    explanation: "Wilt Chamberlain détient le record de points en un seul match NBA avec 100 points, réalisés le 2 mars 1962 lors d'un match entre les Philadelphia Warriors et les New York Knicks.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel joueur a gagné l'US Open 2023 en simple dames ?",
    choices: ["Iga Świątek", "Aryna Sabalenka", "Emma Raducanu", "Naomi Osaka"],
    answer: 0,
    explanation: "Iga Świątek a remporté l'US Open 2023 en simple dames, ajoutant ce titre à son palmarès déjà impressionnant dans le monde du tennis féminin.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur espagnol a souvent excellé sur les grandes montées ?",
    choices: ["Alberto Contador", "Mark Cavendish", "Tom Boonen", "Peter Sagan"],
    answer: 0,
    explanation: "Alberto Contador est un coureur espagnol connu pour ses performances exceptionnelles sur les grandes montées.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel pays organise la Vuelta a España ?",
    choices: ["France", "Italie", "Espagne", "Belgique"],
    answer: 2,
    explanation: "La Vuelta a España est une course cycliste par étapes qui se déroule en Espagne. C'est l'une des trois grandes courses cyclistes par étapes, avec le Tour de France et le Giro d'Italia.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel élément est utilisé pour arrêter le temps lors d'une coupure de jeu ?",
    choices: ["Sifflet", "Carton jaune", "Carton rouge", "Arrêté de jeu"],
    answer: 0,
    explanation: "Le sifflet est utilisé pour arrêter le temps lors d'une coupure de jeu.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel pays a remporté l'Euro 2000 ?",
    choices: ["France", "Italie", "Pays-Bas", "Allemagne"],
    answer: 0,
    explanation: "La France a remporté l'Euro 2000 en battant l'Italie 2-1 en finale grâce à un but en or de David Trezeguet. C'était la deuxième fois que la France remportait le championnat d'Europe des nations.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quelle équipe a gagné la première Ligue des champions en 1956 ?",
    choices: ["Real Madrid", "AC Milan", "Benfica", "Barcelona"],
    answer: 0,
    explanation: "Le Real Madrid a remporté la première édition de la Ligue des champions en 1956, battant le Stade de Reims en finale. Depuis lors, le Real Madrid est devenu le club le plus titré de l'histoire de la compétition.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel instrument sert à chronométrer le temps de jeu ?",
    choices: ["Montre", "Chronomètre", "Horloge de match", "Sifflet"],
    answer: 2,
    explanation: "L'horloge de match est utilisée pour chronométrer le temps de jeu dans un match de basket-ball. Elle indique le temps restant dans chaque quart-temps et est essentielle pour la gestion du temps pendant le jeu.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur a remporté le titre de MVP NBA 2023 ?",
    choices: ["Nikola Jokić", "Giannis Antetokounmpo", "Joel Embiid", "Luka Dončić"],
    answer: 2,
    explanation: "Joel Embiid a remporté le titre de MVP NBA 2023.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quel sport utilise une petite balle et deux raquettes tenues à la main ?",
    choices: ["Tennis", "Ping-pong", "Badminton", "Squash"],
    answer: 1,
    explanation: "Le ping-pong, également connu sous le nom de tennis de table, se joue avec une petite balle et deux raquettes tenues à la main. C'est un sport rapide et dynamique qui peut être pratiqué en simple ou en double.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel joueur de tennis a remporté le plus de titres du Grand Chelem en simple dames ?",
    choices: ["Serena Williams", "Steffi Graf", "Margaret Court", "Chris Evert"],
    answer: 2,
    explanation: "Margaret Court détient le record du plus grand nombre de titres du Grand Chelem en simple dames avec 24 victoires.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel est le nom du maillot distinctif du leader du Tour de France ?",
    choices: ["Maillot Rouge", "Maillot Jaune", "Maillot Vert", "Maillot Blanc"],
    answer: 1,
    explanation: "Le maillot jaune est le symbole du leader du Tour de France.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel cycliste américain a gagné le Tour de France en 1986 ?",
    choices: ["Greg LeMond", "Lance Armstrong", "Andy Hampsten", "Tyler Hamilton"],
    answer: 0,
    explanation: "Greg LeMond a remporté le Tour de France en 1986, devenant ainsi le premier Américain à remporter cette prestigieuse course cycliste.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel coureur a remporté la Vuelta a España en 2022 ?",
    choices: ["Primož Roglič", "Jonas Vingegaard", "Tadej Pogačar", "Remco Evenepoel"],
    answer: 3,
    explanation: "Remco Evenepoel a remporté la Vuelta a España en 2022.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel geste permet de reprendre le jeu après une sortie de but ?",
    choices: ["Touche", "Corner", "Coup franc", "6 mètres"],
    answer: 3,
    explanation: "Le coup de pied de but, souvent appelé '6 mètres', est accordé à l'équipe défensive lorsque le ballon franchit entièrement la ligne de but après avoir été touché en dernier par un joueur de l'équipe attaquante. C'est une manière de reprendre le jeu après une sortie de but.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel titre a remporté le PSG en 2022 ?",
    choices: ["Ligue 1", "Ligue des champions", "Coupe du monde des clubs", "Europa League"],
    answer: 0,
    explanation: "Le PSG a remporté la Ligue 1 en 2022.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a terminé deuxième de la Coupe du Monde 2018 ?",
    choices: ["Brésil", "Argentine", "Croatie", "Belgique"],
    answer: 2,
    explanation: "La Croatie a terminé deuxième de la Coupe du Monde 2018. Score final : France 4 - 2 Croatie.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Quel terme désigne le fait de contrer un tir ?",
    choices: ["Dribble", "Contre", "Passe", "Rebond"],
    answer: 1,
    explanation: "Un contre est une action défensive où un joueur empêche le ballon de rentrer dans le panier en le frappant ou en le bloquant pendant un tir.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur était connu sous le surnom 'The Black Mamba' ?",
    choices: ["Kobe Bryant", "Michael Jordan", "LeBron James", "Kevin Durant"],
    answer: 0,
    explanation: "Kobe Bryant était connu sous le surnom 'The Black Mamba'.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "Quelle surface se trouve dans la plupart des salles de squash ?",
    choices: ["Gazon", "Terre battue", "Mur en verre", "Mur blanc"],
    answer: 3,
    explanation: "La surface des salles de squash est généralement en verre ou en bois.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel est le terme pour un coup joué près du filet au tennis ?",
    choices: ["Smash", "Lob", "Slice", "Volée"],
    answer: 3,
    explanation: "Une volée est un coup joué près du filet au tennis, souvent utilisé pour surprendre l'adversaire et marquer rapidement des points.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel est le nom du grand prix cycliste qui se déroule aux Pays-Bas ?",
    choices: ["Tour de France", "Giro d'Italia", "Tour des Flandres", "Amstel Gold Race"],
    answer: 3,
    explanation: "L'Amstel Gold Race est un grand prix cycliste qui se déroule aux Pays-Bas.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur français a remporté le Tour de France en 1983 ?",
    choices: ["Bernard Hinault", "Laurent Fignon", "Thierry Marie", "Luc Leblanc"],
    answer: 1,
    explanation: "Laurent Fignon a remporté le Tour de France en 1983.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel pays est le plus titré en Coupe du Monde de football masculin ?",
    choices: ["Brésil", "Allemagne", "Italie", "Argentine"],
    answer: 0,
    explanation: "Le Brésil est le pays le plus titré en Coupe du Monde de football masculin avec 5 victoires (1958, 1962, 1970, 1994, 2002).",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quel joueur a remporté le Ballon d'Or en 2021 ?",
    choices: ["Lionel Messi", "Robert Lewandowski", "Karim Benzema", "Cristiano Ronaldo"],
    answer: 0,
    explanation: "Lionel Messi a remporté le Ballon d'Or en 2021.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a accueilli la Coupe du Monde 1998 ?",
    choices: ["France", "Corée du Sud", "Japon", "Espagne"],
    answer: 0,
    explanation: "La Coupe du Monde 1998 a été organisée par la France, marquant la première fois que le pays accueillait cet événement majeur du football.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur est le meilleur marqueur de l'histoire de la NBA ?",
    choices: ["Kareem Abdul-Jabbar", "LeBron James", "Kobe Bryant", "Michael Jordan"],
    answer: 1,
    explanation: "LeBron James est devenu le meilleur marqueur de l'histoire de la NBA en dépassant le record de Kareem Abdul-Jabbar en 2023.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Facile",
    question: "En moyenne, quelle raquette est la plus légère ?",
    choices: ["Tennis", "Squash", "Badminton", "Ping-pong"],
    answer: 2,
    explanation: "En moyenne, la raquette de badminton est la plus légère parmi les quatre types de raquettes.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel est le nom du tournoi de tennis qui commence l'année civile ?",
    choices: ["Wimbledon", "Roland-Garros", "US Open", "Australian Open"],
    answer: 3,
    explanation: "L'Australian Open est le premier tournoi du Grand Chelem de l'année, se déroulant généralement en janvier.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel type de piste est utilisé pour les épreuves de cyclisme sur piste ?",
    choices: ["Gazon", "Terre battue", "Vélo-route", "Piste en bois"],
    answer: 3,
    explanation: "Les épreuves de cyclisme sur piste se déroulent sur une piste en bois.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel est le surnom de Tadej Pogačar ?",
    choices: ["Baby Face", "Pogi", "El Toro", "The Shark"],
    answer: 1,
    explanation: "Tadej Pogačar est surnommé 'Pogi' en raison de sa performance exceptionnelle en cyclisme.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel joueur a inscrit le but le plus rapide en finale de Ligue des champions ?",
    choices: ["Paolo Maldini", "Gareth Bale", "Sergio Ramos", "Eder"],
    answer: 0,
    explanation: "Paolo Maldini a inscrit le but le plus rapide en finale de Ligue des champions en 1995.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a remporté la finale NBA 2020 avec les Los Angeles Lakers ?",
    choices: ["LeBron James", "Anthony Davis", "Dwight Howard", "Kentavious Caldwell-Pope"],
    answer: 0,
    explanation: "LeBron James a été le leader des Lakers lors de la finale NBA 2020, les menant à la victoire contre les Miami Heat.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel joueur a remporté le tournoi de Wimbledon 2022 chez les hommes ?",
    choices: ["Nick Kyrgios", "Novak Djokovic", "Carlos Alcaraz", "Matteo Berrettini"],
    answer: 1,
    explanation: "Novak Djokovic a remporté Wimbledon 2022 en battant Nick Kyrgios en finale.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel est le surnom du coureur belge Eddy Merckx ?",
    choices: ["Le Cannibale", "Le Costaud", "Le Fauve", "Le Roi"],
    answer: 0,
    explanation: "Eddy Merckx était surnommé 'Le Cannibale' en raison de sa force et de son agressivité sur la piste.",
  },
  {
    category: "Football",
    difficulty: "Facile",
    question: "Quel est le nom d'un coup franc tiré directement au but ?",
    choices: ["Coup de coin", "Penalty", "Coup franc direct", "Tir de loin"],
    answer: 2,
    explanation: "Un coup franc direct est un coup franc qui peut être tiré directement au but sans que le ballon ne touche un autre joueur.",
  },
  {
    category: "Basket-ball",
    difficulty: "Facile",
    question: "Que signifie 'MVP' en basket-ball ?",
    choices: ["Most Valuable Player", "Maximum Victory Points", "Most Valuable Pass", "Major Victory Player"],
    answer: 0,
    explanation: "MVP signifie 'Most Valuable Player', c'est-à-dire le joueur le plus précieux de la saison ou d'un match.",
  },
  {
    category: "Cyclisme",
    difficulty: "Facile",
    question: "Quel type de course cycliste se déroule sur plusieurs jours ?",
    choices: ["Une étape", "Un grand tour", "Un critérium", "Un sprint"],
    answer: 1,
    explanation: "Une course sur plusieurs jours est appelée 'un grand tour'.",
  },
  {
    category: "Football",
    difficulty: "Moyen",
    question: "Quelle règle empêche un attaquant d'être trop proche du but avant le ballon ?",
    choices: ["Hors-jeu", "Corner", "Touche", "Faute"],
    answer: 0,
    explanation: "La règle du hors-jeu stipule qu'un attaquant ne peut pas être en position de recevoir le ballon s'il est plus proche du but adverse que le dernier défenseur au moment où le ballon est joué vers lui.",
  },
  {
    category: "Basket-ball",
    difficulty: "Moyen",
    question: "Quel joueur a marqué le panier décisif lors de la finale NBA 2013 ?",
    choices: ["Ray Allen", "LeBron James", "Kobe Bryant", "Dwyane Wade"],
    answer: 0,
    explanation: "Ray Allen a marqué un tir à trois points crucial pour égaliser le score lors de la finale NBA 2013 entre les Miami Heat et les San Antonio Spurs.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Moyen",
    question: "Quel tournoi de tennis est disputé sur dur à New York ?",
    choices: ["Roland-Garros", "Wimbledon", "US Open", "Australian Open"],
    answer: 2,
    explanation: "L'US Open se joue sur une surface dure, tandis que Roland-Garros se joue sur terre battue et Wimbledon sur gazon.",
  },
  {
    category: "Cyclisme",
    difficulty: "Moyen",
    question: "Quel coureur a gagné Paris-Nice 2023 ?",
    choices: ["Tadej Pogačar", "Primož Roglič", "Jonas Vingegaard", "Remco Evenepoel"],
    answer: 0,
    explanation: "Tadej Pogačar a remporté Paris-Nice 2023, confirmant sa forme exceptionnelle en début de saison.",
  },
  {
    category: "Football",
    difficulty: "Difficile",
    question: "Quel pays a accueilli la Coupe du Monde en 2010 ?",
    choices: ["Afrique du Sud", "Brésil", "Russie", "Qatar"],
    answer: 0,
    explanation: "L'Afrique du Sud a accueilli la Coupe du Monde en 2010.",
  },
  {
    category: "Basket-ball",
    difficulty: "Difficile",
    question: "Quel joueur a remporté le titre de meilleur marqueur NBA 2021-2022 ?",
    choices: ["Joel Embiid", "Giannis Antetokounmpo", "Luka Dončić", "Stephen Curry"],
    answer: 0,
    explanation: "Joel Embiid a remporté le titre de meilleur marqueur NBA 2021-2022.",
  },
  {
    category: "Sport de Raquette",
    difficulty: "Difficile",
    question: "Quel joueur de tennis a gagné Roland-Garros 2023 en simple messieurs ?",
    choices: ["Novak Djokovic", "Carlos Alcaraz", "Rafael Nadal", "Jannik Sinner"],
    answer: 0,
    explanation: "Novak Djokovic a remporté Roland-Garros 2023 en simple messieurs, Carlos Alcaraz l'année suivante.",
  },
  {
    category: "Cyclisme",
    difficulty: "Difficile",
    question: "Quel est le surnom du coureur italien Fausto Coppi ?",
    choices: ["Le Campionissimo", "Le Cannibale", "El Pistolero", "The Rocket"],
    answer: 0,
    explanation: "Fausto Coppi, le célèbre coureur italien, était surnommé 'Le Campionissimo'.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de joueurs compose une équipe de rugby à XV sur le terrain ?",
    choices: ["13", "15", "11", "7"],
    answer: 1,
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de points rapporte un essai en rugby à XV ?",
    choices: ["3", "4", "5", "6"],
    answer: 2,
    explanation : "En rugby à XV, un essai réussi rapporte 5 points à l'équipe qui le marque",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de points rapporte une transformation réussie ?",
    choices: ["1", "2", "3", "4"],
    answer: 1,
    explanation : "En rugby à XV, une transformation réussie rapporte 2 points à l'équipe qui la marque",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de points rapporte une pénalité ?",
    choices: ["2", "3", "1", "4"],
    answer: 1,
    explanation : "En rugby à XV, une pénalité réussie rapporte 3 points à l'équipe qui la marque",
  },
  {
    category: "Rugby",
    difficulty: "Moyen",
    question: "Quel pays a remporté la Coupe du Monde de rugby en 2019 ?",
    choices: ["Angleterre", "Afrique du Sud", "Nouvelle-Zélande", "Australie"],
    answer: 1,
    explanation: "L'Afrique du Sud a remporté la Coupe du Monde de rugby en 2019 en battant l'Angleterre en finale.",
  },
  {
    category: "Rugby",
    difficulty: "Moyen",
    question: "Quelle position porte traditionnellement le numéro 10 ?",
    choices: ["Pilier", "Demi d'ouverture", "Troisième ligne", "Talonneur"],
    answer: 1,
    explanation: "En rugby à XV, la position qui porte traditionnellement le numéro 10 est le demi d'ouverture.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de joueurs composent une équipe en rugby à VII ?",
    choices: ["5", "6", "7", "8"],
    answer: 2,
    explanation : "En rugby à VII, une équipe est composée de 7 joueurs sur le terrain, d'où le nom 'rugby à VII'.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Comment appelle-t-on la mêlée en anglais ?",
    choices: ["Scrum", "Lineout", "Ruck", "Maul"],
    answer: 0,
    explanation: "En rugby, la mêlée est appelée 'scrum' en anglais.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Comment traduit-on 'essai' en anglais dans le rugby ?",
    choices: ["Goal", "Try", "Tryout", "Touch"],
    answer: 1,
    explanation: "En rugby, 'essai' se traduit par 'try' en anglais.",
  },
  {
    category: "Rugby",
    difficulty: "Moyen",
    question: "Qu'est-ce qu'une 'touche' ?",
    choices: ["Relance depuis la ligne de but", "Remise en jeu depuis la ligne de touche", "Mêlée", "Pénalité"],
    answer: 1,
    explanation: "En rugby, une 'touche' est une remise en jeu depuis la ligne de touche lancée par le talonneur.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Combien de points rapporte un drop ?",
    choices: ["1", "2", "3", "4"],
    answer: 2,
    explanation : "En rugby à XV, un drop réussi rapporte 3 points à l'équipe qui le marque",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Quel joueur porte traditionnellement le numéro 1 ?",
    choices: ["Demi de mêlée", "Pilier", "Talonneur", "Ailier"],
    answer: 1,
    explanation : "En rugby à XV, le joueur qui porte traditionnellement le numéro 1 est le pilier gauche, qui joue un rôle clé dans la mêlée et les phases de contact.",
  },
  {
    category: "Rugby",
    difficulty: "Facile",
    question: "Quelle équipe nationale est surnommée les All Blacks ?",
    choices: ["Australie", "Afrique du Sud", "Nouvelle-Zélande", "Angleterre"],
    answer: 2,
    explanation: "Les All Blacks sont l'équipe nationale de rugby de la Nouvelle-Zélande."
  },
  {
    category: "Rugby",
    difficulty: "Moyen",
    question: "Quel trophée est disputé entre l'Angleterre et l'Écosse chaque année ?",
    choices: ["Calcutta Cup", "Bledisloe Cup", "Webb Ellis Cup", "Six Nations Trophy"],
    answer: 0,
    explanation: "Le trophée disputé entre l'Angleterre et l'Écosse chaque année est le Calcutta Cup."
  },
  {
    category: "Rugby",
    difficulty: "Moyen",
    question: "Quel joueur français a été élu Joueur mondial World Rugby 2021 ?",
    choices: ["Charles Ollivon", "Antoine Dupont", "Romain Ntamack", "Grégory Alldritt"],
    answer: 1,
    explanation: "Antoine Dupont a été élu Joueur mondial World Rugby 2021."
  },
  
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel pays a remporté la première Coupe du Monde de rugby en 1987 ?",
    choices: ["Nouvelle-Zélande", "Australie", "France", "Angleterre"],
    answer: 0,
    explanation: "La première Coupe du Monde de rugby a été remportée par la Nouvelle-Zélande en 1987.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel est le nom du trophée remis au vainqueur de la Coupe du Monde de rugby ?",
    choices: ["Bledisloe Cup", "Calcutta Cup", "Webb Ellis Cup", "Six Nations Trophy"],
    answer: 2,
    explanation : "Le trophée remis au vainqueur de la Coupe du Monde de rugby est la Webb Ellis Cup, du nom de William Webb Ellis, qui est considéré comme l'inventeur du rugby.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel poste porte traditionnellement le numéro 2 ?",
    choices: ["Pilier", "Talonneur", "Deuxième ligne", "Troisième ligne"],
    answer: 1,
    explanation : "En rugby à XV, le joueur qui porte traditionnellement le numéro 2 est le talonneur, qui joue un rôle clé dans la mêlée et les touches.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Combien de minutes dure une mi-temps en rugby à XV ?",
    choices: ["30", "35", "40", "45"],
    answer: 2,
    explanation: "En rugby à XV, une mi-temps dure 40 minutes.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel pays a remporté la Coupe du Monde de rugby en 2003 ?",
    choices: ["Nouvelle-Zélande", "Angleterre", "Australie", "Afrique du Sud"],
    answer: 1,
    explanation: "L'Angleterre a remporté la Coupe du Monde de rugby en 2003 en battant l'Australie en finale grâce à un drop de Jonny Wilkinson dans les dernières secondes du match.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Que désigne le terme 'ruck' ?",
    choices: ["Phase de jeu avec le ballon au sol et des joueurs debout qui se disputent le ballon", "Remise en jeu depuis la touche", "Mêlée ordonnée", "Relance depuis la ligne de 22 mètres"],
    answer: 0,
    explanation: "En rugby, un 'ruck' est une phase de jeu où les joueurs se disputent le ballon au sol.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quelle équipe remporte traditionnellement la Bledisloe Cup entre la Nouvelle-Zélande et l'Australie ?",
    choices: ["Nouvelle-Zélande", "Australie", "Angleterre", "Afrique du Sud"],
    answer: 0,
    explanation: "La Bledisloe Cup est disputée chaque année entre la Nouvelle-Zélande et l'Australie, avec la Nouvelle-Zélande remportant traditionnellement le trophée.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel geste est généralement sanctionné par un carton rouge immédiat ?",
    choices: ["Plaquage dangereux à la tête", "En-avant", "Touche incorrecte", "Passe en avant"],
    answer: 0,
    explanation: "Un plaquage dangereux à la tête est généralement sanctionné par un carton rouge immédiat en rugby, car il met en danger la sécurité des joueurs.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quel coup de pied est utilisé pour tenter un 'drop goal' ?",
    choices: ["Drop", "Pénalité", "Transformation", "Box kick"],
    answer: 0,
    explanation: "Le 'drop goal' est un coup de pied effectué lors d'une situation de jeu spécifique, généralement après un 'drop' du ballon par le gardien de but.",
  },
  {
    category: "Rugby",
    difficulty: "Difficile",
    question: "Quelle équipe nationale est surnommée les Springboks ?",
    choices: ["Nouvelle-Zélande", "Afrique du Sud", "Angleterre", "Australie"],
    answer: 1,
    explanation: "Les Springboks sont l'équipe nationale de rugby d'Afrique du Sud.",
  },
];
const categories = ["Tous les sports", "Football", "Basket-ball", "Sport de Raquette", "Cyclisme", "Rugby"];

const categoryArea = document.getElementById("category-area");
const categoryButtons = document.getElementById("category-buttons");
const sortSelect = document.getElementById("sort-select");
const difficultySelect = document.getElementById("difficulty-select");
const questionCountInput = document.getElementById("question-count-input");
const quizArea = document.getElementById("quiz-area");
const changeCategoryButton = document.getElementById("change-category-btn");
const questionArea = document.getElementById("question-area");
const choicesContainer = document.getElementById("choices");
const explanationArea = document.getElementById("explanation-area");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const scoreboard = document.getElementById("scoreboard");
const multiplayerScoreboard = document.getElementById("multiplayer-scoreboard");
const timerElement = document.getElementById("timer");
const qrCodeContainer = document.getElementById("qr-code");
const multiplayerQrCodeContainer = document.getElementById("multiplayer-qr-code");
const soloModeButton = document.getElementById("solo-mode-btn");
const multiModeButton = document.getElementById("multi-mode-btn");
const soloControls = document.getElementById("solo-controls");
const multiplayerControls = document.getElementById("multiplayer-controls");
const playerNameCreate = document.getElementById("player-name-create");
const playerNameJoin = document.getElementById("player-name-join");
const roomCodeInput = document.getElementById("room-code-input");
const createRoomButton = document.getElementById("create-room-btn");
const joinRoomButton = document.getElementById("join-room-btn");
const multiplayerLobby = document.getElementById("multiplayer-lobby");
const roomCodeDisplay = document.getElementById("room-code-display");
const roomSettingsDisplay = document.getElementById("room-settings-display");
const playerList = document.getElementById("player-list");
const startMultiplayerButton = document.getElementById("start-multiplayer-btn");
const multiplayerStatus = document.getElementById("multiplayer-status");
const multiplayerCategorySelect = document.getElementById("multiplayer-category-select");
const multiplayerQuestionCountInput = document.getElementById("multiplayer-question-count-input");
const APOLLON_URL = "https://apollon-delta.vercel.app/";
const APOLLON_IMAGE_URL = `${APOLLON_URL}favicon.ico?favicon.2vob68tjqpejf.ico`;

let socket = null;
let roomCode = null;
let isMultiplayer = false;
let multiplayerStarted = false;
let currentPlayerSocketId = null;
let isRoomHost = false;

function getQrQuizUrl() {
  const configuredUrl = typeof window.QUIZ_PUBLIC_URL === "string" ? window.QUIZ_PUBLIC_URL.trim() : "";
  return configuredUrl || window.location.href;
}

function isLocalQuizUrl(url) {
  try {
    const parsedUrl = new URL(url, window.location.href);
    return (
      parsedUrl.protocol === "file:" ||
      parsedUrl.hostname === "localhost" ||
      parsedUrl.hostname === "127.0.0.1" ||
      parsedUrl.hostname === "::1"
    );
  } catch (error) {
    return true;
  }
}

function renderQrCode(container = qrCodeContainer) {
  if (!container) return;
  const quizUrl = getQrQuizUrl();
  const isLocalUrl = isLocalQuizUrl(quizUrl);
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?format=png&size=220x220&data=${encodeURIComponent(
    quizUrl
  )}`;
  container.innerHTML = `
    <img src="${qrSrc}" alt="QR code vers le quiz" />
    <a href="${quizUrl}" target="_blank" rel="noopener noreferrer">Ouvrir le quiz en ligne</a>
    ${isLocalUrl ? '<p class="qr-note">Pour que le QR code fonctionne sur d\'autres appareils, publie le quiz en ligne puis lance le serveur avec <code>PUBLIC_URL=https://ton-site.com npm start</code>.</p>' : ''}
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderApollonAd() {
  return `
    <section class="apollon-ad" aria-label="Publicite Apollon">
      <a class="apollon-ad-link" href="${APOLLON_URL}" target="_blank" rel="noopener noreferrer">
        <img src="${APOLLON_IMAGE_URL}" alt="Apollon" class="apollon-ad-image" />
        <span class="apollon-ad-content">
          <span class="apollon-ad-kicker">Apollon</span>
          <strong>Nourris ta performance</strong>
          <span class="apollon-ad-url">Decouvrir le site</span>
        </span>
      </a>
    </section>
  `;
}

function connectMultiplayer() {
  if (!window.io) {
    multiplayerStatus.textContent = "Impossible de charger Socket.IO. Vérifie la connexion internet ou le script du CDN.";
    return false;
  }

  if (socket) return true;

  socket = io();

  socket.on("connect", () => {
    currentPlayerSocketId = socket.id;
    multiplayerStatus.textContent = "Connecté au serveur multijoueur.";
  });

  socket.on("connect_error", () => {
    multiplayerStatus.textContent = "Connexion au serveur multijoueur impossible. Verifie que le deploiement Render est bien en ligne.";
  });

  socket.on("roomUpdate", (data) => {
    roomCode = data.roomCode;
    isRoomHost = data.hostId === currentPlayerSocketId;
    roomCodeDisplay.textContent = roomCode;
    renderPlayerList(data.players);
    renderRoomSettings(data.settings);
    updateHostControls();
    multiplayerLobby.classList.remove("hidden");
  });

  socket.on("gameStarted", () => {
    multiplayerStarted = true;
    isMultiplayer = true;
    showQuizArea();
    multiplayerScoreboard.classList.remove("hidden");
    multiplayerStatus.textContent = "La partie a commencé ! Réponds à la question.";
    nextButton.hidden = true;
  });

  socket.on("question", (data) => {
    multiplayerStarted = true;
    roomCode = data.roomCode;
    currentCategory = "Multijoueur";
    currentIndex = data.currentIndex;
    quizQuestions = [data.question];
    renderMultiplayerQuestion(data.question, data.currentIndex, data.totalQuestions);
    renderMultiplayerRanking(data.ranking, "Classement actuel");
  });

  socket.on("answerResult", (data) => {
    if (!multiplayerStarted) return;
    selectedChoice = data.answerIndex;
    renderMultiplayerRanking(data.ranking, "Classement actuel");
    multiplayerStatus.textContent = data.message || "Réponse enregistrée. La partie continue.";
  });

  socket.on("rankingUpdate", (data) => {
    if (!multiplayerStarted) return;
    renderMultiplayerRanking(data.ranking, data.title || "Classement actuel");
  });

  socket.on("questionResults", (data) => {
    renderMultiplayerQuestionResults(data);
  });

  socket.on("gameOver", (data) => {
    multiplayerStatus.textContent = "Partie terminée !";
    renderMultiplayerFinalResults(data);
    nextButton.hidden = true;
  });

  socket.on("errorMessage", (message) => {
    multiplayerStatus.textContent = message;
  });

  return true;
}

function renderPlayerList(players) {
  playerList.innerHTML = players
    .map((player) => `<li>${escapeHtml(player.name)}${player.isHost ? ' <span class="host-badge">Hôte</span>' : ""} — ${player.score} point(s)</li>`)
    .join("");
}

function renderRoomSettings(settings) {
  if (!roomSettingsDisplay || !settings) return;
  roomSettingsDisplay.textContent = `Catégorie : ${settings.category} — ${settings.questionCount} question(s)`;
}

function updateHostControls() {
  startMultiplayerButton.disabled = !isRoomHost;
  startMultiplayerButton.textContent = isRoomHost ? "Commencer la partie" : "En attente de l'hôte";
}

function getMultiplayerSettings() {
  const questionCount = parseInt(multiplayerQuestionCountInput.value, 10);
  return {
    category: multiplayerCategorySelect.value,
    questionCount: Number.isNaN(questionCount) ? 6 : questionCount,
  };
}

function renderMultiplayerRanking(ranking, title = "Classement") {
  const rows = (ranking || [])
    .map(
      (player) => `
        <tr>
          <td>${player.rank}</td>
          <td>${escapeHtml(player.name)}</td>
          <td>${player.score}</td>
        </tr>
      `
    )
    .join("");

  multiplayerScoreboard.innerHTML = `
    <div class="ranking-panel">
      <h2>${escapeHtml(title)}</h2>
      <table class="results-table compact-table">
        <thead>
          <tr>
            <th>Place</th>
            <th>Participant</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderMultiplayerQuestionResults(data) {
  clearTimer();
  answered = true;
  multiplayerStatus.textContent = "Resultats de la question. La suite arrive dans quelques secondes.";
  renderMultiplayerRanking(data.ranking, "Classement après la question");
  nextButton.hidden = true;

  const answerRows = data.answers
    .map(
      (answer) => `
        <tr>
          <td>${escapeHtml(answer.name)}</td>
          <td>${escapeHtml(answer.answerText)}</td>
          <td class="${answer.isCorrect ? "result-correct" : "result-wrong"}">
            ${answer.isCorrect ? "Correct" : "Incorrect"}
          </td>
        </tr>
      `
    )
    .join("");

  questionArea.innerHTML = `
    <div class="question-difficulty">Question ${data.questionNumber}/${data.totalQuestions}</div>
    <div class="question-text">${escapeHtml(data.question)}</div>
  `;

  choicesContainer.innerHTML = data.choices
    .map((choice, index) => {
      const classes = ["choice"];
      if (index === data.correctAnswer) classes.push("correct");
      return `<button type="button" class="${classes.join(" ")}" disabled>${escapeHtml(choice)}</button>`;
    })
    .join("");

  explanationArea.innerHTML = `
    <div class="multiplayer-results">
      <h2>Reponses des participants</h2>
      <table class="results-table">
        <thead>
          <tr>
            <th>Participant</th>
            <th>Reponse</th>
            <th>Resultat</th>
          </tr>
        </thead>
        <tbody>${answerRows}</tbody>
      </table>
      <p><strong>Bonne reponse :</strong> ${escapeHtml(data.correctChoice)}</p>
      ${data.explanation ? `<p>${escapeHtml(data.explanation)}</p>` : ""}
    </div>
  `;
  explanationArea.classList.remove("hidden");
}

function renderMultiplayerFinalResults(data) {
  clearTimer();
  multiplayerStarted = false;
  multiplayerStatus.textContent = "Partie terminee.";
  renderMultiplayerRanking(data.ranking, "Classement final");
  questionArea.textContent = "Classement final";
  choicesContainer.innerHTML = "";
  timerElement.textContent = "";
  nextButton.disabled = true;
  restartButton.hidden = false;

  const rankingRows = (data.ranking || [])
    .map(
      (player) => `
        <tr>
          <td>${player.rank}</td>
          <td>${escapeHtml(player.name)}</td>
          <td>${player.score}</td>
        </tr>
      `
    )
    .join("");

  const summaryItems = (data.summary || [])
    .map((item) => {
      const answerRows = item.answers
        .map(
          (answer) => `
            <li>
              <strong>${escapeHtml(answer.name)}</strong> : ${escapeHtml(answer.answerText)}
              <span class="${answer.isCorrect ? "result-correct" : "result-wrong"}">
                (${answer.isCorrect ? "correct" : "incorrect"})
              </span>
            </li>
          `
        )
        .join("");

      return `
        <article class="summary-question">
          <h3>Question ${item.questionNumber}</h3>
          <p>${escapeHtml(item.question)}</p>
          <p><strong>Bonne reponse :</strong> ${escapeHtml(item.correctChoice)}</p>
          <ul>${answerRows}</ul>
        </article>
      `;
    })
    .join("");

  explanationArea.innerHTML = `
    <div class="multiplayer-results">
      <h2>Classement</h2>
      <table class="results-table">
        <thead>
          <tr>
            <th>Place</th>
            <th>Participant</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>${rankingRows}</tbody>
      </table>
      <h2>Resume des questions</h2>
      <div class="summary-list">${summaryItems}</div>
      ${renderApollonAd()}
    </div>
  `;
  explanationArea.classList.remove("hidden");
}

function showSoloMode() {
  isMultiplayer = false;
  multiplayerControls.classList.add("hidden");
  soloControls.classList.remove("hidden");
  multiplayerLobby.classList.add("hidden");
  multiplayerScoreboard.classList.add("hidden");
  nextButton.hidden = false;
  multiplayerStatus.textContent = "";
  isRoomHost = false;
}

function showMultiplayerMode() {
  isMultiplayer = true;
  soloControls.classList.add("hidden");
  multiplayerControls.classList.remove("hidden");
  multiplayerLobby.classList.remove("hidden");
  multiplayerScoreboard.classList.add("hidden");
  nextButton.hidden = true;
  updateHostControls();
  renderQrCode(multiplayerQrCodeContainer);
  connectMultiplayer();
}

function renderMultiplayerQuestion(question, index, total) {
  questionArea.innerHTML = `
    <div class="question-difficulty">Question ${index + 1}/${total}</div>
    <div class="question-text">${question.question}</div>
  `;
  choicesContainer.innerHTML = "";
  selectedChoice = null;
  answered = false;

  question.choices.forEach((choiceText, choiceIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choiceText;
    button.addEventListener("click", () => {
      if (answered || !multiplayerStarted) return;
      submitMultiplayerAnswer(button, choiceIndex);
    });
    choicesContainer.appendChild(button);
  });

  clearTimer();
  resetExplanation();
  startTimer();
}

function submitMultiplayerAnswer(button, index) {
  if (!socket || !roomCode) return;
  answered = true;
  selectedChoice = index;
  Array.from(choicesContainer.children).forEach((child) => {
    child.disabled = true;
    child.classList.remove("selected");
  });
  button.classList.add("selected");
  multiplayerStatus.textContent = "Réponse envoyée, en attente des autres joueurs...";
  socket.emit("submitAnswer", { roomCode, answerIndex: index });
}

function handleMultiplayerTimeout() {
  if (answered) return;
  answered = true;
  clearTimer();
  Array.from(choicesContainer.children).forEach((child) => {
    child.disabled = true;
  });
  multiplayerStatus.textContent = "Temps écoulé. La partie continue dès que la question est révélée.";
}

function showQuizArea() {
  categoryArea.hidden = true;
  quizArea.classList.remove("hidden");
}

function showWelcomeScreen() {
  categoryArea.hidden = false;
  quizArea.classList.add("hidden");
  restartButton.hidden = true;
  renderQrCode();
}

let currentCategory = "Tous les sports";
let currentSort = "none";
let currentDifficulty = "all";
const difficultyOrder = { Facile: 1, Moyen: 2, Difficile: 3 };
let quizQuestions = [];
let currentIndex = 0;
let selectedChoice = null;
let score = 0;
let answered = false;
let timerSeconds = 0;
let timerInterval = null;
let currentAudio = null;
let soloAnswerHistory = [];

function buildCategoryButtons() {
  categoryButtons.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn category-card";
    button.textContent = category;
    button.addEventListener("click", () => selectCategory(category));
    categoryButtons.appendChild(button);
  });
}

function selectCategory(category) {
  currentCategory = category;
  startQuiz(category);
}

function shuffleQuestions(questions) {
  const shuffled = [...questions];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function sortQuestions(questions) {
  if (currentSort === "asc") {
    return [...questions].sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
  }
  if (currentSort === "desc") {
    return [...questions].sort((a, b) => difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty]);
  }
  return questions;
}

function startQuiz(category = "Tous les sports") {
  currentCategory = category;
  quizQuestions =
    category === "Tous les sports"
      ? [...quiz]
      : quiz.filter((item) => item.category === category);

  if (currentDifficulty !== "all") {
    quizQuestions = quizQuestions.filter((item) => item.difficulty === currentDifficulty);
  }

  quizQuestions = sortQuestions(quizQuestions);
  if (currentSort === "none") {
    quizQuestions = shuffleQuestions(quizQuestions);
  }

  let requestedNumber = parseInt(questionCountInput.value, 10);
  if (Number.isNaN(requestedNumber) || requestedNumber < 1) {
    requestedNumber = quizQuestions.length;
  }
  if (requestedNumber < quizQuestions.length) {
    quizQuestions = quizQuestions.slice(0, requestedNumber);
  } else if (requestedNumber > quizQuestions.length) {
    alert(`Seulement ${quizQuestions.length} questions disponibles pour cette sélection. Le quiz utilisera toutes les questions disponibles.`);
  }

  currentIndex = 0;
  selectedChoice = null;
  score = 0;
  answered = false;
  soloAnswerHistory = [];
  restartButton.hidden = true;
  nextButton.textContent = "Suivant";
  nextButton.disabled = true;
  categoryArea.hidden = true;
  quizArea.classList.remove("hidden");

  updateScoreboard();
  if (quizQuestions.length === 0) {
    questionArea.textContent = "Aucune question pour cette catégorie et cette difficulté.";
    choicesContainer.innerHTML = "";
    timerElement.textContent = "";
    nextButton.disabled = true;
    return;
  }
  renderQuestion();
}

function showCategoryScreen() {
  clearTimer();
  categoryArea.hidden = false;
  quizArea.classList.add("hidden");
  restartButton.hidden = true;
  renderQrCode();
}

function updateScoreboard() {
  scoreboard.textContent = `Catégorie : ${currentCategory} • Question ${currentIndex + 1}/${quizQuestions.length} • Score : ${score}`;
}

function startTimer() {
  timerSeconds = 20;
  updateTimer();
  timerInterval = setInterval(() => {
    timerSeconds -= 1;
    updateTimer();
    if (timerSeconds <= 0) {
      if (isMultiplayer && multiplayerStarted) {
        handleMultiplayerTimeout();
        return;
      }
      showResult();
    }
  }, 1000);
}

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimer() {
  timerElement.textContent = `Temps restant : ${timerSeconds}s`;
  timerElement.classList.toggle("critical", timerSeconds <= 5);
}

function setExplanation(text) {
  explanationArea.textContent = text;
  explanationArea.classList.remove("hidden");
}

function resetExplanation() {
  explanationArea.textContent = "";
  explanationArea.classList.add("hidden");
}

function stopRevealSound() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

function playRevealSound(isCorrect) {
  stopRevealSound();
  const soundFile = isCorrect ? "correct.mp3" : "wrong.mp3";
  currentAudio = new Audio(soundFile);
  currentAudio.volume = 0.2;
  currentAudio.play().catch((error) => {
    console.warn("Impossible de jouer le son :", error);
  });
  currentAudio.addEventListener("ended", () => {
    currentAudio = null;
  });
}

function renderQuestion() {
  const current = quizQuestions[currentIndex];
  questionArea.innerHTML = `
    <div class="question-difficulty">Difficulté : ${current.difficulty}</div>
    <div class="question-text">${current.question}</div>
  `;
  choicesContainer.innerHTML = "";
  selectedChoice = null;
  answered = false;
  nextButton.disabled = true;

  current.choices.forEach((choiceText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.textContent = choiceText;
    button.addEventListener("click", () => selectAnswer(button, index));
    choicesContainer.appendChild(button);
  });

  clearTimer();
  resetExplanation();
  startTimer();
}

function selectAnswer(button, index) {
  if (answered) return;
  if (isMultiplayer && multiplayerStarted) {
    submitMultiplayerAnswer(button, index);
    return;
  }

  selectedChoice = index;
  nextButton.disabled = false;
  Array.from(choicesContainer.children).forEach((child) => {
    child.classList.remove("selected");
  });
  button.classList.add("selected");
}

function showResult() {
  if (answered) return;
  answered = true;
  clearTimer();

  const current = quizQuestions[currentIndex];
  const choices = Array.from(choicesContainer.children);
  choices.forEach((button, index) => {
    button.disabled = true;
    if (index === current.answer) {
      button.classList.add("correct");
    }
    if (index === selectedChoice && index !== current.answer) {
      button.classList.add("wrong");
    }
  });

  playRevealSound(selectedChoice === current.answer);

  const explanationText =
    current.explanation ||
    `Explication : la bonne réponse est “${current.choices[current.answer]}”.`;
  setExplanation(explanationText);

  if (selectedChoice === current.answer) {
    score += 1;
  }

  soloAnswerHistory.push({
    questionNumber: currentIndex + 1,
    question: current.question,
    answerText: selectedChoice == null ? "Pas de reponse" : current.choices[selectedChoice],
    correctChoice: current.choices[current.answer],
    isCorrect: selectedChoice === current.answer,
    explanation: current.explanation || "",
  });

  updateScoreboard();
  nextButton.disabled = false;
  if (currentIndex === quizQuestions.length - 1) {
    nextButton.textContent = "Voir le score";
  }
}

function renderSoloSummary() {
  const summaryItems = soloAnswerHistory
    .map(
      (item) => `
        <article class="summary-question">
          <h3>Question ${item.questionNumber}</h3>
          <p>${escapeHtml(item.question)}</p>
          <p>
            <strong>Votre reponse :</strong> ${escapeHtml(item.answerText)}
            <span class="${item.isCorrect ? "result-correct" : "result-wrong"}">
              (${item.isCorrect ? "correct" : "incorrect"})
            </span>
          </p>
          <p><strong>Bonne reponse :</strong> ${escapeHtml(item.correctChoice)}</p>
          ${item.explanation ? `<p>${escapeHtml(item.explanation)}</p>` : ""}
        </article>
      `
    )
    .join("");

  return `
    <section class="solo-summary">
      <h2>Resume des questions</h2>
      <div class="summary-list">${summaryItems}</div>
    </section>
  `;
}

function showFinalScore() {
  questionArea.textContent = "Quiz terminé !";
  choicesContainer.innerHTML = `
    <div class="question-area">
      Vous avez obtenu <strong>${score}</strong> sur <strong>${quizQuestions.length}</strong>.
    </div>
    ${renderSoloSummary()}
    ${renderApollonAd()}
  `;
  timerElement.textContent = "";
  resetExplanation();
  nextButton.disabled = true;
  restartButton.hidden = false;
}

nextButton.addEventListener("click", () => {
  if (!answered) {
    showResult();
    return;
  }

  stopRevealSound();
  currentIndex += 1;
  if (currentIndex < quizQuestions.length) {
    updateScoreboard();
    renderQuestion();
  } else {
    showFinalScore();
  }
});

sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  if (!quizArea.classList.contains("hidden")) {
    startQuiz(currentCategory);
  }
});

difficultySelect.addEventListener("change", () => {
  currentDifficulty = difficultySelect.value;
  if (!quizArea.classList.contains("hidden")) {
    startQuiz(currentCategory);
  }
});

questionCountInput.addEventListener("change", () => {
  if (!quizArea.classList.contains("hidden")) {
    startQuiz(currentCategory);
  }
});

changeCategoryButton.addEventListener("click", showCategoryScreen);
restartButton.addEventListener("click", showCategoryScreen);
soloModeButton.addEventListener("click", showSoloMode);
multiModeButton.addEventListener("click", showMultiplayerMode);
createRoomButton.addEventListener("click", () => {
  const playerName = playerNameCreate.value.trim() || "Joueur";
  if (!socket && !connectMultiplayer()) return;
  socket.emit("createRoom", { playerName, settings: getMultiplayerSettings() });
});
joinRoomButton.addEventListener("click", () => {
  const playerName = playerNameJoin.value.trim() || "Joueur";
  const requestedRoomCode = roomCodeInput.value.trim().toUpperCase();
  if (!requestedRoomCode) {
    multiplayerStatus.textContent = "Entrez un code de salle valide.";
    return;
  }
  if (!socket && !connectMultiplayer()) return;
  socket.emit("joinRoom", { roomCode: requestedRoomCode, playerName });
});
startMultiplayerButton.addEventListener("click", () => {
  if (!socket || !roomCode) return;
  if (!isRoomHost) {
    multiplayerStatus.textContent = "Seul l'hôte peut lancer la partie.";
    return;
  }
  socket.emit("startGame", { roomCode, settings: getMultiplayerSettings() });
});

choicesContainer.addEventListener("click", (event) => {
  if (answered) return;
  const button = event.target.closest(".choice");
  if (!button) return;
  const index = Array.from(choicesContainer.children).indexOf(button);
  selectAnswer(button, index);
});

buildCategoryButtons();
showCategoryScreen();
