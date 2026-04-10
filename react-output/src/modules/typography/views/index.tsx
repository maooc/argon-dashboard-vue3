const Typography = () => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-6">Typography</h3>
        
        <div className="space-y-8">
          {/* Headings */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Headings</h4>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-gray-900">h1. Bootstrap heading</h1>
              <h2 className="text-3xl font-bold text-gray-900">h2. Bootstrap heading</h2>
              <h3 className="text-2xl font-bold text-gray-900">h3. Bootstrap heading</h3>
              <h4 className="text-xl font-bold text-gray-900">h4. Bootstrap heading</h4>
              <h5 className="text-lg font-bold text-gray-900">h5. Bootstrap heading</h5>
              <h6 className="text-base font-bold text-gray-900">h6. Bootstrap heading</h6>
            </div>
          </div>

          {/* Display Headings */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Display Headings</h4>
            <div className="space-y-4">
              <h1 className="text-6xl font-light text-gray-900">Display 1</h1>
              <h1 className="text-5xl font-light text-gray-900">Display 2</h1>
              <h1 className="text-4xl font-light text-gray-900">Display 3</h1>
              <h1 className="text-3xl font-light text-gray-900">Display 4</h1>
            </div>
          </div>

          {/* Paragraphs */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Paragraphs</h4>
            <div className="space-y-4">
              <p className="text-base text-gray-700">
                This is a standard paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <p className="text-lg text-gray-700">
                This is a lead paragraph. It stands out more than regular paragraphs.
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <p className="text-sm text-gray-600">
                This is a small paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
          </div>

          {/* Inline Text Elements */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Inline Text Elements</h4>
            <div className="space-y-2">
              <p>You can use the mark tag to <mark className="bg-yellow-200 px-1">highlight</mark> text.</p>
              <p><del>This line of text is meant to be treated as deleted text.</del></p>
              <p><s>This line of text is meant to be treated as no longer accurate.</s></p>
              <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
              <p><u>This line of text will render as underlined</u></p>
              <p><small>This line of text is meant to be treated as fine print.</small></p>
              <p><strong>This line rendered as bold text.</strong></p>
              <p><em>This line rendered as italicized text.</em></p>
            </div>
          </div>

          {/* Blockquotes */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Blockquotes</h4>
            <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-700">
              <p className="mb-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
              <footer className="text-sm text-gray-500">
                — Someone famous in <cite title="Source Title">Source Title</cite>
              </footer>
            </blockquote>
          </div>

          {/* Lists */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Lists</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h5 className="font-medium mb-2">Unordered List</h5>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Consectetur adipiscing elit</li>
                  <li>Integer molestie lorem at massa</li>
                  <li>Facilisis in pretium nisl aliquet</li>
                  <li>Nulla volutpat aliquam velit</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium mb-2">Ordered List</h5>
                <ol className="list-decimal list-inside space-y-1 text-gray-700">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Consectetur adipiscing elit</li>
                  <li>Integer molestie lorem at massa</li>
                  <li>Facilisis in pretium nisl aliquet</li>
                  <li>Nulla volutpat aliquam velit</li>
                </ol>
              </div>
              <div>
                <h5 className="font-medium mb-2">Unstyled List</h5>
                <ul className="space-y-1 text-gray-700">
                  <li>Lorem ipsum dolor sit amet</li>
                  <li>Consectetur adipiscing elit</li>
                  <li>Integer molestie lorem at massa</li>
                  <li>Facilisis in pretium nisl aliquet</li>
                  <li>Nulla volutpat aliquam velit</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Description List */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase">Description List</h4>
            <dl className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-medium text-gray-900 sm:w-32">Description lists</dt>
                <dd className="text-gray-700">A description list is perfect for defining terms.</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-medium text-gray-900 sm:w-32">Euismod</dt>
                <dd className="text-gray-700">Vestibulum id ligula porta felis euismod semper eget lacinia odio sem nec elit.</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <dt className="font-medium text-gray-900 sm:w-32">Malesuada porta</dt>
                <dd className="text-gray-700">Etiam porta sem malesuada magna mollis euismod.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Typography;
