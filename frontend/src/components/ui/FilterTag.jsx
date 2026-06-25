import { useState } from 'react';

function FilterTag({ label, options = [], selected = [], onChange }) {
    const [input, setInput] = useState('');
    const [showDropdown, setShowDropdown] = useState(false);

    const suggestions = options.filter(
        opt => opt.toLowerCase().includes(input.toLowerCase()) && !selected.includes(opt)
    );

    const addTag = (tag) => {
        const trimmed = tag.trim();
        if (!trimmed || selected.includes(trimmed)) return;
        onChange([...selected, trimmed]);
        setInput('');
        setShowDropdown(false);
    };

    const removeTag = (tag) => onChange(selected.filter(t => t !== tag));

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); addTag(input); }
    };

    return (
        <div className="mb-4">
            <label className="form-label fw-semibold d-block">{label}</label>
            <div className="position-relative">
                <div className="input-group input-group-sm">
                    <input
                        type="text"
                        className="form-control"
                        value={input}
                        placeholder={`Add ${label.toLowerCase()}…`}
                        onChange={e => { setInput(e.target.value); setShowDropdown(true); }}
                        onKeyDown={handleKeyDown}
                        onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                    />
                    <button className="btn btn-outline-secondary" type="button" onClick={() => addTag(input)}>
                        <i className="fas fa-plus" />
                    </button>
                </div>

                {showDropdown && input && suggestions.length > 0 && (
                    <ul className="dropdown-menu show w-100" style={{ maxHeight: '160px', overflowY: 'auto' }}>
                        {suggestions.slice(0, 6).map(opt => (
                            <li key={opt}>
                                <button className="dropdown-item" type="button" onMouseDown={() => addTag(opt)}>
                                    {opt}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {selected.length > 0 && (
                <div className="d-flex flex-wrap gap-1 mt-2">
                    {selected.map(tag => (
                        <span key={tag} className="badge bg-secondary d-flex align-items-center gap-1">
                            {tag}
                            <i className="fas fa-times ms-1" style={{ cursor: 'pointer', fontSize: '0.65rem' }}
                                onClick={() => removeTag(tag)} />
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FilterTag;
