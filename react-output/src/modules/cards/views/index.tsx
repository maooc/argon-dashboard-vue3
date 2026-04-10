import AnalysisCard from './components/AnalysisCard';

const Cards = () => {
  return (
    <div className="w-full">
      <AnalysisCard />
      <div className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Card Title</h3>
            <p className="text-gray-600">
              This is a sample card component. You can add any content here.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Card Title</h3>
            <p className="text-gray-600">
              This is a sample card component. You can add any content here.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Card Title</h3>
            <p className="text-gray-600">
              This is a sample card component. You can add any content here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
