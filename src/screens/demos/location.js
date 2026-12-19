import React from 'react'

import Placeholder from "../../components/demo/Placeholder";
import Resources from "../../resources";

export default function Location() {
    return <Placeholder
        size={220}
        title="ALL HOTELS"
        subtitle="Discover curated destinations and nearby luxury stays."
        source={Resources.demos.locations}
    />;
}
