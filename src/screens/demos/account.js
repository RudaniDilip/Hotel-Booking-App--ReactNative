import React from 'react';

import Placeholder from "../../components/demo/Placeholder";

export default function Account() {
    return <Placeholder 
        size={220}
        title="PROFILE ACCOUNT"
        subtitle="Manage your stays, VIP preferences, and membership."
        source={require('../../../assets/demos/account.png')}
    />;
}