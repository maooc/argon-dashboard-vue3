import React from 'react'

const GridSystem: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 text-center items-center my-3">
        <div className="grid-items">One of three columns</div>
        <div className="grid-items">One of three columns</div>
        <div className="grid-items">One of three columns</div>
      </div>
    </div>
  )
}

export default GridSystem
