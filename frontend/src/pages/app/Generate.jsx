import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import RecipeGenerator from '../../components/ui/RecipeGenerator';
import RecipeCard from '../../components/ui/RecipeCard';

function Generate() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const { lastFilters, saveLastFilters } = useAuth();

    return (
        <div className="generate-layout">
            <div className="generate-results">
                <h4 className="mb-4">Recipes lab</h4>

                {loading && (
                    <div className="d-flex justify-content-center py-5">
                        <div className="spinner-border text-danger" />
                    </div>
                )}

                {!loading && results.length === 0 && (
                    <p className="text-muted">Select filters and generate recipes</p>
                )}

                {!loading && results.length > 0 && (
                    <div className="generate-cards">
                        {results.map(r => <RecipeCard key={r.Id} recipe={r} />)}
                    </div>
                )}
            </div>

            <RecipeGenerator
                onResults={setResults}
                onLoading={setLoading}
                initialFilters={lastFilters}
                onSaveFilters={saveLastFilters}
            />

        </div>
    );
}

export default Generate;
