import { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useUser } from '../../hooks/useUser';
import RecipeDisplayCard from '../../components/ui/RecipeDisplayCard';

function History() {
    const { user: authUser } = useAuth();
    const { user, loading, error, fetchById } = useUser();

    useEffect(() => {
        if (authUser?.id) fetchById(authUser.id);
    }, [authUser?.id]);

    const recipes = user?.recipes ?? [];

    return (
        <div className="p-3">
            <h4 className="mb-4">History</h4>

            {loading && (
                <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-danger" />
                </div>
            )}

            {error && (
                <div className="alert alert-danger">Failed to load recipe history.</div>
            )}

            {!loading && !error && recipes.length === 0 && (
                <p className="text-muted">No recipes made</p>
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

export default History;
