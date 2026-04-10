import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-3.75 md:px-7.25 bg-white border-t border-cyan-30">
      <div className="flex flex-wrap items-center justify-between">
        <div className="text-sm text-muted">
          © {new Date().getFullYear()} Argon Dashboard React by{' '}
          <a href="https://www.creative-tim.com" className="text-primary hover:text-primary-dark">
            Creative Tim
          </a>
        </div>
        <div className="text-sm text-muted">
          Made with ❤️ for a better web
        </div>
      </div>
    </footer>
  )
}

export default Footer
