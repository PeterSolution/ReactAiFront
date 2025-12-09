// Dashboard.tsx
import React, {useState} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { UserModel } from '../Interfaces/LoginConfirm';
import MyEnterComponent from './Components/MyEnterComponent';
//import type { useState } from 'react';

interface LocationState {
    user: UserModel;
}

function Dashboard() {
    const location = useLocation();
    const [user, setUser] = useState<UserModel | null>(null);
    const navigate = useNavigate();
    // const [user, setUser] = React.useState<{ name: string } | null>(null);
    React.useEffect(() => {
        const state = location.state as LocationState;
        if (state?.user) {
            setUser(state.user);
            // console.log('user:', state?.user.id);
        } else {
            console.log('brak user');
        }
    }, [location, navigate]);


    return (
        <>
            <MyEnterComponent iduser={user?.id!}/>
        </>
    );
}

export default Dashboard;