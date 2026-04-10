import React from 'react'

const Heading: React.FC = () => {
  return (
    <div className="w-full">
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 1</span>
        </div>
        <div className="md:w-3/4">
          <h1>Argon Dashboard</h1>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 2</span>
        </div>
        <div className="md:w-3/4">
          <h2>Argon Dashboard</h2>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 3</span>
        </div>
        <div className="md:w-3/4">
          <h3>Argon Dashboard</h3>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 4</span>
        </div>
        <div className="md:w-3/4">
          <h4>Argon Dashboard</h4>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 5</span>
        </div>
        <div className="md:w-3/4">
          <h5>Argon Dashboard</h5>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Heading 6</span>
        </div>
        <div className="md:w-3/4">
          <h6>Argon Dashboard</h6>
        </div>
      </div>
    </div>
  )
}

export default Heading
