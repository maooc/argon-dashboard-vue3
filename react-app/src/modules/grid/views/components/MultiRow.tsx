import React from 'react'

const MultiRow: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-center items-center my-3">
        <div className="grid-items">col</div>
        <div className="grid-items">col</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-center items-center my-3">
        <div className="grid-items">col</div>
        <div className="grid-items">col</div>
      </div>
    </div>
  )
}

export default MultiRow
