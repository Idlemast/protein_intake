import React from 'react'
import { useState } from "react";
import { Config } from '../App';

// C'est ce qu'on va retourner pour le tableau
type Options = {
    onSelectionChange?: (selected: string[]) => void
}

// Goals : Composant de sélection des objectifs
// Affiche une liste de checkboxes correspondant aux quatre profils d'activité
// Gère son propre état de sélection en interne, et notifie le parent à chaque changement via le callback onSelectionChange
export default function Goals({ onSelectionChange }: Options) {
    // Liste des ids actuellement cochés. Commence vide
    const [selected, setSelected] = useState<string[]>([]);

    // Dérivation des options depuis Config
    // Object.entries retourne un tableau de paires [id, { label, min, max }]
    // On ne garde que id et label — min/max ne sont pas utiles ici
    const opts = Object.entries(Config).map(([id, { label }]) => ({ id, label }))
    // handleChange : Bascule l'état coché/décoché d'une option (toggle)
    // Permet de garantir de toujours travailler sur la valeur la plus récente de l'état,
    // même en cas de mises à jour rapides successives
    const handleChange = (value : string) => {
        setSelected(opts => {
            // Si déjà sélectionné alors on le retire sinon on l'ajoute
            const toReturn = opts.includes(value)
                ? opts.filter(item => item !== value)
                : [...opts, value];
            // On notifie le parent avec le nouveau tableau avant de retourner
            onSelectionChange?.(toReturn);
            return toReturn;
        });
    };

    return (
        <>
            {/* Rendu de chaque option comme un label cliquable englobant la checkbox */}
            {opts.map((option) => (
            <label key={option.id} className="flex items-center gap-2 p-2">
                <input
                type="checkbox"
                checked={selected.includes(option.id)}
                onChange={() => handleChange(option.id)}
                />
                {option.label}
            </label>
            ))}
        </>
    )
}
