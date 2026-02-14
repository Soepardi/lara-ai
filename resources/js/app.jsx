import './bootstrap';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HeroUIProvider } from '@heroui/react';
import EduApp from './components/EduApp';

if (document.getElementById('app')) {
    ReactDOM.createRoot(document.getElementById('app')).render(
        <React.StrictMode>
            <HeroUIProvider>
                <main>
                    <EduApp />
                </main>
            </HeroUIProvider>
        </React.StrictMode>
    );
}
