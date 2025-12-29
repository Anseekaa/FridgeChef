import React from 'react';
import Router from './router';
import './App.css';

import { UserProvider } from './context/UserContext';

function App() {
    return (
        <UserProvider>
            <Router />
        </UserProvider>
    );
}

export default App;
