import React from 'react'
import { useState } from "react";
import { useEffect } from "react";

// Props du composant Slider
type Form = {
    min?: number,
    max?: number,
    // Callback appelé à chaque modification d'un slider
    // Remonte les trois valeurs courantes vers App.tsx pour alimenter le tableau.
    infos?: (values: { min: number; max: number; range: number }) => void;
}


// Slider — Composant de paramétrage de la plage de poids et du nombre de lignes.
// Il y a 3 sliders :
// 1. Slider gauche (minVal) : poids minimum de la plage
// 2. Slider droit  (maxVal) : poids maximum de la plage
//    → Ces deux sliders sont superposés (position absolute) pour former un double slider
// 3. Slider de lignes (rangeVal) : combien de poids intermédiaires afficher dans le tableau
// À chaque changement, le callback "infos" est appelé avec { min, max, range }
export default function Slider({infos} : Form) {
    // Bornes absolues du slider : l'utilisateur ne peut pas sortir de 0–130 kg
    const min = 0, max = 130
    //Slider gauche initialisé à 20kg
    const [minVal, setMin] = useState(20);
    //Slider droite initialisé à 110kg
    const [maxVal, setMax] = useState(110);
    // Nombre de lignes souhaitées dans le tableau
    // Initialisé à maxVal - minVal (toutes les valeurs entières dans la plage)
    // Borné dynamiquement entre 1 et (maxVal - minVal) pour rester cohérent
    const [rangeVal, setRange] = useState(maxVal - minVal);

    const range = maxVal - minVal;

    // useEffect de garde sur rangeVal.
    // Si l'utilisateur réduit la plage de poids (en rapprochant les curseurs),
    // rangeVal pourrait devenir supérieur à la nouvelle plage, ce qui est incohérent
    // Ce garde le recale automatiquement sur la nouvelle valeur maximale possible
    // Dépendances : minVal, maxVal, rangeVal : se déclenche dès qu'un des trois change
    useEffect(() => {
        if (rangeVal > maxVal - minVal) {
            setRange(maxVal - minVal);
        }
    }, [minVal, maxVal, rangeVal]);

    // handleMinChange : Met à jour le poids minimum
    // Empêche minVal de dépasser maxVal - 1 pour garantir une plage d'au moins 1 kg
    // Notifie immédiatement le parent avec les nouvelles valeurs
    const handleMinChange = (value: number) => {
        const newMin = Math.min(value, maxVal - 1);
        setMin(newMin);
        infos?.({ min: newMin, max: maxVal, range: rangeVal });
    };
    // Pareil pour handleMaxChange
    const handleMaxChange = (value: number) => {
        const newMax = Math.max(value, minVal + 1);
        setMax(newMax);
        infos?.({ min: minVal, max: newMax, range: rangeVal });
    };
    return (
        <>
            <div className="relative w-full text-left">
                <p>Valeurs sélectionnées : {minVal}kg - {maxVal}kg</p>
                {/* Conteneur relatif de hauteur fixe
                Les deux <input> sont en position absolute l'un sur l'autre
                pointer-events-none sur la piste, pointer-events-auto sur le thumb uniquement :
                cela permet de "cliquer à travers" le slider du dessus pour atteindre celui du dessous */}
                <div className="h-5">
                    {/* Slider gauche qui contrôle minVal */}
                    <input
                        type="range"
                        className="absolute w-full h-5 pointer-events-none  bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer"
                        onChange={e => handleMinChange(Number(e.target.value))}
                        min={min} max={max} value={minVal}
                    />
                    {/* Slider droit qui contrôle maxVal. appearance-none supprime le style par défaut du navigateur */}
                    <input
                        type="range"
                        className="absolute w-full h-5 pointer-events-none appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer"
                        min={min + 2} max={max} value={maxVal}
                        onChange={e => handleMaxChange(Number(e.target.value))}
                    />
                </div>
            </div>
            <div className="relative w-full text-left">
                <p>Nombre de lignes : {rangeVal}</p>
                <div className="h-5">
                    {/* Slider simple qui permlet de sélectionnerle nombre de lignes dans le tableau */}
                    <input
                        type="range" className="relative w-full" min={1} max={range} value={rangeVal} // Borné dynamiquement à la plage courante
                        onChange={e => {
                            const range = Number(e.target.value)
                            setRange(range)
                            // Notifie le parent avec min, max et le nombre de lignes
                            infos?.({ min: minVal, max: maxVal, range: range })}}
                    />
                </div>
            </div>
        </>
    );
}
