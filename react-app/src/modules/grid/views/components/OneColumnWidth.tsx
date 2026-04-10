import React from 'react'

const OneColumnWidth: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-7 text-center items-center my-3">
        <div className="grid-items">1 of 4</div>
        <div className="grid-items sm:col-span-2">2 of 4 (wider)</div>
        <div className="grid-items">3 of 4</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-7 text-center items-center my-3">
        <div className="grid-items">1 of 5</div>
        <div className="grid-items sm:col-span-2">2 of 5 (wider)</div>
        <div className="grid-items">3 of 5</div>
        <div className="grid-items">4 of 5</div>
      </div>
    </div>
  )
}

export default OneColumnWidth
