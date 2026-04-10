const Tags = () => {
  const tags = [
    { label: 'Default', className: 'bg-gray-200 text-gray-800' },
    { label: 'Primary', className: 'bg-primary text-white' },
    { label: 'Info', className: 'bg-info text-white' },
    { label: 'Success', className: 'bg-success text-white' },
    { label: 'Danger', className: 'bg-danger text-white' },
    { label: 'Warning', className: 'bg-warning text-white' },
  ];

  const outlineTags = [
    { label: 'Default', className: 'border border-gray-400 text-gray-600' },
    { label: 'Primary', className: 'border border-primary text-primary' },
    { label: 'Info', className: 'border border-info text-info' },
    { label: 'Success', className: 'border border-success text-success' },
    { label: 'Danger', className: 'border border-danger text-danger' },
    { label: 'Warning', className: 'border border-warning text-warning' },
  ];

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Tags</h3>
        
        <div className="space-y-8">
          {/* Default Tags */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Default</h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${tag.className}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Outline Tags */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Outline</h4>
            <div className="flex flex-wrap gap-2">
              {outlineTags.map((tag, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${tag.className}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* Removable Tags */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Removable</h4>
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 4).map((tag, index) => (
                <span
                  key={index}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${tag.className}`}
                >
                  {tag.label}
                  <button className="ml-2 hover:opacity-75">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Tags with Icons */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">With Icons</h4>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success text-white">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Verified
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-danger text-white">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                Alert
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-info text-white">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
                Notification
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tags;
