import React from 'react';

function Dashboard() {

    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        window.location.href = '/';
    };

    return (

        <div style={{ padding: '40px' }}>

            <h1>Welcome to TaskFlow!</h1>

            <h2>Hello, {user?.name}</h2>

            <p>Your task management dashboard is ready.</p>

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>

    );
}

export default Dashboard;
