import { useState } from 'react';
import Swal from 'sweetalert2';
import { useRecipe } from '../../hooks/useRecipe';
import FiltersSidebar from '../layout/FilterSidebar';
import { buildFilterPayload, mapRecipeResponse } from '../../utils/recipeUtils';

function RecipeGenerator({ onResults = () => {}, onLoading = () => {}, initialFilters = null, onSaveFilters = () => {} }) {
    const [filters, setFilters] = useState(initialFilters ?? {});
    const { generate } = useRecipe();

    const handleGenerate = async (prompt) => {
        onLoading(true);
        onSaveFilters(filters);
        try {
            const data = await generate({ filter: buildFilterPayload(filters, prompt) });
            onResults(mapRecipeResponse(data.recipes));
        } catch (err) {
            Swal.fire({
                icon: 'error',
                title: 'Generation failed',
                text: err?.errorMessage || err?.message || 'Something went wrong.',
                confirmButtonColor: '#e74c3c',
            });
        } finally {
            onLoading(false);
        }
    };

    return (
        <FiltersSidebar onFiltersChange={setFilters} onGenerate={handleGenerate} initialFilters={initialFilters} />
    );
}

export default RecipeGenerator;
