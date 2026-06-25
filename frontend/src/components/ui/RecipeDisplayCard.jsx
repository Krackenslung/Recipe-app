import { splitTags, costLabel, difficultyLabel } from '../../utils/recipeUtils';
import noRecipeImage from '../../assets/no_recipe_image.png';
import './RecipeCard.css';

function RecipeDisplayCard({ recipe }) {
    const cuisines = splitTags(recipe.Cuisines);
    const diets = splitTags(recipe.Diets);

    return (
        <div className="recipe-card">
            <img className="recipe-card-img" src={recipe.Image || noRecipeImage} alt={recipe.Name} />

            <div className="recipe-card-body">
                <p className="recipe-card-name">{recipe.Name}</p>

                {recipe.Description && (
                    <p className="text-muted small mb-0"
                        style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {recipe.Description}
                    </p>
                )}

                {(cuisines.length > 0 || diets.length > 0) && (
                    <div className="recipe-card-tags">
                        {cuisines.map(c => <span key={c} className="recipe-tag recipe-tag-cuisine">{c}</span>)}
                        {diets.map(d => <span key={d} className="recipe-tag recipe-tag-diet">{d}</span>)}
                    </div>
                )}

                <div className="d-flex gap-2">
                    {recipe.DifficultyLevel && (
                        <span className="badge bg-secondary">
                            {difficultyLabel(recipe.DifficultyLevel)}
                        </span>
                    )}

                    {recipe.CostLevel && (
                        <span className="badge bg-secondary">
                            {costLabel(recipe.CostLevel)}
                        </span>
                    )}
                </div>
            </div>

            <div className="recipe-card-footer">
                {recipe.Calories && <span><i className="fas fa-fire me-1" />{recipe.Calories} kcal</span>}
                {recipe.PrepTime && <span><i className="fas fa-clock me-1" />{recipe.PrepTime}m prep</span>}
                {recipe.CookTime && <span><i className="fas fa-fire-alt me-1" />{recipe.CookTime}m cook</span>}
            </div>
        </div>
    );
}

export default RecipeDisplayCard;
