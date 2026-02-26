# 🥩 Protein Intake by WAN William

Application web développée en React permettant de générer dynamiquement un tableau de besoins journaliers en protéines, en fonction du poids et de l'objectif sportif de l'utilisateur.

---

## 🛠️ Outils nécessaires pour lancer le projet

Avant de lancer le projet, assurez-vous d'avoir installé :

- **Node.js** : `v25.6.1`
- **npm** : `v11.10.0`

Vous pouvez vérifier vos versions avec les commandes suivantes :

```bash
node -v
npm -v
```

---

## 📦 Installation & lancement

### 1. Cloner le dépôt (ou extraire l'archive)

```bash
git clone https://github.com/Idlemast/protein_intake
cd protein-intake
```

> Si c'est le dossier compressé, extrayez-le puis placez-vous dedans :
>
> ```bash
> cd protein-intake
> ```

### 2. Installer les dépendances

```bash
npm install
```

Si ça ne marche pas, forcez la commande avec 

```bash
npm install --force
```

### 3. Lancer le projet en mode développement

```bash
npm run dev
```

L'application sera accessible à l'adresse indiquée dans le terminal, généralement : [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Build pour la production

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

---

## 🗂️ Structure du projet

```
src/
├── components/
│   ├── Goals.tsx       # Sélection des objectifs (checkboxes)
│   ├── Form.tsx        # Double slider pour fourchette de poids et nombre de lignes
│   └── Table.tsx       # Tableau des besoins en protéines
├── App.tsx             # Composant racine + configuration des objectifs
├── index.css           # Styles globaux (Tailwind CSS v4)
└── main.tsx            # Point d'entrée
```

---

## 🧩 Description détaillée des composants

### `App.tsx` - Composant racine

C'est le point d'entrée de l'interface. Il orchestre l'ensemble de l'application en maintenant deux états globaux :

- `goals` : la liste des identifiants d'objectifs cochés par l'utilisateur (ex. `["opt01", "opt03"]`)
- `form` : un objet `{ min, max, range }` représentant les paramètres du formulaire (poids min, poids max, nombre de lignes souhaité)

Il définit également `Config`, exporté et partagé avec les autres composants, qui associe chaque identifiant d'objectif à son libellé et à ses valeurs de référence en g/kg/jour :

| Identifiant | Objectif              | Plage (g/kg/jour) |
| ----------- | --------------------- | ----------------- |
| `opt01`     | Sédentaire            | 0,8 – 1,0         |
| `opt02`     | Endurance             | 1,2 – 1,6         |
| `opt03`     | Conservation de masse | 1,6 – 1,8         |
| `opt04`     | Prise de masse        | 1,8 – 2,2         |

Le tableau (`Table`) n'est affiché que si au moins un objectif est sélectionné **et** que les paramètres de poids ont été définis, c'est le **rendu conditionnel** central de l'application.

---

### `Goals.tsx` - Sélection des objectifs

Ce composant affiche une liste de **cases à cocher** (checkboxes) correspondant aux quatre objectifs sportifs disponibles.

**État interne :**

- `selected` : un tableau de strings contenant les identifiants des objectifs actuellement cochés.

**Fonctionnement :**

- La fonction `handleChange` ajoute ou retire un identifiant du tableau `selected` selon qu'il est déjà présent ou non (toggle).
- À chaque changement, le callback `onSelectionChange` est appelé pour remonter la sélection vers `App.tsx` via les props.

**Props reçues :**

- `onSelectionChange?: (selected: string[]) => void` : callback appelé à chaque modification de la sélection.

---

### `Form.tsx` - Paramétrage des poids (Slider)

Ce composant expose **trois sliders** permettant à l'utilisateur de configurer les paramètres du tableau :

- **Slider gauche** (`minVal`) : poids minimum, initialisé à 20 kg.
- **Slider droit** (`maxVal`) : poids maximum, initialisé à 110 kg. Les deux sliders sont superposés en position `absolute` pour former un **double slider de plage**.
- **Slider de lignes** (`rangeVal`) : nombre de lignes à afficher dans le tableau, borné dynamiquement entre 1 et `maxVal - minVal`.

**Logique de contrainte :**

- `handleMinChange` empêche `minVal` de dépasser `maxVal - 1`.
- `handleMaxChange` empêche `maxVal` de descendre sous `minVal + 1`.
- Un `useEffect` ajuste automatiquement `rangeVal` si la plage de poids se rétrécit au point que `rangeVal` deviendrait incohérent.

À chaque modification, le callback `infos` remonte vers `App.tsx` l'objet `{ min, max, range }` mis à jour.

**Props reçues :**

- `infos?: (values: { min: number; max: number; range: number }) => void` : callback appelé à chaque changement de slider.

---

### `Table.tsx` - Tableau dynamique des besoins

Ce composant reçoit les paramètres de poids et les objectifs sélectionnés, puis **génère et affiche le tableau** des besoins en protéines.

**Génération des poids :**
Les `range` valeurs de poids sont calculées par interpolation linéaire régulière entre `min` et `max` :

```
poids[i] = min + (i × (max - min)) / (range - 1)
```

Par exemple, avec min = 50, max = 100 et range = 6 → poids affichés : 50, 60, 70, 80, 90, 100 kg.

**Calcul des besoins :**
Pour chaque ligne (poids) et chaque objectif sélectionné, les besoins sont calculés dynamiquement :

```
valMin = poids * goal.min (arrondi à l'entier)
valMax = poids * goal.max (arrondi à l'entier)
```

Le résultat est affiché sous forme de plage : `valMin – valMax g/jour`.

**Structure du tableau :**
Le composant utilise deux balises `<table>` distinctes : une pour l'en-tête (fixe) et une pour le corps (scrollable), afin de permettre le défilement vertical des données tout en maintenant les colonnes visibles.

**Props reçues :**

- `infos: { min: number; max: number; range: number }` : paramètres de poids issus du formulaire.
- `goals: string[]` : liste des identifiants d'objectifs sélectionnés.
