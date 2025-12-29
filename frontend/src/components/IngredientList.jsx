import React, { useState } from 'react';

const IngredientList = ({ ingredients, onGetRecipes, onBack }) => {
    // Initialize state: all detected items are confirmed by default
    const [items, setItems] = useState(
        Array.isArray(ingredients) ? ingredients.map(ing => ({ name: ing, confirmed: true })) : []
    );
    const [manualInput, setManualInput] = useState('');

    const toggleConfirm = (index) => {
        const newItems = [...items];
        newItems[index].confirmed = !newItems[index].confirmed;
        setItems(newItems);
    };

    const addManualItem = () => {
        if (manualInput.trim()) {
            setItems([...items, { name: manualInput.trim(), confirmed: true }]);
            setManualInput('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            addManualItem();
        }
    };

    const handleGetRecipes = () => {
        const confirmedIngredients = items
            .filter(item => item.confirmed)
            .map(item => item.name);
        onGetRecipes(confirmedIngredients);
    };

    if (!ingredients && items.length === 0) {
        return (
            <div className="ingredients-container">
                <h2>No ingredients detected.</h2>
                <button onClick={onBack} className="secondary-btn">Try Another Photo</button>
            </div>
        );
    }

    return (
        <div className="ingredients-container">
            <h2>Detected Ingredients</h2>
            <div className="ingredient-rows">
                {items.map((item, index) => (
                    <div key={index} className="ingredient-row">
                        <label className={`checkbox-label ${item.confirmed ? 'confirmed' : 'unconfirmed'}`}>
                            <input
                                type="checkbox"
                                checked={item.confirmed}
                                onChange={() => toggleConfirm(index)}
                            />
                            <span className="ingredient-name">{item.name}</span>
                        </label>
                        {!item.confirmed && (
                            <button className="add-icon-btn" onClick={() => toggleConfirm(index)} title="Add back">
                                ➕ Add
                            </button>
                        )}
                    </div>
                ))}
            </div>

            <div className="manual-add-container">
                <input
                    type="text"
                    placeholder="Add missing item manually..."
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="manual-input"
                />
                <button onClick={addManualItem} className="manual-add-btn">
                    + Add
                </button>
            </div>

            <div className="action-buttons">
                <button onClick={onBack} className="secondary-btn">Back</button>
                <button onClick={handleGetRecipes} className="primary-btn">Get Recipes</button>
            </div>
        </div>
    );
};

export default IngredientList;
