import { useState, useCallback } from 'react';
import { getCuisines, getDiets, getIngredients } from '../services/catalogService';

const useCatalog = () => {
    const [cuisines, setCuisines] = useState([]);
    const [diets, setDiets] = useState([]);
    const [ingredients, setIngredients] = useState([]);

    const fetchAll = useCallback(async () => {
        const [c, d, i] = await Promise.all([getCuisines(), getDiets(), getIngredients()]);
        setCuisines(c.data ?? c);
        setDiets(d.data ?? d);
        setIngredients(i.data ?? i);
    }, []);

    return { cuisines, diets, ingredients, fetchAll };
};

export { useCatalog };
