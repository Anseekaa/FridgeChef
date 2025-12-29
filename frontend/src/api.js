import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const detectIngredients = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
        const response = await axios.post(`${API_URL}/detect`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.ingredients || [];
    } catch (error) {
        console.error("Error detecting ingredients:", error);
        throw error;
    }
};

export const recommendRecipes = async (ingredients) => {
    try {
        const response = await axios.post(`${API_URL}/recommend`, ingredients);
        return response.data;
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        throw error;
    }
};
