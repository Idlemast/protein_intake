import React from 'react'
import { Config } from '../App'

type TableProps = {
    // Paramètres issus du formulaire : poids min, poids max, et nombre de lignes à afficher
    infos: { min: number; max: number; range: number }
    // Liste des identifiants d'objectifs sélectionnés (ex: ["opt01", "opt03"])
    goals: string[]
}

// Table : Composant d'affichage du tableau des besoins en protéines
// À partir des paramètres de poids et des objectifs sélectionnés, génère dynamiquement :
// - une colonne "Poids (kg)"
// - une colonne par objectif sélectionné, avec les besoins en g/jour
// Aucune valeur n'est écrite en dur : tout est calculé à partir des props et de Config.
export default function Table({ infos, goals }: TableProps) {
    const { min, max, range } = infos

    // Génération des valeurs de poids
    // Formule : poids[i] = min + (i * (max - min)) / (range - 1)
    // Exemples :
    // min = 50, max = 100, range = 6  ->  [50, 60, 70, 80, 90, 100]
    // min = 60, max = 80,  range = 3  ->  [60, 70, 80]
    // Cas particulier : si range === 1, on affiche uniquement le poids minimum
    // Math.round arrondit à l'entier le plus proche pour un affichage propre
    const weights = Array.from({ length: range }, (_, i) => {
        if (range === 1) return min
        return Math.round(min + (i * (max - min)) / (range - 1))
    })

    return (
        <div className="w-full">
            {/* La 1ère table sert justye à afficher la header du tableau */}
            <table className="table-fixed max-h-10 border-none w-full text-center text-sm">
                <thead>
                    <tr>
                        <th className="px-4 py-2">Poids (kg)</th>
                        {/* Une colonne par objectif sélectionné */}
                        {goals.map(goalId => (
                        <th key={goalId} className="px-4 py-2">
                            {Config[goalId].label}
                        </th>
                    ))}
                    </tr>
                </thead>
            </table>
            <div className="max-h-48 h-48 overflow-auto md:max-h-80 md:h-80">
                {/* Et le 2nd tableau va juste afficher le corps du tableau avec un overflow si ça déborde */}
                <table className="table-fixed border-none w-full text-center text-sm">
                    <tbody>
                        {weights.map((weight, rowIndex) => (
                        <tr key={rowIndex}>
                            {/* Poids */}
                            <td className="px-4 py-2 font-medium">{weight} kg</td>

                            {/* Calcul dynamique pour chaque objectif : poids * (min ou max g/kg) */}
                            {goals.map(goalId => {
                            const goal = Config[goalId]
                            const valMin = Math.round(weight * goal.min)
                            const valMax = Math.round(weight * goal.max)
                            return (
                                <td key={goalId} className="px-4 py-2">
                                {valMin} – {valMax} g/jour
                                </td>
                            )
                            })}
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}