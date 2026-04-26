import React from 'react';
export const RestaurantFilter = ({ city, setCity }) => (
  <select value={city || ''} onChange={(e) => setCity(e.target.value || null)}>
    <option value="">All Cities</option><option value="Jakarta">Jakarta</option><option value="Bandung">Bandung</option><option value="Surabaya">Surabaya</option>
  </select>
);
