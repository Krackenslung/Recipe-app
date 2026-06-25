import { splitTags, costLabel, difficultyLabel } from '../../utils/recipeUtils';
import noRecipeImage from '../../assets/no_recipe_image.png';
import './RecipeCard.css';

function RecipeCard({ recipe }) {
    const cuisines = splitTags(recipe.Cuisines);
    const diets = splitTags(recipe.Diets);
    const ingredients = Array.isArray(recipe.Ingredients) ? recipe.Ingredients : [];


    return (
        <div className="recipe-card-full">

            <img className="recipe-card-img" src={recipe.Image || noRecipeImage} alt={recipe.Name} />

            <div className="recipe-card-full-body">

                <h2 className="recipe-card-full-name">{recipe.Name}</h2>

                {(cuisines.length > 0 || diets.length > 0) && (
                    <div className="recipe-card-tags">
                        {cuisines.map(c => <span key={c} className="recipe-tag recipe-tag-cuisine">{c}</span>)}
                        {diets.map(d => <span key={d} className="recipe-tag recipe-tag-diet">{d}</span>)}
                    </div>
                )}

                <div className="recipe-card-full-stats">
                    {recipe.PrepTime && <span><i className="fas fa-clock" /> {recipe.PrepTime} min prep</span>}
                    {recipe.CookTime && <span><i className="fas fa-fire-alt" /> {recipe.CookTime} min cook</span>}
                    {recipe.CostLevel && <span><i className="fas fa-tag" /> {costLabel(recipe.CostLevel)}</span>}
                    {recipe.Calories && <span><i className="fas fa-fire" /> {recipe.Calories} kcal</span>}
                    {recipe.Servings && <span><i className="fas fa-utensils" /> {recipe.Servings} servings</span>}
                    {recipe.DifficultyLevel && <span><i className="fas fa-signal" /> {difficultyLabel(recipe.DifficultyLevel)}</span>}
                </div>

                {recipe.Description && (
                    <div>
                        <p className="recipe-card-full-section-title">Description</p>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
                            {recipe.Description}
                        </p>
                    </div>
                )}

                {ingredients.length > 0 && (
                    <div>
                        <p className="recipe-card-full-section-title">Ingredients</p>
                        <ul className="recipe-card-full-ingredients">
                            {ingredients.map((ing, i) => (
                                <li key={i} style={{ fontSize: '0.9rem' }}>{ing}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {recipe.Instructions && (
                    <div>
                        <p className="recipe-card-full-section-title">Instructions</p>
                        <p className="recipe-card-full-instructions">{recipe.Instructions}</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default RecipeCard;
