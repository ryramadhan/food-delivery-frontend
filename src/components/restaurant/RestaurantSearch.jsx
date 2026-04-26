import React from 'react'; export const RestaurantSearch = ({ value, onChange }) => <input placeholder='Search restaurant...' value={value} onChange={(e)=>onChange(e.target.value)} />;
