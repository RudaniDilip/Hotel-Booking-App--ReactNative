import React from 'react'

import Placeholder from "../../components/demo/Placeholder";

export default function Settings() {
    return <Placeholder 
        size={220}
        title="ACCOUNT SETTINGS"
        subtitle="Customize notifications, currency, and booking preferences."
        source={require('../../../assets/demos/settings.png')}
    />;
}
