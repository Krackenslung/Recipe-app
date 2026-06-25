import { COST_LEVELS, DIFFICULTY_LEVELS } from './constants';

function splitTags(value) {
    return value ? value.split(', ').filter(Boolean) : [];
}

function costLabel(value) {
    return COST_LEVELS.find(c => c.value === value)?.label ?? value;
}

function difficultyLabel(value) {
    return DIFFICULTY_LEVELS.find(d => d.value === value)?.label ?? value;
}

function buildFilterPayload(filters, prompt) {
    return {
        costLevel: filters.costLevel ?? 1,
        difficultyLevel: filters.difficultyLevel ?? 1,
        calories: filters.calories ?? 0,
        servings: filters.servings ?? 2,
        prepTime: Number(filters.prepTime) || 30,
        cookTime: Number(filters.cookTime) || 30,
        comments: prompt,
        cuisines: (filters.cuisines ?? []).map(name => ({ name })),
        diets: (filters.diets ?? []).map(name => ({ name })),
        ingredients: (filters.ingredients ?? []).map(name => ({ name, include: true })),
    };
}

function mapRecipeResponse(recipes) {
    return recipes.map(r => ({
        Id: crypto.randomUUID(),
        Name: r.name,
        Image: r.image || null,
        Cuisines: r.cuisines.map(c => c.name).join(', '),
        Diets: r.diets.map(d => d.name).join(', '),
        Calories: r.calories,
        PrepTime: r.prepTime,
        CookTime: r.cookTime,
        CostLevel: r.costLevel,
        DifficultyLevel: r.difficultyLevel,
        Servings: r.servings,
        Description: r.description,
        Ingredients: r.ingredients.map(i => i.name),
        Instructions: r.instructions,
    }));
}

export { splitTags, costLabel, difficultyLabel, buildFilterPayload, mapRecipeResponse };
