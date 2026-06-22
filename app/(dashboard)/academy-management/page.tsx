import React, { Suspense } from 'react'
import AcademyClient from './client'

const Academy = () => {
  return (
    <Suspense fallback={<div className="p-8 text-dash-text-dim text-sm italic">Loading Academy...</div>}>
      <AcademyClient/>
    </Suspense>
  )
}

export default Academy