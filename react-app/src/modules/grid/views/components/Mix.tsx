import React from 'react'

const Mix: React.FC = () => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 text-center items-center my-3">
        <div className="grid-items">col-md-4</div>
        <div className="grid-items">col-md-4</div>
        <div className="grid-items">col-md-4</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7 text-center items-center my-3">
        <div className="grid-items sm:col-span-2">col-md-6</div>
        <div className="grid-items">col-md-3</div>
        <div className="grid-items">col-md-3</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-center items-center my-3">
        <div className="grid-items">col-sm-6</div>
        <div className="grid-items">col-sm-6</div>
      </div>
    </div>
  )
}

export default Mix
