import React from 'react'

const EqualWidth: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 text-center items-center my-3">
        <div className="grid-items">1 of 3</div>
        <div className="grid-items">2 of 3</div>
        <div className="grid-items">3 of 3</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-center items-center my-3">
        <div className="grid-items">1 of 2</div>
        <div className="grid-items">2 of 2</div>
      </div>
    </div>
  )
}

export default EqualWidth
