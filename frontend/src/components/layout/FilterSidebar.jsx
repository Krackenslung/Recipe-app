import { useState, useEffect } from 'react';
import FilterTag from '../ui/FilterTag';
import { useCatalog } from '../../hooks/useCatalog';
import { TIME_OPTIONS, COST_LEVELS, DIFFICULTY_LEVELS } from '../../utils/constants';

function FiltersSidebar({ onFiltersChange = () => {}, onGenerate, initialFilters = null }) {
    const { cuisines: catalogCuisines, diets: catalogDiets, ingredients: catalogIngredients, fetchAll } = useCatalog();

    const [cuisines, setCuisines] = useState(initialFilters?.cuisines ?? []);
    const [diets, setDiets] = useState(initialFilters?.diets ?? []);
    const [ingredients, setIngredients] = useState(initialFilters?.ingredients ?? []);
    const [costLevel, setCostLevel] = useState(initialFilters?.costLevel ?? null);
    const [difficultyLevel, setDifficultyLevel] = useState(initialFilters?.difficultyLevel ?? null);
    const [servings, setServings] = useState(initialFilters?.servings ?? 1);
    const [prepTime, setPrepTime] = useState(initialFilters?.prepTime ?? '');
    const [cookTime, setCookTime] = useState(initialFilters?.cookTime ?? '');
    const [prompt, setPrompt] = useState('');

    useEffect(() => { fetchAll(); }, [fetchAll]);

    useEffect(() => {
        onFiltersChange({ cuisines, diets, ingredients, costLevel, difficultyLevel, servings, prepTime, cookTime });
    }, [cuisines, diets, ingredients, costLevel, difficultyLevel, servings, prepTime, cookTime]);

    return (
        <div className="filters-sidebar h-100 px-3 py-4 border-start overflow-auto" style={{ flex: '3' }}>
            <h5 className="fw-bold mb-4">Filters</h5>

            <FilterTag
                label="Cuisines"
                options={catalogCuisines.map(c => c.Name)}
                selected={cuisines}
                onChange={setCuisines}
            />
            <FilterTag
                label="Diets"
                options={catalogDiets.map(d => d.Name)}
                selected={diets}
                onChange={setDiets}
            />
            <FilterTag
                label="Ingredients"
                options={catalogIngredients.map(i => i.Name)}
                selected={ingredients}
                onChange={setIngredients}
            />

            <div className="mb-4">
                <label className="form-label fw-semibold d-block">Cost</label>
                <div className="d-flex gap-2">
                    {COST_LEVELS.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            className={`btn btn-sm ${value === costLevel ? 'btn-success' : 'btn-outline-secondary'}`}
                            onClick={() => setCostLevel(value === costLevel ? 0 : value)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-4">
                <label className="form-label fw-semibold d-block">Difficulty</label>
                <div className="d-flex gap-2">
                    {DIFFICULTY_LEVELS.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            className={`btn btn-sm ${difficultyLevel === value ? 'btn-danger' : 'btn-outline-secondary'}`}
                            onClick={() => setDifficultyLevel(difficultyLevel === value ? null : value)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-4">
                <label className="form-label fw-semibold d-block">Servings</label>
                <input
                    type="number"
                    className="form-control"
                    value={servings}
                    min="1"
                    style={{ maxWidth: '140px' }}
                    onChange={e => setServings(Math.max(1, Number(e.target.value) || 1))}
                />
            </div>

            <div className="mb-4">
                <label className="form-label fw-semibold d-block">Preparation Time</label>
                <select className="form-select" value={prepTime} onChange={e => setPrepTime(e.target.value)}>
                    <option value="">Select time</option>
                    {TIME_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            <div className="mb-4">
                <label className="form-label fw-semibold d-block">Cook Time</label>
                <select className="form-select" value={cookTime} onChange={e => setCookTime(e.target.value)}>
                    <option value="">Select time</option>
                    {TIME_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            {onGenerate && (
                <div className="mt-2">
                    <label className="form-label fw-semibold d-block">Comments</label>
                    <textarea
                        className="form-control mb-2"
                        rows={2}
                        placeholder="Add Description..."
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                    />
                    <button
                        type="button"
                        className="btn btn-danger w-100"
                        onClick={() => { onGenerate(prompt); setPrompt(''); }}
                    >
                        Generate Recipes <i className="fas fa-arrow-right ms-2" />
                    </button>
                </div>
            )}
        </div>
    );
}

export default FiltersSidebar;
