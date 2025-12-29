import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

const ShoppingList = ({ items, onRemove, onBack }) => {
    const [checkedItems, setCheckedItems] = useState({});

    const toggleCheck = (item) => {
        setCheckedItems(prev => ({
            ...prev,
            [item]: !prev[item]
        }));
    };

    const handleCopy = () => {
        const text = "🛒 Shopping List:\n" + items.map(item => `- ${item}`).join('\n');
        navigator.clipboard.writeText(text);
        alert("Shopping list copied to clipboard!");
    };

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("FridgeChef Shopping List 🛒", 20, 20);

        doc.setFontSize(12);
        items.forEach((item, index) => {
            doc.text(`• ${item}`, 20, 40 + (index * 10));
        });

        doc.save("FridgeChef_ShoppingList.pdf");
    };

    return (
        <div className="shopping-list-container">
            <div className="detail-header">
                <button onClick={onBack} className="secondary-btn">← Back</button>
                <h1>Shopping List ({items.length})</h1>
                <div className="detail-actions">
                    <button onClick={handleCopy} className="action-btn">📋 Copy</button>
                    <button onClick={handleDownloadPDF} className="action-btn">⬇️ PDF</button>
                </div>
            </div>

            {items.length === 0 ? (
                <div className="empty-state">
                    <p>Your shopping list is empty.</p>
                    <p>Go to recipes and add missing ingredients!</p>
                </div>
            ) : (
                <div className="list-content">
                    {items.map((item, index) => (
                        <div key={index} className="shopping-item">
                            <label className={`checkbox-label ${checkedItems[item] ? 'checked' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={!!checkedItems[item]}
                                    onChange={() => toggleCheck(item)}
                                />
                                <span className="item-name">{item}</span>
                            </label>
                            <button
                                onClick={() => onRemove(item)}
                                className="remove-btn"
                                title="Remove item"
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ShoppingList;
