import { useState, useCallback } from 'react';
import { generateRecipes, getAllRecipes } from '../services/recipeService';

const useRecipe = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const generate = useCallback(async (payload) => {
        setLoading(true); setError(null);
        try {
            const data = await generateRecipes(payload);
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchAll = useCallback(async () => {
        setLoading(true); setError(null);
        try {
            const data = await getAllRecipes();
            setRecipes(data.data ?? data);
            return data;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    return { recipes, loading, error, generate, fetchAll };
};

export { useRecipe };
