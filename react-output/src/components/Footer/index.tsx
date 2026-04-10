const Footer = () => {
  return (
    <footer className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between">
          <div className="w-full md:w-6/12 px-4">
            <div className="text-sm text-gray-500 font-semibold py-1">
              © {new Date().getFullYear()}{' '}
              <a href="/" className="text-gray-500 hover:text-gray-700">
                Argon Dashboard
              </a>
            </div>
          </div>
          <div className="w-full md:w-6/12 px-4">
            <ul className="flex flex-wrap list-none md:justify-end justify-center">
              <li>
                <a href="/" className="text-gray-500 hover:text-gray-700 text-sm font-semibold block py-1 px-3">
                  About Us
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-500 hover:text-gray-700 text-sm font-semibold block py-1 px-3">
                  Blog
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-500 hover:text-gray-700 text-sm font-semibold block py-1 px-3">
                  MIT License
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
