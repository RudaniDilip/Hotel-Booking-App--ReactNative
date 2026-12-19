import React from 'react';

import Placeholder from "../../components/demo/Placeholder";
import Resources from "../../resources";

export default function Bookmarks() {
    return <Placeholder  
        size={220}
        title="FAVORITE BOOKINGS"
        subtitle="Your saved luxury properties and wishlisted resorts."
        source={Resources.demos.bookmarks}
    />;
}
