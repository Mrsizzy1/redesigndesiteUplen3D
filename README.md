# Université Protestante de Lubumbashi — site en 3D

Refonte du site [upl-univ.ac](https://upl-univ.ac/) avec une couche 3D : le contenu, les pages et les traductions (FR / EN / KO) sont ceux du site d'origine.

## Visite virtuelle 3D

La page [`pages/visite.html`](pages/visite.html) fait entrer le visiteur dans l'université, sans se déplacer, avec les vraies images de l'UPL :

1. Le campus vu du ciel (vidéo de drone)
2. Le bâtiment de l'université, entrée principale
3. La cour et les galeries (avec deux vues du ciel)
4. La bibliothèque
5. L'amphithéâtre, pendant un cours de la Faculté de Droit
6. Les salles d'examen
7. L'auditorium et le discours du Recteur
8. La chapelle de l'UPL (accueil des nouveaux étudiants, conférence Octobre Rose)
9. Le studio de la faculté d'Information et Communication
10. Les huit facultés, en cercle autour du visiteur (chaque affiche ouvre la page de la faculté)
11. La vie à l'UPL : seize scènes réelles en cercle autour du visiteur
12. La remise des diplômes
13. Venir à l'UPL : adresse et carte

On regarde autour de soi en glissant la souris ou le doigt : le regard garde son élan quand on lâche, et la scène suit légèrement le curseur. On peut aussi :

- **zoomer** avec la molette, en pinçant l'écran ou avec les boutons + et − ;
- **bouger son téléphone** pour regarder autour de soi (gyroscope) ;
- **avancer** en cliquant sur la flèche dorée posée au sol, comme dans une visite de rue ;
- **ouvrir chaque photo en grand** : elle s'avance et s'illumine au survol, puis on passe d'une photo à l'autre (flèches, clavier ou glissé) ;
- passer en **plein écran**.

La **visite guidée** enchaîne les lieux toute seule. Des points dorés donnent des informations sur place. Chaque lieu a son adresse (`visite.html#bibliotheque`, `#facultes`, `#venir`…). Un bouton « Visite virtuelle » mène à la visite depuis toutes les pages.

Les images de la visite (`assets/img/visite/`) sont toutes réelles : les photos publiées sur le site officiel et sur le compte Instagram [@officiel_upl](https://www.instagram.com/officiel_upl/) (chapelle, journée d'accueil, travaux pratiques), et des images tirées des vidéos de l'UPL (campus, cours, studio, remise des diplômes). Elles sont copiées dans le projet, car le site d'origine ne permet pas de les charger dans une scène 3D.

## Ce qui a été ajouté

- **Vraies images de l'UPL dans les bandeaux** : vidéos sans son du campus vu du ciel, du studio de la faculté d'Information et Communication et de la remise des diplômes, dans des cadres inclinés en 3D.
- **Scène WebGL (Three.js)** : poussière dorée en profondeur et vague de points, qui suivent la souris.
- **Cartes qui s'inclinent au survol**, apparitions en profondeur au défilement, transition entre les pages.
- **Galerie de photos réelles** (`pages/galerie.html`) : 32 photos de l'UPL, filtres par thème (campus, cours, cérémonies, vie étudiante), légende au survol, photo en grand avec défilement au clavier ou au doigt.
- **Interactions sur toutes les pages** : barre de lecture en haut, bouton de retour en haut avec anneau de progression, en-tête qui s'efface quand on descend et revient quand on remonte, curseur doré (« Voir » sur les photos), boutons aimantés avec onde au clic, chiffres clés qui défilent jusqu'à leur valeur, photos des pages qu'on peut agrandir.
- **Fiches détaillées** pour les projets et les événements (au lieu de liens vides).
- **Page Événements** : filtres, recherche, événements passés marqués « Terminé ».
- **Newsletter** : prépare un email d'inscription vers info@upl-univ.ac.
- **Données de secours** (`assets/data/`) : si l'API de l'université (port 8000) ne répond pas, les projets et événements publiés sur le site s'affichent quand même.

Les animations respectent le réglage « réduire les animations » du système, et la 3D ne se charge pas en mode économie de données.

## Lancer le site en local

Le site est fait de fichiers statiques : il suffit d'un petit serveur web.

```powershell
python -m http.server 5181
```

Puis ouvrir http://localhost:5181.

## Structure

| Dossier | Contenu |
|---|---|
| `index.html`, `pages/` | Les pages du site |
| `assets/css/upl-3d.css`, `assets/js/upl-3d.js` | La couche 3D |
| `pages/visite.html`, `assets/js/visite.js`, `assets/css/visite.css` | La visite virtuelle |
| `assets/img/visite/` | Photos de la visite |
| `assets/video/` | Vidéos sans son et leurs images d'attente |
| `assets/data/` | Projets, événements et publications de secours |
| `assets/js/`, `assets/css/style.css` | Scripts et styles d'origine |

Les autres photos sont chargées depuis `https://upl-univ.ac/assets/img/`.

## API

Pour brancher la vraie API de l'université, définir avant `api-client.js` :

```html
<script>window.__UPL_API_BASE__ = 'https://adresse-de-l-api/api';</script>
```
