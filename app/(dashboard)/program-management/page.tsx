import React, { Suspense } from 'react'
import ProgramManagementClient from './client'

const ProgramManagement = () => {
  return (
    <Suspense fallback={<div className="p-8 text-dash-text-dim text-sm italic">Loading Program Management...</div>}>
      <ProgramManagementClient/>
    </Suspense>
  )
}

export default ProgramManagement
