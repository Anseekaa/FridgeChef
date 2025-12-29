import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Upload from './pages/Upload';
import Ingredients from './pages/Ingredients';
import Recipes from './pages/Recipes';
import RecipeDetail from './pages/RecipeDetail';
import ShoppingList from './pages/ShoppingList';
import Profile from './pages/Profile';
import RewardsStore from './pages/RewardsStore';
import Mascot from './components/Mascot';
import OnboardingOverlay from './components/OnboardingOverlay';

const Router = () => {
    const [ingredients, setIngredients] = useState([]);
    const [shoppingList, setShoppingList] = useState([]);

    const addToShoppingList = (items) => {
        setShoppingList(prev => [...prev, ...items]);
        alert(`Added ${items.length} items to shopping list!`);
    };

    return (
        <BrowserRouter>
            <div className="min-h-screen pb-20">
                <Header />
                <AppRoutes
                    ingredients={ingredients}
                    setIngredients={setIngredients}
                    shoppingList={shoppingList}
                    addToShoppingList={addToShoppingList}
                />
            </div>
        </BrowserRouter>
    );
};

const AppRoutes = ({ ingredients, setIngredients, shoppingList, addToShoppingList }) => {
    const navigate = useNavigate();

    return (
        <>
            <Mascot />
            <OnboardingOverlay />
            <Routes>
                <Route path="/" element={
                    <Upload onIngredientsDetected={(detected) => {
                        setIngredients(detected);
                        navigate('/ingredients');
                    }} />
                } />

                <Route path="/ingredients" element={
                    <Ingredients
                        ingredients={ingredients}
                        onConfirm={(confirmed) => {
                            setIngredients(confirmed);
                            navigate('/recipes');
                        }}
                        onBack={() => navigate('/')}
                    />
                } />

                <Route path="/recipes" element={
                    <Recipes
                        ingredients={ingredients}
                        onSelectRecipe={(recipe) => {
                            navigate(`/recipes/${recipe.id}`, { state: { recipe } });
                        }}
                        onBack={() => navigate('/ingredients')}
                    />
                } />

                <Route path="/recipes/:id" element={
                    <RecipeDetail onAddToShoppingList={addToShoppingList} />
                } />

                <Route path="/shopping-list" element={<ShoppingList items={shoppingList} />} />

                <Route path="/profile" element={<Profile />} />
                <Route path="/store" element={<RewardsStore />} />
            </Routes>
        </>
    );
};

export default Router;
