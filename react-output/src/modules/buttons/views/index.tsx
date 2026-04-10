const Buttons = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Buttons</h3>
        
        <div className="space-y-8">
          {/* Default Buttons */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Default</h4>
            <div className="flex flex-wrap gap-2">
              <button className="bg-indigo-410 text-white px-4 py-2 rounded hover:bg-indigo-500 transition-colors">
                Default
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                Primary
              </button>
              <button className="bg-info text-white px-4 py-2 rounded hover:bg-blue-400 transition-colors">
                Info
              </button>
              <button className="bg-success text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
                Success
              </button>
              <button className="bg-danger text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
                Danger
              </button>
              <button className="bg-warning text-white px-4 py-2 rounded hover:bg-yellow-600 transition-colors">
                Warning
              </button>
            </div>
          </div>

          {/* Outline Buttons */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Outline</h4>
            <div className="flex flex-wrap gap-2">
              <button className="border border-indigo-410 text-indigo-410 px-4 py-2 rounded hover:bg-indigo-410 hover:text-white transition-colors">
                Default
              </button>
              <button className="border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white transition-colors">
                Primary
              </button>
              <button className="border border-info text-info px-4 py-2 rounded hover:bg-info hover:text-white transition-colors">
                Info
              </button>
              <button className="border border-success text-success px-4 py-2 rounded hover:bg-success hover:text-white transition-colors">
                Success
              </button>
              <button className="border border-danger text-danger px-4 py-2 rounded hover:bg-danger hover:text-white transition-colors">
                Danger
              </button>
              <button className="border border-warning text-warning px-4 py-2 rounded hover:bg-warning hover:text-white transition-colors">
                Warning
              </button>
            </div>
          </div>

          {/* Sizes */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Sizes</h4>
            <div className="flex flex-wrap items-center gap-2">
              <button className="bg-indigo-410 text-white px-2 py-1 text-xs rounded hover:bg-indigo-500 transition-colors">
                Small
              </button>
              <button className="bg-indigo-410 text-white px-4 py-2 text-sm rounded hover:bg-indigo-500 transition-colors">
                Default
              </button>
              <button className="bg-indigo-410 text-white px-6 py-3 text-base rounded hover:bg-indigo-500 transition-colors">
                Large
              </button>
            </div>
          </div>

          {/* Group Buttons */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Button Group</h4>
            <div className="inline-flex rounded-md shadow-sm" role="group">
              <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 hover:text-indigo-410 focus:z-10 focus:ring-2 focus:ring-indigo-410 focus:text-indigo-410">
                Left
              </button>
              <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-indigo-410 focus:z-10 focus:ring-2 focus:ring-indigo-410 focus:text-indigo-410">
                Middle
              </button>
              <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100 hover:text-indigo-410 focus:z-10 focus:ring-2 focus:ring-indigo-410 focus:text-indigo-410">
                Right
              </button>
            </div>
          </div>

          {/* Social Buttons */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Social</h4>
            <div className="flex flex-wrap gap-2">
              <button className="bg-[#3b5998] text-white px-4 py-2 rounded hover:opacity-90 transition-opacity flex items-center gap-2">
                <span>Facebook</span>
              </button>
              <button className="bg-[#1da1f2] text-white px-4 py-2 rounded hover:opacity-90 transition-opacity flex items-center gap-2">
                <span>Twitter</span>
              </button>
              <button className="bg-[#dd4b39] text-white px-4 py-2 rounded hover:opacity-90 transition-opacity flex items-center gap-2">
                <span>Google</span>
              </button>
              <button className="bg-[#0077b5] text-white px-4 py-2 rounded hover:opacity-90 transition-opacity flex items-center gap-2">
                <span>LinkedIn</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buttons;
