import React, { Suspense } from 'react';
import OffersClient from './client';

export const metadata = {
  title: "Offers Management - Dashboard",
  description: "Manage offers and view candidate applications.",
};

const OffersManagement = () => {
  return (
    <Suspense fallback={<div className="p-8 text-dash-text-dim text-sm italic">Loading Offers...</div>}>
      <OffersClient />
    </Suspense>
  );
};

export default OffersManagement;
