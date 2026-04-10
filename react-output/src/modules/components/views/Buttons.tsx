const Buttons = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Buttons</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3">Default</h4>
            <div className="flex flex-wrap gap-2">
              <button className="bg-indigo-410 text-white px-4 py-2 rounded hover:bg-indigo-500">
                Default
              </button>
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700">
                Primary
              </button>
              <button className="bg-info text-white px-4 py-2 rounded hover:bg-blue-400">
                Info
              </button>
              <button className="bg-success text-white px-4 py-2 rounded hover:bg-green-600">
                Success
              </button>
              <button className="bg-danger text-white px-4 py-2 rounded hover:bg-red-600">
                Danger
              </button>
              <button className="bg-warning text-white px-4 py-2 rounded hover:bg-yellow-600">
                Warning
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3">Outline</h4>
            <div className="flex flex-wrap gap-2">
              <button className="border border-indigo-410 text-indigo-410 px-4 py-2 rounded hover:bg-indigo-410 hover:text-white">
                Default
              </button>
              <button className="border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white">
                Primary
              </button>
              <button className="border border-info text-info px-4 py-2 rounded hover:bg-info hover:text-white">
                Info
              </button>
              <button className="border border-success text-success px-4 py-2 rounded hover:bg-success hover:text-white">
                Success
              </button>
              <button className="border border-danger text-danger px-4 py-2 rounded hover:bg-danger hover:text-white">
                Danger
              </button>
              <button className="border border-warning text-warning px-4 py-2 rounded hover:bg-warning hover:text-white">
                Warning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Buttons;
