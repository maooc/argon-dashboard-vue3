import React from 'react'

const DisplayTitle: React.FC = () => {
  return (
    <div className="w-full">
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Display 1</span>
        </div>
        <div className="md:w-3/4">
          <h1 className="display-1">Argon Dashboard</h1>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Display 2</span>
        </div>
        <div className="md:w-3/4">
          <h2 className="display-2">Argon Dashboard</h2>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Display 3</span>
        </div>
        <div className="md:w-3/4">
          <h3 className="display-3">Argon Dashboard</h3>
        </div>
      </div>
      <div className="row medium">
        <div className="md:w-1/4">
          <span className="title block">Display 4</span>
        </div>
        <div className="md:w-3/4">
          <h4 className="display-4">Argon Dashboard</h4>
        </div>
      </div>
    </div>
  )
}

export default DisplayTitle
