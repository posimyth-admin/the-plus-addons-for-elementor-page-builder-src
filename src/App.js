import React from 'react';
import './style/design-system.generated.css';
import { HashRouter } from 'react-router-dom';
import Dashboard from './dashboard/dashboard_main.jsx';
import CheckUrl from './router/CheckUrl.js';

const App = () => {

    return  (
        <HashRouter> 
            <CheckUrl />
            <Dashboard />
            {/* <SupportToggle /> */}
        </HashRouter>
    )
}

export default App; 