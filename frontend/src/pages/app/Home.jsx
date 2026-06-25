import { useEffect } from 'react';
import { useRecipe } from '../../hooks/useRecipe';
import RecipeDisplayCard from '../../components/ui/RecipeDisplayCard';

function Home() {
    const { recipes, loading, error, fetchAll } = useRecipe();

    useEffect(() => {
        fetchAll();
    }, [fetchAll]);

    return (
        <div className="p-3">
            <h4 className="mb-4">All Recipes</h4>

            {loading && (
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-danger" />
                </div>
            )}

            {error && (
                <div className="alert alert-danger">{error.errorMessage || 'Failed to load recipes.'}</div>
            )}

            {!loading && !error && recipes.length === 0 && (
                <p className="text-muted">No recipes available</p>
            )}

            {!loading && recipes.length > 0 && (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
                    {recipes.map(r => (
                        <div key={r.Id} className="col">
                            <RecipeDisplayCard recipe={r} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;
