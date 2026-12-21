
        const THEMES = [
      { nom: "Rose poudré", p: "#d89aa6", c: "#fbf0f2", f: "#fff9fa" },
      { nom: "Terracotta doux", p: "#dc9b82", c: "#fcf1ed", f: "#fffaf8" },
      { nom: "Ocre miel", p: "#d6b06b", c: "#fdf7eb", f: "#fffdf8" },
      { nom: "Vert sauge", p: "#88ad94", c: "#eef5f0", f: "#f8fbf9" },
      { nom: "Vert d'eau", p: "#7eb5b0", c: "#ebf5f4", f: "#f6fbfb" },
      { nom: "Bleu brume", p: "#83acc2", c: "#edf4f8", f: "#f7fbfd" },
      { nom: "Bleu ardoise", p: "#7d92b2", c: "#edf1f7", f: "#f7f9fc" },
      { nom: "Violet lavande", p: "#a391bf", c: "#f3f0f8", f: "#faf8fc" },
      { nom: "Gris souris", p: "#969b9e", c: "#f0f1f2", f: "#f9fafa" },
      { nom: "Marron glacé clair", p: "#b39988", c: "#f6f1ee", f: "#fcfaf8" }
    ];


    const METEOS = [
      { id: "rayonnante", emoji: "☀️", label: "Rayonnante" },
      { id: "calme", emoji: "🌤️", label: "Calme" },
      { id: "mitigee", emoji: "⛅", label: "Mitigée" },
      { id: "fatiguee", emoji: "🥱", label: "Fatiguée" },
      { id: "pression", emoji: "⛈️", label: "Sous pression" },
      { id: "vulnerable", emoji: "🌧️", label: "Vulnérable" }
    ];

    const QUALITES_SOMMEIL = [
      { id: "reparateur", emoji: "😴", label: "Réparateur" },
      { id: "correct", emoji: "🙂", label: "Correct" },
      { id: "agite", emoji: "🥱", label: "Agité / Haché" }
    ];
    const FACTEURS_SOMMEIL = ["📵 Sans écran avant dormir", "🍵 Tisane / Calme", "⏰ Coucher régulier", "💭 Ruminations", "🌡️ Chaleur / Bruit", "☕ Caféine tardive"];

    // =========================================================
    // TA BIBLIOTHÈQUE DE CITATIONS (MODIFIABLE LIBREMENT)
    // Catégories possibles : 'reconfort', 'motivation', 'calme', 'recul', 'femmes'
    // =========================================================
      const BIBLIOTHEQUE_CITATIONS = [
      // --- RÉCONFORT ---
      { cat: "reconfort", texte: "Même la nuit la plus sombre prendra fin et le soleil se lèvera.", auteur: "Victor Hugo (Les Misérables)" },
      { cat: "reconfort", texte: "Il n'y a pas de honte à avancer lentement, tant que l'on ne s'arrête pas tout à fait.", auteur: "Proverbe" },
      { cat: "reconfort", texte: "Soyez doux avec vous-même : vous faites du mieux que vous pouvez avec ce que vous avez aujourd'hui.", auteur: "Pensée bienveillante" },
      { cat: "reconfort", texte: "L’espoir est ce qui nous rend forts. C’est pourquoi nous sommes ici. C’est avec quoi nous combattons lorsque tout le reste est perdu.", auteur: "God of War 3" },
      { cat: "reconfort", texte: "Quelle que soit la noirceur de la nuit, le matin arrive toujours.", auteur: "Final Fantasy X" },
      { cat: "reconfort", texte: "Le courage n’a pas besoin d’être rappelé, car il n’est jamais oublié.", auteur: "Legend of Zelda: Breath of the Wild" },
      { cat: "reconfort", texte: "Un jour la mer aura emporté tout le sable. Les océans s'assècheront, et le soleil s'éteindra. Mais quand ce jour viendra, je t'aimerai encore. Mon amour sera éternel.", auteur: "Les frères Scott" },
      { cat: "reconfort", texte: "La vie n'a pas à être parfaite pour être merveilleuse.", auteur: "Jay-Z" },
      { cat: "reconfort", texte: "Il n'y a que deux façons de vivre sa vie; penser que rien n'est un miracle, ou penser que tout est un miracle.", auteur: "Albert Einstein" },
      { cat: "reconfort", texte: "On ne peut pas changer son destin. Cependant, on peut l'affronter.", auteur: "Salut-sama - Princesse Mononoké" },
      { cat: "reconfort", texte: "Parfois, il faut un peu de rêverie pour continuer à vivre.", auteur: "Misato Katsuragi - Neon Genesis Evangelion" },
      { cat: "reconfort", texte: "Se pardonner et s'accepter tel que l'on est, voilà ce que signifie être fort.", auteur: "Masashi Kishimoto - Naruto" },
      { cat: "reconfort", texte: "Plus l'obscurité est profonde, plus la lumière brille !", auteur: "Kohei Horikoshi - My Hero Academia" },
      { cat: "reconfort", texte: "Quoiqu'il arrive, ne perdez jamais espoir face aux adversités du monde qui vous entoure ! Soyez assez forts pour pouvoir rire de tout, ne vous préoccupez pas du regard des autres.", auteur: "Belmer - One Piece" },
      { cat: "reconfort", texte: "Il y a toujours une lueur d'espoir, même au milieu du désespoir le plus total.", auteur: "Tokyo Ghoul" },
      { cat: "reconfort", texte: "On peut mourir à tout moment, mais vivre demande du courage.", auteur: "Kenshi Himura - Rurouni Kenshin" },
      { cat: "reconfort", texte: "Si c'est le pire jour de votre vie, sachez que demain sera meilleur.", auteur: "Marco Ikusaba - Mirai Nikki" },


      // --- MOTIVATION ---
      { cat: "motivation", texte: "Un voyage de mille lieues commence toujours par un premier pas.", auteur: "Lao Tseu" },
      { cat: "motivation", texte: "Ils ne savaient pas que c'était impossible, alors ils l'ont fait.", auteur: "Mark Twain" },
      { cat: "motivation", texte: "La persévérance n'est pas une longue course ; ce sont plusieurs petites courses l'une après l'autre.", auteur: "Walter Elliot" },
      { cat: "motivation", texte: "Un célèbre explorateur a dit un jour que l’extraordinaire est dans ce que nous faisons, et non dans ce que nous sommes.", auteur: "Tomb Raider (2013)" },
      { cat: "motivation", texte: "Nous faisons tous des choix, mais en réalité, ce sont ces choix qui nous font.", auteur: "Bioshock" },
      { cat: "motivation", texte: "Il est temps de botter des culs et de mâcher du chewing-gum, et je n’ai plus de chewing-gum !", auteur: "Duke Nukem" },
      { cat: "motivation", texte: "Si nos vies sont déjà écrites, il faudrait un homme courageux pour changer le scénario.", auteur: "Alan Wake" },
      { cat: "motivation", texte: "Les hommes ne trébuchent pas sur les montagnes, mais ils tombent sur des pierres.", auteur: "Esquie, Expédition 33" },
      { cat: "motivation", texte: "Nous devons accepter les choses comme elles sont, pas comme nous voudrions qu'elles soient.", auteur: "Renoir, Expédition 33" },
      { cat: "motivation", texte: "L'exception confirme l'aigle, alors j'ai pris mon envol.", auteur: "Oxmo Puccino" },
      { cat: "motivation", texte: "On a traité de rêveurs et d'utopistes tous ceux qui, dans l'histoire, ont fait bouger les choses.", auteur: "Abd al Malik" },
      { cat: "motivation", texte: "Si vous ne prenez pas de risques, vous ne pouvez pas créer d'avenir.", auteur: "Monkey D. Luffy - One Piece" },
      { cat: "motivation", texte: "La confiance en soi est la clé du succès.", auteur: "Assassination Classroom" },
      { cat: "motivation", texte: "Parfois, il suffit d'un sourire pour changer le monde.", auteur: "Kuroko's Basketball" },
      { cat: "motivation", texte: "Quand on arrête de croire en soi, on cesse d'exister.", auteur: "Soul Eater" },
      { cat: "motivation", texte: "Le bonheur ne se trouve pas dans la destination, mais dans le voyage.", auteur: "Gurren Lagann" },
      { cat: "motivation", texte: "Le courage est de continuer à se battre, même quand tout semble perdu.", auteur: "Berserk" },
      { cat: "motivation", texte: "Levez-vous et avancez, vous avez les jambes pour le faire.", auteur: "Edward Elric - Fullmetal Alchemist" },
      { cat: "motivation", texte: "Les gens ne cesseront jamais d'avoir des rêves !", auteur: "Barbe Noire - One Piece" },
      { cat: "motivation", texte: "Aujourd'hui, je ne veux plus qu'une chose. Je veux avoir le courage d'affronter le monde une nouvelle fois.", auteur: "Nana" },
 
      // --- PAROLES DE FEMMES ---
      { cat: "femmes", texte: "On ne naît pas femme : on le devient.", auteur: "Simone de Beauvoir" },
      { cat: "femmes", texte: "Dans la vie, rien n'est à craindre, tout est à comprendre.", auteur: "Marie Curie" },
      { cat: "femmes", texte: "Je ne réclame aucune faveur pour les femmes, tout ce que je demande à nos frères, c’est qu’ils retirent leur pied de notre nuque.", auteur: "Ruth Bader Ginsburg" },
      { cat: "femmes", texte: "Personne n’est trop petit pour avoir un impact et changer le monde.", auteur: "Greta Thunberg" },
      { cat: "femmes", texte: "Si tu n'aimes pas quelque chose, change-le. Si tu ne peux pas le changer, change ton attitude.", auteur: "Maya Angelou" },
      { cat: "femmes", texte: "Avec du cœur, tout est possible.", auteur: "Sarah Hébert" },
      { cat: "femmes", texte: "Le courage est le prix que la vie exige pour accorder la paix.", auteur: "Amelia Earhart" },
      { cat: "femmes", texte: "Les erreurs ne se regrettent pas, elles s’assument. La peur ne se fuit pas, elle se surmonte. L’amour ne se crie pas, il se prouve.", auteur: "Simone Veil" },
      { cat: "femmes", texte: "Embrassez ce qui vous rend unique, même si cela rend les autres mal à l’aise.", auteur: "Aretha Franklin" },
      { cat: "femmes", texte: "Il y a des voyages qui se font avec un seul bagage : le cœur.", auteur: "Audrey Hepburn" },
      { cat: "femmes", texte: "Je n'ai jamais envié quiconque pour son argent ou sa réussite, mais j'ai toujours envié les gens libres pour leur liberté.", auteur: "Nina Simone" },
      { cat: "femmes", texte: "Ne traversez pas la vie en dormant.", auteur: "Amina Slaoui" },
      { cat: "femmes", texte: "N’osez plus, faites tout simplement.", auteur: "Sandra Rey" },
      { cat: "femmes", texte: "Je suis persuadée que les rêves d’aujourd’hui seront les réalités de demain.", auteur: "Malala Yousafzai" },
      { cat: "femmes", texte: "Ne vous résignez jamais.", auteur: "Gisèle Halimi" },
      { cat: "femmes", texte: "Vous ne devez jamais avoir peur de ce que vous faites, quand vous faites ce qui est juste.", auteur: "Rosa Parks" },
      { cat: "femmes", texte: "Tohru, il faut \"croire\", car douter, ça, c'est à la portée de n'importe qui ! C'est très facile ! Je voudrais que tu deviennes quelqu'un qui est capable de \"croire\". Si tu y parviens, tu pourras aider n'importe qui !", auteur: "Fruits Basket" },

      // --- APAISEMENT / CALME ---
      { cat: "calme", texte: "La paix vient de l'intérieur. Ne la cherchez pas à l'extérieur.", auteur: "Bouddha" },
      { cat: "calme", texte: "Ralentir n'est pas perdre du temps, c'est reprendre son souffle.", auteur: "Pensée apaisante" },
      { cat: "calme", texte: "Ne te laisse pas troubler par l'ensemble de ta vie ; concentre-toi uniquement sur l'instant présent.", auteur: "Marc Aurèle (Pensées pour moi-même)" },
      { cat: "calme", texte: "Cherche un arbre et laisse lui t'apprendre le calme.", auteur: "Eckhart Tolle" },
      { cat: "calme", texte: "L'idéal du calme est dans un chat assis.", auteur: "Jules Renard" },
      { cat: "calme", texte: "Le calme, la quiétude, sont choses qui dépendent plus des dispositions intérieures de l'esprit que des circonstances extérieures et l'on peut les goûter même au milieu d'une apparente agitation.", auteur: "Alexandra David-Neel" },
      { cat: "calme", texte: "Gardez votre calme ; la colère n'est pas un argument.", auteur: "Daniel Webster" },
      { cat: "calme", texte: "Sois comme un canard : calme en surface, mais pédalant comme un fou en dessous.", auteur: "Michael Caine" },
      { cat: "calme", texte: "Si tu ne trouves pas le calme, ici et maintenant, tu le trouveras où et tu le trouveras quand ?", auteur: "Maître Dögen" },
      { cat: "calme", texte: "C'est à l'endroit où l'eau est la plus profonde qu'elle est le plus calme.", auteur: "William Shakespeare" },
      { cat: "calme", texte: "Rien n'est plus douloureusement calme qu'un crépuscule d'automne.", auteur: "Emile Zola" },
      { cat: "calme", texte: "Une mer calme n'a jamais fait un bon marin.", auteur: "Proverbe anglais" },
      { cat: "calme", texte: "Rien ne préserve mieux la fraîcheur de la vie que le calme d'un coeur brûlant.", auteur: "Christian Bobin" },
      { cat: "calme", texte: "La douceur calme la colère.", auteur: "Thomas Gatabazi" },
      { cat: "calme", texte: "Le seul métronome qui calme vraiment mon coeur c'est la cadence de mes pas sur des routes sans fin.", auteur: "Alain Cadéo" },

      // --- PRENDRE DU RECUL ---
      { cat: "recul", texte: "Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu'ils portent sur les choses.", auteur: "Épictète (Manuel)" },
      { cat: "recul", texte: "Entre le stimulus et la réponse, il existe un espace. Dans cet espace réside notre pouvoir de choisir.", auteur: "Viktor Frankl" },
      { cat: "recul", texte: "La nature ne se presse jamais, et pourtant tout est accompli.", auteur: "Lao Tseu" },
      { cat: "recul", texte: "Rien n'est réel, tout est permis.", auteur: "Ezio, Assassin's Creed" },
      { cat: "recul", texte: "Tout le monde pense être le héros de sa propre histoire.", auteur: "Beau Jack, Borderlands" },
      { cat: "recul", texte: "Chaque personne qu'on s'autorise à aimer, est quelqu'un qu'on prend le risque de perdre.", auteur: "Série Grey's Anatomy" },
      { cat: "recul", texte: "Le bonheur peut être trouvé même dans les moments les plus sombres si seulement on se souvient d'allumer la lumière.", auteur: "Albus Dumbledore (Harry Potter et le prisonnier d'Azkaban)" },
      { cat: "recul", texte: "Notre plus grande gloire n'est point de tomber, mais de savoir nous relever chaque fois que nous tombons.", auteur: "Confucius" },
      { cat: "recul", texte: "Si le problème a une solution il ne sert à rien de s'inquiéter, mais s'il n'y a pas de solution, s'inquiéter ne changera rien.", auteur: "Bouddha" },
      { cat: "recul", texte: "Si tu avances, tu meurs. Si tu recules, tu meurs. Alors pourquoi reculer ?", auteur: "Proverbe africain" },
      { cat: "recul", texte: "Pour aller de l'avant, il faut prendre du recul. Car prendre du recul, c'est prendre de l'élan.", auteur: "MC Solaar — Le Bien, le mal" },
      { cat: "recul", texte: "Si le mal brille dans toute sa splendeur, c'est devant le pire que le bien prend toute sa valeur.", auteur: "Oxmo Puccino - Un flingue et des roses" },
      { cat: "recul", texte: "Certaines personnes rendent ta vie meilleure en faisant partie de celle-ci, alors que d'autres la rendent meilleure en la quittant.", auteur: "Wiz Khalifa" },
      { cat: "recul", texte: "Parfois, une perte est la meilleure chose qui puisse arriver. Cela vous apprend ce que vous auriez dû faire la prochaine fois.", auteur: "Snoop Dogg" },
      { cat: "recul", texte: "Nos erreurs sont ce qui nous construit.", auteur: "L'Attaque des Titans" },
      { cat: "recul", texte: "Si vous n'avez pas de bons souvenirs, il n'est jamais trop tard pour commencer à les créer.", auteur: "Dr. Tenma - Monster" },
      { cat: "recul", texte: "Si vous ne pouvez pas faire quelque chose, ne le faites pas, concentrez-vous sur ce que vous pouvez faire.", auteur: "Shiroe - Log Horizon" },
      { cat: "recul", texte: "Les humains ne peuvent pas vivre sans souvenirs... Mais ils ne peuvent pas non plus vivre uniquement avec des souvenirs.", auteur: "Michiru - AIR" },
    ];



    const DEFAULT_APPUIS = ["😴 Sommeil réparateur", "🌳 Sortie nature", "💧 Bonne hydratation", "📵 Écrans coupés tôt", "🎨 Moment créatif", "💬 Échange bienveillant", "🚶 Marche", "🍵 Pause calme"];
    const DEFAULT_EMOTIONS = [
      "🌿 Sérénité", "🙏 Gratitude", "🌟 Fierté", "😮‍💨 Soulagement", "💡 Inspiration", "💛 Tendresse",
      "🌫️ Nostalgie", "😤 Agacement", "🪫 Découragement", "🤯 Trop-plein", "😰 Inquiétude", "😶‍🌫️ Brouillard"
    ];
	const DEFAULT_DOUCEURS = ["Boire une boisson chaude lentement", "Écouter ma chanson réconfortante préférée", "M'enrouler dans un plaid 10 minutes", "Écrire 3 choses simples qui vont bien", "Ouvrir la fenêtre et respirer l'air frais", "Prendre une douche chaude apaisante", "Couper les notifications pendant 1 heure"];
    const ICONES_TITRE = ["🌿", "🌤️", "🪷", "🌊", "☀️", "🦋", "🌙", "🍵", "✨", "🕊️", "🌱", "💛"];
    const JOURS_SEM = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

    function lireJSONLocal(cle, defaut) {
      try {
        const brut = localStorage.getItem(cle);
        return brut ? JSON.parse(brut) : defaut;
      } catch {
        return defaut;
      }
    }

    function parseDateLocale(iso) {
      const [y, m, d] = iso.split('-').map(Number);
      return new Date(y, m - 1, d);
    }

    let db = lireJSONLocal('meteo_int_db', {});
    let customEmotions = lireJSONLocal('meteo_int_emotions', DEFAULT_EMOTIONS);
    let customAppuis = lireJSONLocal('meteo_int_appuis', DEFAULT_APPUIS);
    let customDouceurs = lireJSONLocal('meteo_int_douceurs', DEFAULT_DOUCEURS);
    let capsulesSoleil = lireJSONLocal('meteo_int_capsules', [
      "Rappelle-toi que les nuages finissent toujours par passer. Tu as déjà surmonté des journées difficiles."
    ]);
    let themeActuel = parseInt(localStorage.getItem('meteo_int_theme')) || 0;
    let darkMode = localStorage.getItem('meteo_int_dark') === 'true';
    let accessMode = localStorage.getItem('meteo_int_access') === 'true';
    let prenom = localStorage.getItem('meteo_int_prenom') || "";
    let iconeTitre = localStorage.getItem('meteo_int_icone') || "🌿";

    let dateSelectionnee = formatDateISO(new Date());
    let dateBilan = new Date();

    function formatDateISO(d) {
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
    }

    function getJourData(iso) {
      if (!db[iso]) db[iso] = { meteo: "", emotions: [], energie: 3, stress: 2, appuis: [], bien: [], pese: [], libre: [] };
      if (!Array.isArray(db[iso].emotions)) db[iso].emotions = [];
      return db[iso];
    }


    function sauverDB() {
      localStorage.setItem('meteo_int_db', JSON.stringify(db));
      rafraichirTout();
    }

    function appliquerTheme(idx) {
      themeActuel = idx;
      localStorage.setItem('meteo_int_theme', idx);
      const t = THEMES[idx];
      document.documentElement.style.setProperty('--theme', t.p);
      document.documentElement.style.setProperty('--theme-clair', t.c);
      if (!darkMode && !accessMode) document.documentElement.style.setProperty('--theme-fond', t.f);
      else document.documentElement.style.removeProperty('--theme-fond');

      const meta = document.getElementById('meta-theme-color');
      if (meta) meta.setAttribute('content', accessMode ? '#ffffff' : t.p);

      document.getElementById('palette-themes').innerHTML = THEMES.map((th, i) =>
        `<span class="pastille-theme ${i === idx ? 'actif' : ''}" style="background:${th.p}" title="${th.nom}" onclick="appliquerTheme(${i})"></span>`
      ).join('');
    }
	
	function togglePaletteCouleurs() {
      const pal = document.getElementById('palette-themes');
      if (!pal) return;
      const estVisible = pal.style.display === 'flex';
      pal.style.display = estVisible ? 'none' : 'flex';
    }


    const ICO_LUNE = `<svg class="ico" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
    const ICO_SOLEIL = `<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    const ICO_OEIL = `<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;

    function toggleDarkMode() {
      darkMode = !darkMode;
      localStorage.setItem('meteo_int_dark', darkMode);
      document.body.classList.toggle('dark', darkMode);
      document.getElementById('btn-dark').innerHTML = darkMode ? `${ICO_SOLEIL} Clair` : `${ICO_LUNE} Sombre`;
      if (darkMode && accessMode) toggleAccessMode();
      appliquerTheme(themeActuel);
    }

    function toggleAccessMode() {
      accessMode = !accessMode;
      localStorage.setItem('meteo_int_access', accessMode);
      document.body.classList.toggle('access', accessMode);
      document.getElementById('btn-access').innerHTML = accessMode ? `${ICO_OEIL} Standard` : `${ICO_OEIL} Lisibilité +`;
      if (accessMode && darkMode) toggleDarkMode();
      appliquerTheme(themeActuel);
    }


        function changerOnglet(onglet) {
      ['journal', 'calme', 'sommeil', 'bilan'].forEach(id => {
        document.getElementById('pane-' + id).style.display = id === onglet ? 'block' : 'none';
        document.getElementById('tab-' + id).classList.toggle('actif', id === onglet);
      });

      const cal = document.getElementById('carte-calendrier-principal');
      if (cal) cal.style.display = onglet === 'calme' ? 'none' : 'block';

      const cit = document.getElementById('carte-citations');
      if (cit) cit.style.display = onglet === 'journal' ? 'block' : 'none';

      if (onglet === 'sommeil') dessinerSommeil();
      if (onglet === 'bilan') dessinerHistorique();
    }


    function changerDate(nouvelleDate) {
      if (!nouvelleDate) return;
      dateSelectionnee = nouvelleDate;
      rafraichirTout();
    }

    function choisirMeteo(id) {
      getJourData(dateSelectionnee).meteo = id;
      sauverDB();
      if (document.getElementById('select-cat-citation')?.value === 'mood') {
        tirerCitation(true);
      }
    }


    function majCurseur(type, val) {
      getJourData(dateSelectionnee)[type] = parseInt(val, 10);
      document.getElementById('val-' + type).innerText = val + " / 5";
      localStorage.setItem('meteo_int_db', JSON.stringify(db));
    }

    function toggleAppui(val) {
      const liste = getJourData(dateSelectionnee).appuis;
      const idx = liste.indexOf(val);
      idx > -1 ? liste.splice(idx, 1) : liste.push(val);
      sauverDB();
    }

    function ajouterAppuiPerso() {
      const inp = document.getElementById('input-appui');
      const val = inp.value.trim();
      if (!val) return;
      const label = "🌱 " + val;
      if (!customAppuis.includes(label)) {
        customAppuis.push(label);
        localStorage.setItem('meteo_int_appuis', JSON.stringify(customAppuis));
      }
      toggleAppui(label);
      inp.value = "";
    }

    function toggleEmotion(val) {
      const liste = getJourData(dateSelectionnee).emotions;
      const idx = liste.indexOf(val);
      idx > -1 ? liste.splice(idx, 1) : liste.push(val);
      sauverDB();
    }

    function ajouterEmotionPerso() {
      const inp = document.getElementById('input-emotion');
      const val = inp.value.trim();
      if (!val) return;
      const label = "🎭 " + val;
      if (!customEmotions.includes(label)) {
        customEmotions.push(label);
        localStorage.setItem('meteo_int_emotions', JSON.stringify(customEmotions));
      }
      toggleEmotion(label);
      inp.value = "";
    }

    // =========================================================
    // SUIVI DU SOMMEIL
    // =========================================================
    function choisirSommeil(id) {
      const d = getJourData(dateSelectionnee);
      d.sommeilQualite = id;
      if (!d.sommeilHeures) d.sommeilHeures = 7.5;
      sauverDB();
      dessinerSommeil();
    }

    function majSommeilHeures(val) {
      const d = getJourData(dateSelectionnee);
      d.sommeilHeures = parseFloat(val);
      document.getElementById('val-heures').innerText = val + " h";
      localStorage.setItem('meteo_int_db', JSON.stringify(db));
      dessinerBilanSommeil();
    }

    function toggleFacteurSommeil(val) {
      const d = getJourData(dateSelectionnee);
      if (!Array.isArray(d.sommeilFacteurs)) d.sommeilFacteurs = [];
      const idx = d.sommeilFacteurs.indexOf(val);
      idx > -1 ? d.sommeilFacteurs.splice(idx, 1) : d.sommeilFacteurs.push(val);
      sauverDB();
      dessinerSommeil();
    }

    function dessinerSommeil() {
      const d = getJourData(dateSelectionnee);
      document.getElementById('sommeil-grid').innerHTML = QUALITES_SOMMEIL.map(q =>
        `<button type="button" class="mood-btn ${d.sommeilQualite === q.id ? 'actif' : ''}" onclick="choisirSommeil('${q.id}')"><span>${q.emoji}</span>${q.label}</button>`
      ).join('');

      const h = d.sommeilHeures || 7.5;
      document.getElementById('range-heures').value = h;
      document.getElementById('val-heures').innerText = h + " h";

      const actifs = d.sommeilFacteurs || [];
      document.getElementById('liste-facteurs-sommeil').innerHTML = FACTEURS_SOMMEIL.map(f =>
        `<span class="tag ${actifs.includes(f) ? 'actif' : ''}" onclick="toggleFacteurSommeil('${f.replace(/'/g, "\\'")}')">${f}</span>`
      ).join('');

      dessinerBilanSommeil();
    }

    function dessinerBilanSommeil() {
      const nuits = Object.keys(db).sort().reverse()
        .map(k => db[k])
        .filter(d => d.sommeilQualite || d.sommeilHeures)
        .slice(0, 7);

      const el = document.getElementById('bilan-sommeil-7j');
      if (!nuits.length) {
        el.innerHTML = "Notez quelques nuits pour voir votre moyenne de sommeil.";
        return;
      }
      const moyH = (nuits.reduce((s, d) => s + (d.sommeilHeures || 7.5), 0) / nuits.length).toFixed(1);
      const nbRep = nuits.filter(d => d.sommeilQualite === 'reparateur').length;
      el.innerHTML = `⏱️ <b>Durée moyenne :</b> ${moyH} h / nuit • 😴 <b>Nuits réparatrices :</b> ${nbRep} sur ${nuits.length}`;
    }




    function getNotesListe(d, type) {
      if (Array.isArray(d[type])) return d[type];
      if (typeof d[type] === 'string' && d[type].trim() !== '') {
        d[type] = [d[type].trim()];
        return d[type];
      }
      d[type] = [];
      return d[type];
    }

    function ajouterNote(type) {
      const inp = document.getElementById('input-' + type);
      const val = inp.value.trim();
      if (!val) return;
      const d = getJourData(dateSelectionnee);
      getNotesListe(d, type).push(val);
      inp.value = "";
      sauverDB();
    }

    function modifierNote(type, idx) {
      const d = getJourData(dateSelectionnee);
      const liste = getNotesListe(d, type);
      const nouveau = prompt("Modifier cette note :", liste[idx]);
      if (nouveau === null) return;
      const propre = nouveau.trim();
      if (propre) liste[idx] = propre;
      else liste.splice(idx, 1);
      sauverDB();
    }

    function supprimerNote(type, idx) {
      const d = getJourData(dateSelectionnee);
      getNotesListe(d, type).splice(idx, 1);
      sauverDB();
    }


    // =========================================================
    // COHÉRENCE CARDIAQUE (5 SEC INSPIRER / 5 SEC EXPIRER)
    // =========================================================
    let respInterval = null;
    let respSecondes = 300;

    function toggleRespiration() {
      const btn = document.getElementById('btn-resp');
      const cercle = document.getElementById('resp-cercle');
      const timerEl = document.getElementById('resp-timer');

      if (respInterval) {
        clearInterval(respInterval);
        respInterval = null;
        respSecondes = 300;
        cercle.className = 'resp-cercle';
        cercle.innerText = 'Prête';
        timerEl.innerText = '05:00';
        btn.innerText = '▶️ Démarrer la séance (5 min)';
        return;
      }

      btn.innerText = '⏹️ Arrêter la séance';
      let phaseInspire = true;
      cercle.className = 'resp-cercle inspirer';
      cercle.innerText = 'Inspirez...';

      respInterval = setInterval(() => {
        respSecondes--;
        if (respSecondes <= 0) {
          toggleRespiration();
          cercle.innerText = 'Séance terminée ✨';
          return;
        }
        const min = String(Math.floor(respSecondes / 60)).padStart(2, '0');
        const sec = String(respSecondes % 60).padStart(2, '0');
        timerEl.innerText = `${min}:${sec}`;

        if (respSecondes % 5 === 0) {
          phaseInspire = !phaseInspire;
          cercle.className = phaseInspire ? 'resp-cercle inspirer' : 'resp-cercle expirer';
          cercle.innerText = phaseInspire ? 'Inspirez...' : 'Expirez...';
        }
      }, 1000);
    }

    // =========================================================
    // 3. AMBIANCE SONORE DE FORÊT (WEB AUDIO API - SANS FICHIER)
    // =========================================================
    let audioCtx = null;
    let sourceAudio = null;
    let ambianceActive = null;

    function stopperAmbianceForêt() {
      if (sourceAudio) {
        try { sourceAudio.stop(); sourceAudio.disconnect(); } catch {}
        sourceAudio = null;
      }
      ambianceActive = null;
      document.getElementById('btn-son-pluie')?.classList.remove('son-actif');
      document.getElementById('btn-son-vent')?.classList.remove('son-actif');
    }

    function toggleAmbianceForêt(type) {
      if (ambianceActive === type) {
        stopperAmbianceForêt();
        return;
      }
      stopperAmbianceForêt();

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return alert("Audio non supporté par ce navigateur.");
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      // Génération d'un bruit doux en boucle (4 secondes)
      const bufferSize = audioCtx.sampleRate * 4;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filtre = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      if (type === 'pluie') {
        filtre.type = 'bandpass';
        filtre.frequency.value = 950;
        filtre.Q.value = 0.6;
        gain.gain.value = 0.22;
      } else {
        filtre.type = 'lowpass';
        filtre.frequency.value = 340;
        gain.gain.value = 0.35;
      }

      noise.connect(filtre);
      filtre.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();

      sourceAudio = noise;
      ambianceActive = type;
      document.getElementById(type === 'pluie' ? 'btn-son-pluie' : 'btn-son-vent')?.classList.add('son-actif');
    }



    // =========================================================
    // BOÎTE À DOUCEUR
    // =========================================================
    function piocherDouceur() {
      if (!customDouceurs.length) return;
      const choix = customDouceurs[Math.floor(Math.random() * customDouceurs.length)];
      document.getElementById('boite-douceur-resultat').innerText = "💛 " + choix;
    }

    function ajouterDouceurPerso() {
      const inp = document.getElementById('input-douceur');
      const val = inp.value.trim();
      if (!val) return;
      if (!customDouceurs.includes(val)) {
        customDouceurs.push(val);
        localStorage.setItem('meteo_int_douceurs', JSON.stringify(customDouceurs));
      }
      inp.value = "";
      rafraichirTout();
    }
	
	    // =========================================================
    // ANCRAGE SENSORIEL 5-4-3-2-1
    // =========================================================
    const ETAPES_ANCRAGE = [
      { num: "5", sens: "👁️", texte: "Nomme 5 choses que tu vois autour de toi" },
      { num: "4", sens: "✋", texte: "Repère 4 textures que tu peux toucher" },
      { num: "3", sens: "👂", texte: "Écoute 3 sons distincts proches ou lointains" },
      { num: "2", sens: "👃", texte: "Identifie 2 odeurs dans l'air ou sur toi" },
      { num: "1", sens: "👅", texte: "Prends conscience d'1 goût ou avale une gorgée d'eau" }
    ];
    let ancrageEtat = [false, false, false, false, false];

    function dessinerAncrage() {
      const container = document.getElementById('ancrage-liste');
      if (!container) return;
      container.innerHTML = ETAPES_ANCRAGE.map((et, i) => `
        <div class="ancrage-item ${ancrageEtat[i] ? 'fait' : ''}" onclick="toggleAncrage(${i})">
          <span class="ancrage-badge">${ancrageEtat[i] ? '✓' : et.num}</span>
          <span>${et.sens} ${et.texte}</span>
        </div>
      `).join('');
    }

    function toggleAncrage(idx) {
      ancrageEtat[idx] = !ancrageEtat[idx];
      dessinerAncrage();
    }

    function reinitialiserAncrage() {
      ancrageEtat = [false, false, false, false, false];
      dessinerAncrage();
    }

    // =========================================================
    // 1. CAPSULE DES JOURS DE SOLEIL
    // =========================================================
    function dessinerCapsuleSoleil() {
      const zone = document.getElementById('zone-capsule-soleil');
      if (!zone) return;
      const m = getJourData(dateSelectionnee).meteo;

      if (m === 'rayonnante' || m === 'calme') {
        zone.style.display = 'block';
        zone.innerHTML = `
          <div style="font-size:0.83rem; font-weight:bold; color:var(--theme); margin-bottom:4px;">☀️ Capsule pour tes jours de pluie</div>
          <p style="font-size:0.79rem; color:var(--texte-sec); margin:0 0 8px 0; line-height:1.4;">
            Profite de cette belle énergie pour écrire un petit mot bienveillant à ton « toi du futur ». Il réapparaîtra automatiquement les jours plus gris.
          </p>
          <div class="add-tag-row" style="margin-bottom:0;">
            <input type="text" id="input-capsule" placeholder="Ex : Sois patient avec toi-même, ça va aller..." onkeydown="if(event.key==='Enter'){event.preventDefault(); ajouterCapsuleSoleil();}">
            <button type="button" onclick="ajouterCapsuleSoleil()">+</button>
          </div>
        `;
      } else if (m === 'vulnerable' || m === 'pression' || m === 'fatiguee') {
        if (!capsulesSoleil.length) { zone.style.display = 'none'; return; }
        const msg = capsulesSoleil[Math.floor(Math.random() * capsulesSoleil.length)];
        zone.style.display = 'block';
        zone.innerHTML = `
          <div style="font-size:0.82rem; font-weight:bold; color:var(--theme); margin-bottom:4px;">💌 Un mot écrit par toi un jour de soleil :</div>
          <div style="font-size:0.86rem; font-style:italic; line-height:1.4; margin-bottom:6px;">« ${msg.replace(/</g, '&lt;')} »</div>
          ${capsulesSoleil.length > 1 ? `<button type="button" class="btn-icon" style="font-size:0.75rem; padding:3px 8px;" onclick="dessinerCapsuleSoleil()">🔄 Lire un autre mot</button>` : ''}
        `;
      } else {
        zone.style.display = 'none';
      }
    }

    function ajouterCapsuleSoleil() {
      const inp = document.getElementById('input-capsule');
      const val = inp ? inp.value.trim() : '';
      if (!val) return;
      if (!capsulesSoleil.includes(val)) {
        capsulesSoleil.push(val);
        localStorage.setItem('meteo_int_capsules', JSON.stringify(capsulesSoleil));
      }
      inp.value = "";
      alert("☀️ Message glissé dans ta capsule pour tes prochains jours de pluie !");
    }

    // =========================================================
    // 2. RITUEL DE DÉLESTAGE (ÉCRITURE ÉPHÉMÈRE)
    // =========================================================
    function lancerDelestage() {
      const zone = document.getElementById('input-delestage');
      if (!zone || !zone.value.trim()) return;
      zone.classList.add('envole');
      setTimeout(() => {
        zone.value = "";
        zone.classList.remove('envole');
      }, 1150);
    }


    
    // =========================================================
    // CALENDRIER PRINCIPAL & HISTORIQUE DU JOURNAL
    // =========================================================
    let calendrierEtendu = false;

    function toggleCalendrierMode() {
      calendrierEtendu = !calendrierEtendu;
      const btn = document.getElementById('btn-toggle-cal');
      if (btn) btn.innerText = calendrierEtendu ? 'Semaine ▴' : 'Mois ▾';
      dessinerCalendrierPrincipal();
    }

    function changerMoisCal(delta) {
      if (calendrierEtendu) {
        dateBilan.setMonth(dateBilan.getMonth() + delta);
      } else {
        dateBilan.setDate(dateBilan.getDate() + (delta * 7));
      }
      dessinerCalendrierPrincipal();
    }

    function allerAujourdhuiCal() {
      dateBilan = new Date();
      dateSelectionnee = formatDateISO(new Date());
      rafraichirTout();
    }

    function selectionnerJourCal(iso) {
      dateSelectionnee = iso;
      dateBilan = parseDateLocale(iso);
      if (document.getElementById('pane-calme').style.display !== 'none') {
        changerOnglet('journal');
      }
      rafraichirTout();
    }

    function dessinerCalendrierPrincipal() {
      const nomsMois = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
      document.getElementById('cal-main-noms').innerHTML = JOURS_SEM.map(j => `<div class="cal-jour-nom">${j}</div>`).join('');
      const aujourdhuiISO = formatDateISO(new Date());

      const creerCaseHtml = (iso, numJour, estHorsMois = false) => {
        const data = db[iso];
        const mObj = data && data.meteo ? METEOS.find(m => m.id === data.meteo) : null;
        const hasInfo = data && (
          mObj ||
          (data.appuis && data.appuis.length) ||
          getNotesListe(data, 'bien').length ||
          getNotesListe(data, 'pese').length ||
          getNotesListe(data, 'libre').length
        );
        const sel = iso === dateSelectionnee ? 'selected' : '';
        const auj = iso === aujourdhuiISO ? 'aujourdhui' : '';
        const op = estHorsMois ? 'opacity:0.45;' : '';
        const moodIcon = mObj ? `<span style="font-size:0.78rem; line-height:1; margin-top:1px;">${mObj.emoji}</span>` : (hasInfo ? '<span style="font-size:0.55rem; line-height:1;">•</span>' : '');
        return `<div class="cal-case ${hasInfo ? 'has-data' : ''} ${sel} ${auj}" style="${op}" onclick="selectionnerJourCal('${iso}')">
          <span>${numJour}</span>
          ${moodIcon}
        </div>`;
      };

      if (!calendrierEtendu) {
        const ref = new Date(dateBilan.getFullYear(), dateBilan.getMonth(), dateBilan.getDate());
        const jourSem = ref.getDay();
        const diffLundi = jourSem === 0 ? -6 : 1 - jourSem;
        const lundi = new Date(ref);
        lundi.setDate(ref.getDate() + diffLundi);

        document.getElementById('mois-cal-titre').innerText = `${nomsMois[ref.getMonth()]} ${ref.getFullYear()}`;
        let html = "";
        for (let i = 0; i < 7; i++) {
          const cur = new Date(lundi);
          cur.setDate(lundi.getDate() + i);
          html += creerCaseHtml(formatDateISO(cur), cur.getDate(), cur.getMonth() !== ref.getMonth());
        }
        document.getElementById('cal-main-grille').innerHTML = html;
        return;
      }

      const annee = dateBilan.getFullYear(), mois = dateBilan.getMonth();
      document.getElementById('mois-cal-titre').innerText = `${nomsMois[mois]} ${annee}`;
      const premierJour = new Date(annee, mois, 1).getDay();
      const decalage = premierJour === 0 ? 6 : premierJour - 1;
      const nbJours = new Date(annee, mois + 1, 0).getDate();
      let html = "<div></div>".repeat(decalage);

      for (let j = 1; j <= nbJours; j++) {
        const iso = `${annee}-${String(mois + 1).padStart(2, '0')}-${String(j).padStart(2, '0')}`;
        html += creerCaseHtml(iso, j, false);
      }
      document.getElementById('cal-main-grille').innerHTML = html;
    }

    
	
	
	

    function dessinerHistorique() {
      const toutesDates = Object.keys(db).filter(k => {
        const d = db[k];
        return d.meteo || (d.appuis && d.appuis.length) || getNotesListe(d, 'bien').length || getNotesListe(d, 'pese').length || getNotesListe(d, 'libre').length;
      }).sort().reverse();

      // 1. Calcul des tendances sur les 30 derniers jours
      const zoneTendances = document.getElementById('zone-tendances');
      const limite30j = new Date();
      limite30j.setDate(limite30j.getDate() - 30);
      const limiteISO = formatDateISO(limite30j);

      const recents = toutesDates.filter(iso => iso >= limiteISO).map(iso => db[iso]);

      if (recents.length === 0) {
        zoneTendances.innerHTML = "Notes quelques journées pour voir apparaître tes repères.";
      } else {
        const moyEnergie = (recents.reduce((s, d) => s + (d.energie || 3), 0) / recents.length).toFixed(1);
        const moyStress = (recents.reduce((s, d) => s + (d.stress || 2), 0) / recents.length).toFixed(1);

        // Repérage des appuis les plus fréquents les jours positifs (rayonnante ou calme)
        const compteurAppuis = {};
        const joursPositifs = recents.filter(d => d.meteo === 'rayonnante' || d.meteo === 'calme');
        const sourceAppuis = joursPositifs.length > 0 ? joursPositifs : recents;

        sourceAppuis.forEach(d => {
          (d.appuis || []).forEach(a => {
            compteurAppuis[a] = (compteurAppuis[a] || 0) + 1;
          });
        });

        const topAppuis = Object.entries(compteurAppuis)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([nom, nb]) => `${nom} (${nb}×)`);

        zoneTendances.innerHTML = `
          <div class="stats-grid">
            <div class="stat-card"><span class="stat-num">${recents.length} j</span><span class="stat-lbl">Jours notés</span></div>
            <div class="stat-card"><span class="stat-num">🔋 ${moyEnergie}/5</span><span class="stat-lbl">Énergie moy.</span></div>
            <div class="stat-card"><span class="stat-num">🧠 ${moyStress}/5</span><span class="stat-lbl">Stress moy.</span></div>
          </div>
          ${topAppuis.length ? `<div style="line-height:1.45;"><b>🌱 Vos meilleurs appuis :</b><br>${topAppuis.join(' • ')}</div>` : ''}
        `;
      }
	  
	    // Graphique visuel 7 derniers jours notés
      const graphEl = document.getElementById('graphique-7j');
      const septJours = toutesDates.slice(0, 7).reverse();
      if (septJours.length < 2) {
        graphEl.innerHTML = "Notez au moins 2 journées pour afficher le graphique.";
      } else {
        graphEl.innerHTML = `
          <div class="chart-7j">
            ${septJours.map(iso => {
              const d = db[iso];
              const hEn = Math.round(((d.energie || 3) / 5) * 80);
              const hSt = Math.round(((d.stress || 2) / 5) * 80);
              const jourCourt = parseDateLocale(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
              return `
                <div class="chart-col" title="${jourCourt} : Énergie ${d.energie}/5, Stress ${d.stress}/5">
                  <div class="chart-bars">
                    <div class="bar-energie" style="height:${hEn}px"></div>
                    <div class="bar-stress" style="height:${hSt}px"></div>
                  </div>
                  <span class="chart-day">${jourCourt}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div class="chart-legend">
            <span><i class="leg-dot" style="background:var(--theme)"></i>Énergie (/5)</span>
            <span><i class="leg-dot" style="background:#e08e6d"></i>Stress (/5)</span>
          </div>
        `;
      }


      // 2. Affichage des 20 dernières entrées du journal
      const datesTriees = toutesDates.slice(0, 20);
      const histEl = document.getElementById('liste-historique-journal');
      if (!datesTriees.length) {
        histEl.innerHTML = "Aucune entrée enregistrée.";
        return;
      }

      histEl.innerHTML = datesTriees.map(iso => {
        const d = db[iso];
        const mObj = METEOS.find(m => m.id === d.meteo);
        const dateFr = parseDateLocale(iso).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
        const bienTxt = getNotesListe(d, 'bien').join(' • ');
        const peseTxt = getNotesListe(d, 'pese').join(' • ');
        const libreTxt = getNotesListe(d, 'libre').join(' • ');

        return `<div class="hist-item" onclick="selectionnerJourCal('${iso}'); changerOnglet('journal');" style="cursor:pointer;">
          <div style="display:flex; justify-content:space-between; font-weight:bold;">
            <span>${dateFr} ${mObj ? '• ' + mObj.emoji + ' ' + mObj.label : ''}</span>
            <span style="font-size:0.78rem; color:var(--texte-sec);">🔋${d.energie}/5 • 🧠${d.stress}/5</span>
          </div>
          ${(d.emotions && d.emotions.length) ? `<div style="margin-top:3px; font-size:0.8rem; color:var(--theme);">${d.emotions.join(' • ')}</div>` : ''}
		  ${bienTxt ? `<div style="margin-top:3px;">✨ ${bienTxt}</div>` : ''}
          ${peseTxt ? `<div style="margin-top:2px; color:var(--texte-sec);">🌧️ ${peseTxt}</div>` : ''}
          ${libreTxt ? `<div style="margin-top:2px; font-style:italic;">📝 ${libreTxt}</div>` : ''}
        </div>`;
      }).join('');
    }

    // =========================================================
    // 4. BOCAL À BONS MOMENTS (SOUVENIR ALÉATOIRE)
    // =========================================================
    let dernierSouvenirIdx = -1;

    function piocherBonSouvenir() {
      const zone = document.getElementById('bocal-souvenir-resultat');
      if (!zone) return;

      const souvenirs = [];
      Object.keys(db).forEach(iso => {
        const liste = getNotesListe(db[iso], 'bien');
        liste.forEach(texte => {
          // On ignore les citations copiées pour privilégier tes vrais vécus
          if (!texte.startsWith('« ')) {
            souvenirs.push({ iso, texte });
          }
        });
      });

      if (!souvenirs.length) {
        zone.innerHTML = "Note quelques petits moments positifs dans « Ce qui m'a fait du bien » pour remplir ton bocal ✨";
        return;
      }

      let idx = Math.floor(Math.random() * souvenirs.length);
      if (souvenirs.length > 1 && idx === dernierSouvenirIdx) {
        idx = (idx + 1) % souvenirs.length;
      }
      dernierSouvenirIdx = idx;

      const choisi = souvenirs[idx];
      const dateFr = parseDateLocale(choisi.iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      zone.innerHTML = `
        <div style="font-size:0.75rem; color:var(--texte-sec); margin-bottom:3px;">📅 Le ${dateFr}</div>
        <div style="font-weight:bold; color:var(--texte);">« ${choisi.texte.replace(/</g, '&lt;')} »</div>
      `;
    }


       let citationActuelle = null;

    const MOOD_TO_CAT = {
      rayonnante: "motivation",
      calme: "calme",
      mitigee: "recul",
      fatiguee: "reconfort",
      pression: "calme",
      vulnerable: "reconfort"
    };

    function tirerCitation(forcerAleatoire = false) {
      const choixSelect = document.getElementById('select-cat-citation')?.value || 'jour';
      const d = getJourData(dateSelectionnee);

      let catCible = null;
      if (choixSelect === 'mood') {
        catCible = d.meteo ? MOOD_TO_CAT[d.meteo] : null;
      } else if (choixSelect !== 'jour') {
        catCible = choixSelect; // 'femmes', 'reconfort', 'motivation', 'calme', 'recul'
      }

      const pool = catCible
        ? BIBLIOTHEQUE_CITATIONS.filter(c => c.cat === catCible)
        : BIBLIOTHEQUE_CITATIONS;

      if (!pool.length) return;

      let choisie;
      if (choixSelect === 'jour' && !forcerAleatoire) {
        const todayStr = formatDateISO(new Date());
        let hash = 0;
        for (let i = 0; i < todayStr.length; i++) hash = (hash * 31 + todayStr.charCodeAt(i)) % pool.length;
        choisie = pool[hash];
      } else {
        const candidats = pool.length > 1 ? pool.filter(c => c !== citationActuelle) : pool;
        choisie = candidats[Math.floor(Math.random() * candidats.length)];
      }

      citationActuelle = choisie;
      const txtEl = document.getElementById('citation-texte');
      if (txtEl) {
        txtEl.classList.remove('etendue');
        txtEl.innerText = `« ${choisie.texte} »`;
      }
      const autEl = document.getElementById('citation-auteur');
      if (autEl) autEl.innerText = `— ${choisie.auteur}`;
    }




    function garderCitationDansJournal() {
      if (!citationActuelle) return;
      const d = getJourData(dateSelectionnee);
      const phrase = `« ${citationActuelle.texte} » (${citationActuelle.auteur})`;
      const liste = getNotesListe(d, 'bien');
      if (!liste.includes(phrase)) {
        liste.push(phrase);
        sauverDB();
        alert("💛 Citation ajoutée dans « Ce qui m'a fait du bien aujourd'hui » !");
      } else {
        alert("Cette citation est déjà enregistrée dans vos notes du jour.");
      }
    }

   
   

    // =========================================================
    // RAFRAÎCHISSEMENT GLOBAL & LECTURE VOCALE
    // =========================================================
	
    function rafraichirTout() {
      document.getElementById('date-select').value = dateSelectionnee;
      dessinerCalendrierPrincipal();
      const d = getJourData(dateSelectionnee);

      document.getElementById('mood-grid').innerHTML = METEOS.map(m =>
        `<button type="button" class="mood-btn ${d.meteo === m.id ? 'actif' : ''}" onclick="choisirMeteo('${m.id}')"><span>${m.emoji}</span>${m.label}</button>`
      ).join('');

      document.getElementById('range-energie').value = d.energie || 3;
      document.getElementById('val-energie').innerText = (d.energie || 3) + " / 5";
      document.getElementById('range-stress').value = d.stress || 2;
      document.getElementById('val-stress').innerText = (d.stress || 2) + " / 5";

      const escAttr = s => s.replace(/"/g, '&quot;');
      const escHtml = s => s.replace(/</g, '&lt;');

      document.getElementById('liste-emotions').innerHTML = customEmotions.map(em =>
        `<span class="tag ${(d.emotions || []).includes(em) ? 'actif' : ''}" data-val="${escAttr(em)}" onclick="toggleEmotion(this.dataset.val)">${escHtml(em)}</span>`
      ).join('');

      document.getElementById('liste-appuis').innerHTML = customAppuis.map(a =>
        `<span class="tag ${(d.appuis || []).includes(a) ? 'actif' : ''}" data-val="${escAttr(a)}" onclick="toggleAppui(this.dataset.val)">${escHtml(a)}</span>`
      ).join('');

      ['bien', 'pese', 'libre'].forEach(type => {
        const liste = getNotesListe(d, type);
        document.getElementById('liste-' + type).innerHTML = liste.map((txt, idx) => `
          <div class="note-item">
            <span>${escHtml(txt)}</span>
            <div class="note-actions">
              <button type="button" class="mini-icon-btn" onclick="modifierNote('${type}', ${idx})" title="Modifier">✏️</button>
              <button type="button" class="mini-icon-btn" onclick="supprimerNote('${type}', ${idx})" title="Supprimer">✕</button>
            </div>
          </div>
        `).join('');
      });

      document.getElementById('liste-douceurs').innerHTML = customDouceurs.map(x =>
        `<span class="tag" onclick="document.getElementById('boite-douceur-resultat').innerText=this.innerText">💛 ${escHtml(x)}</span>`
      ).join('');

      dessinerAncrage();
	  dessinerCapsuleSoleil();
    }


    function stopperLectureVocale() {
      window.speechSynthesis.cancel();
      document.getElementById('btn-vocal').innerHTML = `<svg class="ico" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg> Écouter`;
      document.getElementById('btn-vocal-stop').style.display = "none";
    }

    function gererLectureVocale() {
      if (!('speechSynthesis' in window)) return alert("Lecture vocale non supportée.");
      const synth = window.speechSynthesis;
      const btn = document.getElementById('btn-vocal');
      const btnStop = document.getElementById('btn-vocal-stop');
      if (synth.paused) { synth.resume(); btn.innerHTML = "⏸️ Pause"; return; }
      if (synth.speaking) { synth.pause(); btn.innerHTML = "▶️ Reprendre"; return; }

      const d = getJourData(dateSelectionnee);
      const mObj = METEOS.find(m => m.id === d.meteo);
      const dateFr = parseDateLocale(dateSelectionnee).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      let texte = `Bilan du ${dateFr}. `;
      if (mObj) texte += `Météo intérieure : ${mObj.label}. `;
      texte += `Énergie ${d.energie} sur 5, charge mentale ${d.stress} sur 5. `;
      if (d.appuis && d.appuis.length) texte += `Petits appuis : ${d.appuis.map(a => a.replace(/[^\w\sÀ-ÿ'-]/g, '').trim()).join(', ')}. `;

      const bienTxt = getNotesListe(d, 'bien').join('. ');
      const peseTxt = getNotesListe(d, 'pese').join('. ');
      const libreTxt = getNotesListe(d, 'libre').join('. ');

      if (bienTxt) texte += `Ce qui a fait du bien : ${bienTxt}. `;
      if (peseTxt) texte += `Ce qui a pesé : ${peseTxt}. `;
      if (libreTxt) texte += `Note libre : ${libreTxt}. `;

      const enonce = new SpeechSynthesisUtterance(texte);
      enonce.lang = 'fr-FR';
      enonce.rate = 0.95;
      enonce.onend = stopperLectureVocale;
      enonce.onerror = stopperLectureVocale;
      btn.innerText = "⏸️ Pause";
      btnStop.style.display = "inline-block";
      synth.speak(enonce);
    }


    // =========================================================
    // MENU, PERSONNALISATION, SAUVEGARDE & POP-UPS CONFIRMATION
    // =========================================================
    function toggleMenuProfil() {
      const m = document.getElementById('menu-profil-dropdown');
      m.style.display = m.style.display === 'block' ? 'none' : 'block';
    }

    function ouvrirPage(pageId) {
      document.getElementById('menu-profil-dropdown').style.display = 'none';
      ['vue-principale', 'page-rappel', 'page-securite', 'page-export', 'page-apropos', 'page-aide'].forEach(id => {
        document.getElementById(id).style.display = id === pageId ? 'block' : 'none';
      });
	  if (pageId === 'page-securite') rafraichirStatutPin();
    }

    function retourAccueil() { ouvrirPage('vue-principale'); }

        function afficherTitre() {
      const crayon = `<svg class="ico" viewBox="0 0 24 24"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`;
      document.getElementById('titre-app').innerHTML = prenom
        ? `${iconeTitre} L'espace de ${prenom.replace(/</g, '&lt;')} ${crayon}`
        : `${iconeTitre} Ma météo ${crayon}`;
    }

    // =========================================================
    // RAPPEL DOUX DANS L'AGENDA (.ICS)
    // =========================================================
    function telechargerRappelAgenda() {
      const heureVal = document.getElementById('input-heure-rappel')?.value || "20:30";
      const [hh, mm] = heureVal.split(':');
      const now = new Date();
      const dateStr = now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
      const dtStart = `${dateStr}T${hh}${mm}00`;

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Ma Meteo//Rappel Doux//FR",
        "BEGIN:VEVENT",
        `UID:ma-meteo-rappel-${Date.now()}@local`,
        `DTSTAMP:${dateStr}T080000Z`,
        `DTSTART:${dtStart}`,
        "DURATION:PT5M",
        "RRULE:FREQ=DAILY",
        "SUMMARY:🌿 Ma météo — Prendre 1 minute pour moi",
        "DESCRIPTION:Un petit moment doux pour observer mon climat intérieur.",
        "BEGIN:VALARM",
        "TRIGGER:PT0M",
        "ACTION:DISPLAY",
        "DESCRIPTION:🌿 Ma météo — Prendre 1 minute pour moi",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      a.download = "rappel_ma_meteo.ics";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    function ouvrirModalTitre() {
      document.getElementById('input-prenom-modal').value = prenom;
      dessinerGrilleIcones();
      document.getElementById('modal-titre').classList.add('ouvert');
    }

    function dessinerGrilleIcones() {
      document.getElementById('grille-icones').innerHTML = ICONES_TITRE.map(ic =>
        `<button type="button" onclick="iconeTitre='${ic}'; dessinerGrilleIcones();" style="font-size:1.3rem; padding:6px; border-radius:8px; cursor:pointer; background:${ic === iconeTitre ? 'var(--theme-clair)' : 'transparent'}; border:2px solid ${ic === iconeTitre ? 'var(--theme)' : 'var(--bordure)'};">${ic}</button>`
      ).join('');
    }

    function fermerModalTitre() { document.getElementById('modal-titre').classList.remove('ouvert'); }

    function sauverTitrePerso() {
      prenom = document.getElementById('input-prenom-modal').value.trim();
      localStorage.setItem('meteo_int_prenom', prenom);
      localStorage.setItem('meteo_int_icone', iconeTitre);
      afficherTitre();
      fermerModalTitre();
    }

    function genererSauvegardeJSON() {
      return JSON.stringify({
        version: 1,
        dateExport: new Date().toISOString(),
        journal: db,
        customEmotions,
        customAppuis,
        customDouceurs,
		capsulesSoleil,
        prenom,
        iconeTitre
      }, null, 2);
    }


    let actionExportEnAttente = null;

    function confirmerActionExport(type) {
      const titreEl = document.getElementById('titre-confirm-export');
      const texteEl = document.getElementById('texte-confirm-export');

      if (type === 'partage') {
        titreEl.innerText = "📤 Envoyer vers Files / Drive";
        texteEl.innerText = "Cette action ouvre le menu de partage de votre téléphone pour enregistrer votre journal complet :\n\n• Vers Files by Google : sauvegarde en interne sur la mémoire du téléphone (hors cloud, à l'abri d'un nettoyage des cookies Chrome).\n• Vers Google Drive : sauvegarde externe sur votre espace cloud personnel.\n\nVoulez-vous continuer ?";
        actionExportEnAttente = partagerFichierMobile;
      } else if (type === 'json') {
        titreEl.innerText = "⬇️ Télécharger la sauvegarde (.json)";
        texteEl.innerText = "Un fichier complet (.json) va être enregistré dans le dossier « Téléchargements » de votre appareil pour pouvoir tout restaurer en un clic.\n\nContinuer le téléchargement ?";
        actionExportEnAttente = exporterJSON;
      } else if (type === 'csv') {
        titreEl.innerText = "📊 Exporter en tableau (.csv)";
        texteEl.innerText = "Vos entrées vont être converties en tableau (.csv) lisible sur Excel, Google Sheets ou Numbers.\n\nContinuer l'export ?";
        actionExportEnAttente = exporterCSV;
      } else if (type === 'import') {
        titreEl.innerText = "⬆️ Restaurer une sauvegarde";
        texteEl.innerText = "⚠️ Attention : cette action va remplacer les entrées actuellement enregistrées dans l'application par celles du fichier choisi.\n\nChoisir le fichier ?";
        actionExportEnAttente = () => document.getElementById('import-file').click();
      } else if (type === 'reset') {
        titreEl.innerText = "🗑️ Tout effacer (Remise à zéro)";
        texteEl.innerText = "⚠️ Attention : tout votre journal et vos notes personnelles vont être définitivement supprimés de cet appareil.\n\nConfirmer la suppression ?";
        actionExportEnAttente = () => {
          db = {};
          localStorage.removeItem('meteo_int_db');
          rafraichirTout();
          alert("Espace remis à zéro.");
        };
      }
      document.getElementById('modal-confirm-export').classList.add('ouvert');
    }

    function fermerModalConfirm() {
      document.getElementById('modal-confirm-export').classList.remove('ouvert');
      actionExportEnAttente = null;
    }

    document.getElementById('btn-valider-confirm').addEventListener('click', () => {
      const fn = actionExportEnAttente;
      fermerModalConfirm();
      if (typeof fn === 'function') fn();
    });

    function exporterJSON() {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([genererSauvegardeJSON()], { type: "application/json" }));
      a.download = `meteo_interieure_${formatDateISO(new Date())}.json`;
      a.click();
	  marquerExportEffectue();
    }

    function exporterCSV() {
      const dates = Object.keys(db).sort();
      if (!dates.length) return alert("Aucune entrée à exporter.");
      const entetes = ["Date", "Météo", "Énergie (/5)", "Stress (/5)", "Émotions", "Petits appuis", "Ce qui a fait du bien", "Ce qui a pesé", "Note libre"];
      const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lignes = dates.map(iso => {
        const j = db[iso];
        const mObj = METEOS.find(m => m.id === j.meteo);
        return [
          iso,
          mObj ? mObj.label : '',
          j.energie || '',
          j.stress || '',
          (j.emotions || []).join(', '),
          (j.appuis || []).join(', '),
          getNotesListe(j, 'bien').join(' | '),
          getNotesListe(j, 'pese').join(' | '),
          getNotesListe(j, 'libre').join(' | ')
        ].map(esc).join(';');
      });
      const csv = '\uFEFF' + [entetes.join(';'), ...lignes].join('\r\n');
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      a.download = `ma_meteo_${formatDateISO(new Date())}.csv`;
      a.click();
    }


    async function partagerFichierMobile() {
      const fichier = new File([genererSauvegardeJSON()], "meteo_interieure_sauvegarde.json", { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
        try {
          await navigator.share({ files: [fichier], title: "Sauvegarde Météo Intérieure" });
          marquerExportEffectue();
		  return;
        } catch (err) {
          if (err.name === 'AbortError') return;
        }
      }
      exporterJSON();
    }

    function marquerExportEffectue() {
      localStorage.setItem('meteo_int_dernier_export', String(Date.now()));
      const bandeau = document.getElementById('bandeau-rappel-sauvegarde');
      if (bandeau) bandeau.style.display = 'none';
    }

    function reporterRappelSauvegarde() {
      const dans15Jours = Date.now() - (15 * 24 * 60 * 60 * 1000);
      localStorage.setItem('meteo_int_dernier_export', String(dans15Jours));
      const bandeau = document.getElementById('bandeau-rappel-sauvegarde');
      if (bandeau) bandeau.style.display = 'none';
    }

    function verifierRappelSauvegarde() {
      const bandeau = document.getElementById('bandeau-rappel-sauvegarde');
      if (!bandeau) return;
      const nbJours = Object.keys(db).length;
      if (nbJours < 15) return;

      const dernier = parseInt(localStorage.getItem('meteo_int_dernier_export') || '0', 10);
      const trenteJoursMs = 30 * 24 * 60 * 60 * 1000;
      if (Date.now() - dernier > trenteJoursMs) {
        const spanNb = document.getElementById('nb-jours-rappel');
        if (spanNb) spanNb.innerText = nbJours;
        bandeau.style.display = 'block';
      }
    }



    function importerDonnees(e) {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
                   if (data && data.journal) {
            db = data.journal;
            if (Array.isArray(data.customEmotions)) { customEmotions = data.customEmotions; localStorage.setItem('meteo_int_emotions', JSON.stringify(customEmotions)); }
            if (Array.isArray(data.customAppuis)) { customAppuis = data.customAppuis; localStorage.setItem('meteo_int_appuis', JSON.stringify(customAppuis)); }
            if (Array.isArray(data.customDouceurs)) { customDouceurs = data.customDouceurs; localStorage.setItem('meteo_int_douceurs', JSON.stringify(customDouceurs)); }
            if (Array.isArray(data.capsulesSoleil)) { capsulesSoleil = data.capsulesSoleil; localStorage.setItem('meteo_int_capsules', JSON.stringify(capsulesSoleil)); }
            if (data.prenom !== undefined) { prenom = data.prenom; localStorage.setItem('meteo_int_prenom', prenom); }
            if (data.iconeTitre) { iconeTitre = data.iconeTitre; localStorage.setItem('meteo_int_icone', iconeTitre); }
            afficherTitre();
            sauverDB();
            alert("Sauvegarde restaurée avec succès !");
          } else {
            alert("Format de sauvegarde non reconnu.");
          }
        } catch {
          alert("Fichier invalide.");
        }
      };
      r.readAsText(f);
      e.target.value = '';
    }

    // =========================================================
    // GESTION DU CODE PIN OPTIONNEL & SECOURS E-MAIL
    // =========================================================
    function rafraichirStatutPin() {
      const pinActuel = localStorage.getItem('meteo_int_pin');
      const statutEl = document.getElementById('statut-pin');
      const btnSuppr = document.getElementById('btn-supprimer-pin');
      const btnMail = document.getElementById('btn-mail-pin');

      document.getElementById('input-email-pin').value = localStorage.getItem('meteo_int_pin_email') || "";
      document.getElementById('input-secours-pin').value = localStorage.getItem('meteo_int_pin_secours') || "";

      if (pinActuel) {
        statutEl.innerText = "🔒 Activé (code à 4 chiffres actif)";
        btnSuppr.style.display = "block";
        btnMail.style.display = "block";
      } else {
        statutEl.innerText = "🔓 Désactivé (accès libre)";
        btnSuppr.style.display = "none";
        btnMail.style.display = "none";
      }
    }

    function enregistrerPin() {
      const val = document.getElementById('input-nouveau-pin').value.trim();
      const email = document.getElementById('input-email-pin').value.trim();
      const secours = document.getElementById('input-secours-pin').value.trim();

      if (!/^\d{4}$/.test(val)) {
        alert("Veuillez saisir exactement 4 chiffres (ex : 1234).");
        return;
      }
      localStorage.setItem('meteo_int_pin', val);
      localStorage.setItem('meteo_int_pin_email', email);
      localStorage.setItem('meteo_int_pin_secours', secours);
      document.getElementById('input-nouveau-pin').value = "";
      rafraichirStatutPin();

      if (email && confirm("🔒 Code PIN enregistré ! Voulez-vous ouvrir votre messagerie maintenant pour vous l'envoyer en mémo par e-mail ?")) {
        envoyerMemoPinMail();
      } else {
        alert("🔒 Code PIN enregistré !");
      }
    }

    function envoyerMemoPinMail() {
      const pin = localStorage.getItem('meteo_int_pin');
      const email = localStorage.getItem('meteo_int_pin_email') || document.getElementById('input-email-pin').value.trim();
      if (!pin) return;
      const sujet = encodeURIComponent("Mémo confidentiel - Code PIN Météo Intérieure");
      const corps = encodeURIComponent(`Bonjour,\n\nVoici votre code PIN de secours pour l'application Météo Intérieure : ${pin}\n\n(Conservez ce message dans un dossier privé.)`);
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${sujet}&body=${corps}`;
    }

    function recupererPinOublie() {
      const pin = localStorage.getItem('meteo_int_pin');
      const email = localStorage.getItem('meteo_int_pin_email');
      const secours = localStorage.getItem('meteo_int_pin_secours');

      if (secours) {
        const rep = prompt("Saisissez votre mot-clé de secours pour afficher votre code PIN :");
        if (rep !== null && rep.trim().toLowerCase() === secours.toLowerCase()) {
          alert(`🔓 Votre code PIN est : ${pin}`);
          return;
        } else if (rep !== null) {
          alert("Mot-clé incorrect.");
        }
      }

      if (email) {
        alert(`💡 Pensez à vérifier votre boîte mail (${email}) : recherchez l'objet « Mémo confidentiel - Code PIN Météo Intérieure » si vous vous l'êtes envoyé.`);
      } else {
        alert("Aucun mot-clé ni e-mail de secours n'avait été configuré.");
      }
    }

    function desactiverPin() {
      if (confirm("Voulez-vous vraiment désactiver le verrouillage par code PIN ?")) {
        localStorage.removeItem('meteo_int_pin');
        localStorage.removeItem('meteo_int_pin_email');
        localStorage.removeItem('meteo_int_pin_secours');
        rafraichirStatutPin();
        alert("🔓 Code PIN désactivé.");
      }
    }

    function verifierPinSaisi(val) {
      const pinSauve = localStorage.getItem('meteo_int_pin');
      const errEl = document.getElementById('erreur-pin');
      if (val.length < 4) {
        errEl.innerText = "";
        return;
      }
      if (val === pinSauve) {
        document.getElementById('ecran-verrouillage').style.display = 'none';
        document.getElementById('input-verif-pin').value = "";
        errEl.innerText = "";
      } else {
        errEl.innerText = "Code incorrect, réessayez.";
        document.getElementById('input-verif-pin').value = "";
      }
    }

    if (localStorage.getItem('meteo_int_pin')) {
      document.getElementById('ecran-verrouillage').style.display = 'flex';
      setTimeout(() => document.getElementById('input-verif-pin')?.focus(), 150);
    }



    async function activerProtectionMemoire() {
      const el = document.getElementById('statut-persistance');
      if (!navigator.storage || !navigator.storage.persist) {
        if (el) el.innerText = "Standard (navigateur)";
        return;
      }
      const deja = await navigator.storage.persisted();
      const ok = deja || await navigator.storage.persist();
      if (el) el.innerText = ok ? "🔒 Verrouillée (protégée contre le nettoyage auto)" : "🔓 Standard (pensez à exporter régulièrement)";
    }

        if (darkMode) {
      document.body.classList.add('dark');
      document.getElementById('btn-dark').innerText = "☀️ Clair";
    } else if (accessMode) {
      document.body.classList.add('access');
      document.getElementById('btn-access').innerText = "👁️ Standard";
    }

    document.addEventListener('click', (e) => {
      const menu = document.getElementById('menu-profil-dropdown');
      if (menu && menu.style.display === 'block' && !e.target.closest('.top-bar')) {
        menu.style.display = 'none';
      }
    });

    afficherTitre();
    appliquerTheme(themeActuel);
    rafraichirTout();
    tirerCitation();
	verifierRappelSauvegarde();

	    // Fermeture douce de l'écran de démarrage
    setTimeout(() => {
      const splash = document.getElementById('splash-screen');
      if (splash) {
        splash.classList.add('cache');
        setTimeout(() => splash.remove(), 650); // Nettoie le DOM après le fondu
      }
    }, 1600);

    // Affichage de l'écran de présentation à la toute première ouverture
    function fermerBienvenue() {
      localStorage.setItem('meteo_int_bienvenue_vu', 'true');
      document.getElementById('ecran-bienvenue')?.classList.remove('ouvert');
    }

    if (!localStorage.getItem('meteo_int_bienvenue_vu')) {
      document.getElementById('ecran-bienvenue')?.classList.add('ouvert');
    }

	
    activerProtectionMemoire();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
