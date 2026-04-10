import React from 'react'

const SpecializedTitle: React.FC = () => {
  return (
    <div className="w-full">
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading</span>
        </div>
        <div className="md:w-3/4">
          <h3 className="heading">Argon Dashboard</h3>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading Title</span>
        </div>
        <div className="md:w-3/4">
          <h2 className="heading-title text-warning">Argon Dashboard</h2>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading Section</span>
        </div>
        <div className="md:w-3/4 flex flex-wrap">
          <div className="mb-4">
            <h3 className="display-3">Header with small subtitle</h3>
          </div>
          <div className="mb-4 mt-4">
            <p className="lead text-muted">
              According to the National Oceanic and Atmospheric Administration, Ted, Scambos,
              NSIDClead scientist, puts the potentially record maximum.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SpecializedTitle
