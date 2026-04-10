interface BreadCrumbProps {
  parentPath: string;
  title: string;
}

const BreadCrumb = ({ parentPath, title }: BreadCrumbProps) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <span className="text-sm font-medium text-gray-300">
            {parentPath}
          </span>
        </li>
        <li>
          <div className="flex items-center">
            <svg className="w-3 h-3 text-gray-300 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
            </svg>
            <span className="ml-1 text-sm font-medium text-white md:ml-2 capitalize">
              {title}
            </span>
          </div>
        </li>
      </ol>
    </nav>
  );
};

export default BreadCrumb;
