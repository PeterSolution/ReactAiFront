import React, { useState } from 'react';
import { LoginPanel } from './Components/LoginComponent';
import ApiConfig from '../Data/backEndConnection';

function LoginPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState<any>(null);

    const handleLoginSuccess = (data: any) => {
        console.log('Zalogowano:', data);
        setUserData(data);
        setIsLoggedIn(true);
        // Tutaj możesz dodać przekierowanie lub inne akcje
    };

    if (isLoggedIn) {
        return (
            <div style={{ padding: '40px', textAlign: 'center' }}>
                <h1>Witaj, {userData?.user.name}!</h1>
                <p>Zalogowano pomyślnie</p>
                <button onClick={() => setIsLoggedIn(false)}>Wyloguj</button>
            </div>
        );
    }

    return (
        <LoginPanel 
            apiConfig={ApiConfig} 
            onLoginSuccess={handleLoginSuccess}
        />
    );
}

export default LoginPage;