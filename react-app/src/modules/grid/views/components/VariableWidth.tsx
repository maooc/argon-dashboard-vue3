import React from 'react'

const VariableWidth: React.FC = () => {
  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-7 text-center items-center my-3">
        <div className="grid-items flex-auto">1 of 3</div>
        <div className="grid-items w-32">Variable width content</div>
        <div className="grid-items flex-auto">3 of 3</div>
      </div>
      <div className="flex flex-wrap gap-7 text-center items-center my-3">
        <div className="grid-items flex-auto">1 of 3</div>
        <div className="grid-items flex-auto">Variable width content</div>
        <div className="grid-items flex-auto">3 of 3</div>
      </div>
    </div>
  )
}

export default VariableWidth
