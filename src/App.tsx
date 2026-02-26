import { useState } from 'react'
import Goals from './components/Goals'
import Form from './components/Form'
import Table from './components/Table'

// On configure les goals et les protéines necessaires
export const Config : Record<string, { label: string; min: number; max: number }> = {
  opt01: { label: "Sédentaire", min: 0.8, max: 1.0 },
  opt02: { label: "Endurance", min: 1.2, max: 1.6 },
  opt03: { label: "Conservation de masse", min: 1.6, max: 1.8 },
  opt04: { label: "Prise de masse", min: 1.8, max: 2.2 },
}

function App() {
  // goals : liste des objectifs actuellement cochés.
  // Exemple : ["opt01", "opt03"]
  // Mis à jour par le composant Goals via son callback onSelectionChange
  const [goals, setGoals] = useState<string[]>([])
  // form : paramètres du double slider (poids min, poids max, nombre de lignes)
  // Initialisé à null — tant que l'utilisateur n'a pas interagi avec Form
  const [form, setForm] = useState<{ min: number; max: number; range: number } | null > (null)
  return (
    <>
      <div className="bento-block min-h-full w-full p-2">
        {/* Grille responsive : 1 colonne sur mobile, 4 colonnes sur md */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-4 h-full">
          {/* Sélection des objectifs, occupe toute la partie gauche en md */}
          <div className="bento-block rounded-lg shadow-lg flex flex-wrap p-4 font-sans md:col-span-1 md:row-span-4">
            <Goals onSelectionChange={setGoals}/>
          </div>
          {/* Sélection des infos concernant le poids, occupe les 3/4 du haut en md */}
          <div className="bento-block rounded-lg shadow-lg flex flex-wrap justify-center p-4 font-sans md:col-span-3 md:row-span-1">
            <Form infos={setForm}/>
          </div>
          {/* Affichage du tableau dynamique */}
          <div className="bento-block rounded-lg shadow-lg flex justify-center p-4 font-sans md:col-span-3 md:col-start-2 md:row-span-3">
            {/*
            Rendu conditionnel :
              - form doit être non-null (l'utilisateur a bougé au moins un slider)
              - goals doit contenir au moins un objectif coché
              Sans ces deux conditions, un message est affiché à la place
            */}
            {form && goals.length > 0
              ? <Table infos={form} goals={goals} />
              : <p className="text-sm text-center">Sélectionnez des objectifs et ajustez les paramètres.</p>
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default App
