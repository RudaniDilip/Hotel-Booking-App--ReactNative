import React from 'react'

import Placeholder from "../../components/demo/Placeholder";
import Resources from "../../resources";

export default function Settings() {
    return <Placeholder 
        size={220}
        title="ACCOUNT SETTINGS"
        subtitle="Customize notifications, currency, and booking preferences."
        source={Resources.demos.settings}
    />;
}
