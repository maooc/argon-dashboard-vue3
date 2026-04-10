const Grid = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Grid System</h3>
        
        <div className="space-y-8">
          {/* Equal Width */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Equal Width</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">1 of 2</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">2 of 2</div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">1 of 3</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">2 of 3</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">3 of 3</div>
            </div>
          </div>

          {/* One Column Width */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">One Column Width</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">1 of 3</div>
              <div className="col-span-2 bg-indigo-200 p-4 rounded text-center text-indigo-800">2 of 3 (wider)</div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="col-span-2 bg-indigo-200 p-4 rounded text-center text-indigo-800">1 of 3 (wider)</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">2 of 3</div>
            </div>
          </div>

          {/* Variable Width */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Variable Width</h4>
            <div className="flex gap-4">
              <div className="flex-none bg-indigo-100 p-4 rounded text-center text-indigo-800">Auto</div>
              <div className="flex-1 bg-indigo-200 p-4 rounded text-center text-indigo-800">Fill</div>
              <div className="flex-none bg-indigo-100 p-4 rounded text-center text-indigo-800">Auto</div>
            </div>
          </div>

          {/* Multi Row */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Multi Row</h4>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">1</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">2</div>
              <div className="col-span-2 bg-indigo-200 p-4 rounded text-center text-indigo-800">3 (span 2)</div>
              <div className="col-span-2 bg-indigo-200 p-4 rounded text-center text-indigo-800">4 (span 2)</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">5</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">6</div>
            </div>
          </div>

          {/* Mix and Match */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Mix and Match</h4>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-8 bg-indigo-100 p-4 rounded text-center text-indigo-800">
                col-span-12 md:col-span-8
              </div>
              <div className="col-span-6 md:col-span-4 bg-indigo-200 p-4 rounded text-center text-indigo-800">
                col-span-6 md:col-span-4
              </div>
            </div>
            <div className="grid grid-cols-12 gap-4 mt-4">
              <div className="col-span-6 md:col-span-4 bg-indigo-100 p-4 rounded text-center text-indigo-800">
                col-span-6 md:col-span-4
              </div>
              <div className="col-span-6 md:col-span-4 bg-indigo-200 p-4 rounded text-center text-indigo-800">
                col-span-6 md:col-span-4
              </div>
              <div className="col-span-6 md:col-span-4 bg-indigo-100 p-4 rounded text-center text-indigo-800">
                col-span-6 md:col-span-4
              </div>
            </div>
          </div>

          {/* Responsive Grid */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Responsive</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">1</div>
              <div className="bg-indigo-200 p-4 rounded text-center text-indigo-800">2</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">3</div>
              <div className="bg-indigo-200 p-4 rounded text-center text-indigo-800">4</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">5</div>
              <div className="bg-indigo-200 p-4 rounded text-center text-indigo-800">6</div>
              <div className="bg-indigo-100 p-4 rounded text-center text-indigo-800">7</div>
              <div className="bg-indigo-200 p-4 rounded text-center text-indigo-800">8</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grid;
