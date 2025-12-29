import React, { useState } from 'react';
import { detectIngredients } from '../api';

const Upload = ({ onIngredientsDetected }) => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setError('');
    };

    const handleUpload = async () => {
        if (!file) {
            setError("Please select a file first.");
            return;
        }

        setLoading(true);
        try {
            const ingredients = await detectIngredients(file);
            onIngredientsDetected(ingredients);
        } catch (err) {
            setError("Failed to detect ingredients. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="upload-container">
            <h2>Upload Fridge Photo</h2>
            <div className="file-input-wrapper">
                <input type="file" onChange={handleFileChange} accept="image/*" id="file-upload" className="file-input" />
                <label htmlFor="file-upload" className="file-label">
                    {file ? file.name : "Choose an image"}
                </label>
            </div>

            {error && <p className="error-msg">{error}</p>}

            <button onClick={handleUpload} disabled={loading || !file} className="primary-btn">
                {loading ? "Analyzing..." : "Detect Ingredients"}
            </button>
        </div>
    );
};

export default Upload;
