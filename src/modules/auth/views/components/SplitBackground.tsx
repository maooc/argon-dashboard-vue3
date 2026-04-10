import React from 'react'

const SplitBackground: React.FC = () => {
  return (
    <div className="absolute pointer-events-none overflow-hidden w-full top-auto bottom-0 inset-x-0">
      <svg x="0" y="0" viewBox="0 0 2560 100" preserveAspectRatio="none" version="1.1">
        <polygon className="fill-default" points="2560 0 2560 100 0 100" />
      </svg>
    </div>
  )
}

export default SplitBackground
