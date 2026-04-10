import React from 'react'
import { Row, Col, Card } from 'antd'

const Typography: React.FC = () => {
  return (
    <div className="typography-page">
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Headings</h3>}
          >
            <h1 className="text-5xl font-bold mb-4">h1. Heading</h1>
            <h2 className="text-4xl font-bold mb-4">h2. Heading</h2>
            <h3 className="text-3xl font-bold mb-4">h3. Heading</h3>
            <h4 className="text-2xl font-bold mb-4">h4. Heading</h4>
            <h5 className="text-xl font-bold mb-4">h5. Heading</h5>
            <h6 className="text-lg font-bold mb-0">h6. Heading</h6>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Display Titles</h3>}
          >
            <h1 className="text-6xl font-light mb-4">Display 1</h1>
            <h1 className="text-5xl font-light mb-4">Display 2</h1>
            <h1 className="text-4xl font-light mb-4">Display 3</h1>
            <h1 className="text-3xl font-light mb-0">Display 4</h1>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Paragraphs</h3>}
          >
            <p className="lead text-xl font-light text-gray-600 mb-4">
              This is a lead paragraph. It stands out from regular paragraphs.
            </p>
            <p className="mb-4">
              This is a regular paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Nullam felis leo, placerat nec velit eget, ullamcorper pulvinar nisi.
            </p>
            <p className="text-sm text-gray-600 mb-0">
              This is a small paragraph. Perfect for captions and helper text.
            </p>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Text Styles</h3>}
          >
            <p className="mb-2">
              <strong>Bold text</strong> for emphasis
            </p>
            <p className="mb-2">
              <em>Italic text</em> for style
            </p>
            <p className="mb-2">
              <u>Underlined text</u> for links
            </p>
            <p className="mb-2">
              <s>Strikethrough text</s> for removed content
            </p>
            <p className="mb-2">
              <mark className="bg-yellow-200 px-1">Highlighted text</mark>
            </p>
            <p className="mb-2 text-primary">Primary colored text</p>
            <p className="mb-2 text-success">Success colored text</p>
            <p className="mb-0 text-danger">Danger colored text</p>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Blockquotes</h3>}
          >
            <blockquote className="border-l-4 border-gray-300 pl-4 italic">
              <p className="text-lg mb-2">
                "The only way to do great work is to love what you do."
              </p>
              <footer className="text-gray-500 text-sm">
                — Steve Jobs, <cite title="Source Title">Stanford</cite>
              </footer>
            </blockquote>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Lists</h3>}
          >
            <Row gutter={24}>
              <Col span={12}>
                <h5 className="font-bold mb-2">Unordered</h5>
                <ul className="list-disc pl-5 mb-0">
                  <li>First item</li>
                  <li>Second item</li>
                  <li>Third item</li>
                </ul>
              </Col>
              <Col span={12}>
                <h5 className="font-bold mb-2">Ordered</h5>
                <ol className="list-decimal pl-5 mb-0">
                  <li>First item</li>
                  <li>Second item</li>
                  <li>Third item</li>
                </ol>
              </Col>
            </Row>
          </Card>
        </Col>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Specialized Titles</h3>}
          >
            <Row gutter={24}>
              <Col xs={24} md={8}>
                <h4 className="text-2xl font-bold mb-2 text-indigo-410">Colored Title</h4>
                <p className="text-gray-600 mb-4 md:mb-0">Use brand colors for section headers.</p>
              </Col>
              <Col xs={24} md={8}>
                <h4 className="text-2xl font-bold mb-2 uppercase tracking-wider">Uppercase</h4>
                <p className="text-gray-600 mb-4 md:mb-0">Great for section headers and labels.</p>
              </Col>
              <Col xs={24} md={8}>
                <h4 className="text-2xl font-light mb-2 italic">Light & Italic</h4>
                <p className="text-gray-600 mb-0">For elegant, sophisticated headings.</p>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Typography
