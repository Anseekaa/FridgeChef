import React, { useState } from 'react';
import { Upload as UploadIcon, ScanLine, ChefHat } from 'lucide-react';
import Button from '../components/Button';
import { detectIngredients } from '../api';

const Upload = ({ onIngredientsDetected }) => {
    const [loading, setLoading] = useState(false);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);
        try {
            const detected = await detectIngredients(file);
            onIngredientsDetected(detected);
        } catch (error) {
            console.error(error);
            alert("Oops! Couldn't scan properly. Try again?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto text-center px-6 py-12">
            <div className="mb-10 animate-fade-in-up">
                <h2 className="text-4xl font-black text-cafe-dark mb-4 flex items-center justify-center gap-3">
                    What's in your fridge?
                    <span className="inline-block p-2 bg-yellow-100 rounded-full shadow-sm rotate-12 animate-wiggle">
                        <ChefHat size={32} className="text-cafe-primary" />
                    </span>
                </h2>
                <p className="text-xl text-cafe-muted">Snap a photo of your ingredients and we'll cook up something special!</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-dashed border-cafe-bg hover:border-cafe-primary transition-colors duration-300 relative group cursor-pointer" onClick={() => document.getElementById('fileInput').click()}>
                <div className="absolute inset-0 bg-cafe-bg/10 scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all rounded-2xl pointer-events-none" />

                <div className="flex flex-col items-center justify-center gap-6 py-12">
                    <div className="bg-cafe-light p-6 rounded-full text-cafe-primary group-hover:scale-110 transition-transform duration-300">
                        {loading ? <ScanLine size={48} className="animate-pulse" /> : <UploadIcon size={48} />}
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-cafe-dark">Upload your fridge photo</h3>
                        <p className="text-cafe-muted mt-2">Supports JPG, PNG</p>
                    </div>
                    {loading ? (
                        <Button className="pointer-events-none opacity-80">Scanning magic... ✨</Button>
                    ) : (
                        <Button>Select Photo 📸</Button>
                    )}
                </div>
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileUpload}
                />
            </div>
        </div>
    );
};

export default Upload;
