# Guide du site — Cabinet de Maître Emilie VIOT COSTER

## 1. Contenu du dossier

```
site-avocat/
├── index.html                ← page d'accueil (cases des domaines, cabinet, honoraires, contact)
├── droit-civil.html          ← page détaillée « Droit civil »
├── droit-penal.html          ← page détaillée « Droit pénal »
├── droit-de-la-famille.html  ← page détaillée « Droit de la famille »
├── mentions-legales.html     ← mentions légales, crédits photos, confidentialité
├── css/style.css             ← l'apparence (couleurs, polices, mise en page, animations)
├── js/main.js                ← animations, diaporama, menu sur téléphone, formulaire
├── fonts/                    ← polices EB Garamond et Libre Franklin (hébergées avec le site : pas de Google, pas de cookies)
└── images/                   ← photos, plan du quartier, icône de l'onglet
```

Pour voir le site sur ton ordinateur : double-clique sur `index.html`.

## 2. Modifier le site

- **Les textes** : ouvre le fichier `.html` voulu avec un éditeur de texte (le plus simple : [VS Code](https://code.visualstudio.com), gratuit).
  Chaque section est signalée par un grand commentaire `<!-- ===== ... ===== -->`.
- **Les explications détaillées** d'un domaine sont dans sa page (`droit-civil.html`, etc.) : chaque rubrique est un bloc
  `<article class="rubrique">`. Les trois **cases** de la page d'accueil (section « DOMAINES D'INTERVENTION » de `index.html`)
  ne contiennent qu'un résumé et un lien vers ces pages. Chaque page de domaine propose un bouton « ← Retour à l'accueil »
  en haut, une case « Retour à l'accueil » en bas, et un bouton « Accueil » dans la barre du bas sur téléphone.
- **L'en-tête et le pied de page** sont recopiés dans chaque page : une modification (téléphone, adresse…) est à faire
  dans les 5 fichiers `.html`. Astuce VS Code : « Rechercher dans les fichiers » (Ctrl+Maj+F) puis « Remplacer tout ».
- **Le téléphone** s'écrit à deux endroits à chaque fois : le numéro affiché `06 08 93 31 27` et le lien `href="tel:+33608933127"`.
- **Les couleurs** : tout en haut de `css/style.css`, bloc `:root`. Changer `--bordeaux` (couleur principale),
  `--lin` (fond) ou `--sable` (fond des sections alternées) suffit pour tout le site.
- **Les photos** (dossier `images/`) — format JPG, moins de 500 Ko chacune :
  | Fichier | Où | Format conseillé |
  |---|---|---|
  | `accueil-palais.jpg`, `accueil-saone.jpg` (+ versions `-1200`) | diaporama d'accueil | paysage, 1920 px de large (et 1200 px pour `-1200`) |
  | `domaine-civil.jpg`, `domaine-penal.jpg`, `domaine-famille.jpg` | en haut de chaque page de domaine | paysage 1020 × 680 px |
  | `case-civil.jpg`, `case-penal.jpg`, `case-famille.jpg` | cases « Les autres domaines » en bas des pages de domaine (les cases de l'accueil n'ont pas de photo) | paysage 1024 × 640 px |
  | `portrait.jpg` | portrait de Maître VIOT COSTER, section « Le cabinet » | portrait 1000 × 1250 px |
  | `plan-cabinet.jpg` | petite carte du cabinet | ne pas modifier |
- **Changer le portrait** : remplace le fichier `images/portrait.jpg` par la nouvelle photo, sous le même nom
  (format portrait, 1000 × 1250 px, moins de 300 Ko).
- **Le diaporama d'accueil** : chaque photo est un bloc `<figure class="diapo">` dans `index.html`. Pour en retirer une,
  supprime son bloc ; pour en ajouter une, copie un bloc et change l'image, le texte `alt` et la légende (`data-legende`).
  Une photo introuvable est automatiquement ignorée.
- **Les animations** : les éléments qui apparaissent en défilant portent l'attribut `data-apparition`.
  Le retirer d'un élément le rend visible tout de suite, sans animation. Les visiteurs qui ont réglé leur téléphone ou
  leur ordinateur sur « réduire les animations » voient le site sans animation.
- **Vocabulaire** : un avocat ne peut écrire « spécialiste » ou « spécialisé en » que s'il détient un certificat de
  spécialisation (CNB). Le site parle donc de « domaines d'intervention ».
- Si une photo change, mettre à jour les **crédits photos** dans `mentions-legales.html` (licence CC BY ou CC BY-SA :
  il faut citer l'auteur et la licence).

## 3. Mettre le site en ligne gratuitement avec GitHub Pages

1. Crée un compte sur [github.com](https://github.com) (gratuit).
2. Clique sur **New repository** :
   - nom : par exemple `site-avocat` ;
   - visibilité : **Public** (obligatoire pour GitHub Pages gratuit) ;
   - clique sur **Create repository**.
3. Sur la page du dépôt, clique sur **uploading an existing file**, puis glisse-dépose **le contenu** du dossier
   `site-avocat` (les fichiers et les dossiers `css`, `js`, `fonts`, `images`, pas le dossier lui-même).
   Clique sur **Commit changes**.
4. Va dans **Settings → Pages** :
   - Source : **Deploy from a branch** ;
   - Branch : **main**, dossier **/ (root)** → **Save**.
5. Après une ou deux minutes, le site est en ligne à l'adresse
   `https://ton-identifiant.github.io/site-avocat/`.

Pour une modification ultérieure : dans le dépôt, ouvre le fichier, clique sur le crayon ✏️, modifie, puis **Commit changes**.
Le site se met à jour tout seul en une minute.

> GitHub Pages convient à un site vitrine comme celui-ci. Si un jour vous préférez un hébergeur différent,
> Netlify ou Cloudflare Pages sont aussi gratuits et acceptent exactement les mêmes fichiers.

## 4. Nom de domaine (ex. `viot-coster-avocat.fr`)

1. Achète le nom chez un registraire (OVH, Gandi, Infomaniak… environ 7 à 15 € par an pour un `.fr`).
   Règle de la profession : le nom de domaine doit comporter le nom de l'avocat (ou du cabinet), éventuellement avec le mot « avocat ».
2. Dans l'espace client du registraire, zone **DNS**, ajoute :
   - 4 enregistrements **A** pour le domaine nu : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 enregistrement **CNAME** : `www` → `ton-identifiant.github.io`
3. Sur GitHub : **Settings → Pages → Custom domain**, saisis `www.viot-coster-avocat.fr`, puis coche **Enforce HTTPS** (quand c'est proposé).
4. **Déclarer le site et le nom de domaine à l'Ordre** (obligation déontologique).

## 5. Le formulaire de contact

Le formulaire envoie les messages par e-mail à **emilie.viot-coster@avocat.fr**, grâce au service gratuit
[FormSubmit](https://formsubmit.co) (aucun compte à créer).

**Activation (une seule fois, une fois le site en ligne)** :
1. Envoie un message d'essai depuis le formulaire du site.
2. FormSubmit envoie alors à emilie.viot-coster@avocat.fr un e-mail « Activate Form » : il faut cliquer sur le bouton **Activate**
   (penser à regarder dans les indésirables).
3. C'est tout : les messages suivants arrivent directement dans sa boîte, avec l'adresse du visiteur en « Répondre à ».

Pour changer l'adresse de réception : dans `index.html`, modifier `action="https://formsubmit.co/emilie.viot-coster@avocat.fr"`.

## 6. À vérifier avant la mise en ligne

- [ ] Les `[crochets]` de `mentions-legales.html` sont remplis (assurance, date de mise en ligne)
- [ ] Coordonnées du médiateur de la consommation vérifiées
- [ ] L'avocat a relu tous les textes (et l'Ordre si besoin)
- [ ] Le site et le nom de domaine sont déclarés à l'Ordre
- [ ] Le formulaire a été activé (étape 5) et testé
