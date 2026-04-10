import React from 'react'
import { Card, Row, Col, Button, Divider } from 'antd'
import { CodeOutlined, EditOutlined, CloudOutlined } from '@ant-design/icons'
import AnalysisCard from './components/AnalysisCard'
import ListGroupCard from './components/ListGroupCard'
import ProfileCard from './components/ProfileCard'
import ContactCard from './components/ContactCard'
import TeamMemberCard from './components/TeamMemberCard'
import ImageFillCard from './components/ImageFillCard'
import QuoteCard from './components/QuoteCard'
import SimpleCard from './components/SimpleCard'

const Cards: React.FC = () => {
  return (
    <div className="w-full">
      <div className="w-full">
        <AnalysisCard />
      </div>

      <div className="mx-auto mt-7 pb-6">
        <div className="grid lg:grid-cols-12 md:grid-cols-4 sm:grid-cols-4 gap-7">
          <div className="col-span-4">
            <ListGroupCard />

            <div className="mt-7">
              <Card className="border-white">
                <div className="card-header py-2">
                  <h3>Card title</h3>
                </div>
                <p className="break-normal text-slate-500 py-2">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis non dolore est
                  fuga nobis ipsum illum eligendi nemo iure repellat, soluta, optio minus ut
                  reiciendis voluptates enim impedit veritatis officiis.
                </p>
                <div className="pt-3">
                  <Button type="primary">Go somewhere</Button>
                </div>
              </Card>
            </div>

            <div className="mt-7">
              <ProfileCard
                avatarImg="https://joeschmoe.io/api/v1/tywin"
                backgroundImg="https://picsum.photos/400/200?random=1"
                name="Tywin Lannister"
                age={67}
                location="The Castle of Trujillo, Spain"
                friends={22}
                photos={10}
                comments={89}
              />
            </div>
          </div>

          <div className="col-span-4">
            <SimpleCard>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis non dolore est fuga
              nobis ipsum illum eligendi nemo iure repellat, soluta, optio minus ut reiciendis
              voluptates enim impedit veritatis officiis.
            </SimpleCard>

            <div className="mt-7">
              <ContactCard
                imgSrc="https://joeschmoe.io/api/v1/john"
                name="John Snow"
                description="King of the north"
                status="Active"
              />
            </div>

            <div className="mt-7">
              <TeamMemberCard
                imgSrc="https://joeschmoe.io/api/v1/tyrion"
                name="Tyrion Lannister"
                description="Hand of The King"
              />
            </div>

            <div className="mt-7">
              <Card className="border-slate-100" bodyStyle={{ padding: '0px' }}>
                <img alt="..." src="https://picsum.photos/400/250?random=2" className="w-full" />
                <div className="px-6 pt-4 pb-8">
                  <div className="text-xl font-semibold pt-2 pb-1 text-primary-dark">
                    Get started with Argon
                  </div>
                  <div className="font-normal text-80 text-muted">
                    by John Snow on Oct 29th at 10:23 AM
                  </div>
                  <p className="text-muted py-5">
                    Argon is a great free UI package based on Bootstrap 4 that includes the most
                    important components and features.
                  </p>
                  <a href="#!" className="">
                    <span className="text-indigo-410 hover:text-primary text-sm font-semibold">
                      View article
                    </span>
                  </a>
                </div>
              </Card>
            </div>

            <div className="mt-7">
              <QuoteCard>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a
                ante.
              </QuoteCard>
            </div>
          </div>

          <div className="col-span-4">
            <Card
              className="text-center bg-gradient-to-r from-green-500 to-teal-500"
              title={<h3 className="font-semibold text-white py-4">BRAVO PACK</h3>}
            >
              <div className="flex flex-col items-center p-6">
                <div className="text-white text-2.75 font-semibold">$49</div>
                <span className="text-white">per application</span>

                <div className="w-full my-4">
                  <div className="flex items-center h-12">
                    <div className="w-6 h-6 rounded-full text-slate-500 bg-white flex items-center justify-center mr-3">
                      <CodeOutlined className="text-xs" />
                    </div>
                    <span className="text-sm text-white">Complete documentation</span>
                  </div>
                  <div className="flex items-center h-12">
                    <div className="w-6 h-6 rounded-full text-slate-500 bg-white flex items-center justify-center mr-3">
                      <EditOutlined className="text-xs" />
                    </div>
                    <span className="text-sm text-white">Working materials in Sketch</span>
                  </div>
                  <div className="flex items-center h-12">
                    <div className="w-6 h-6 rounded-full text-slate-500 bg-white flex items-center justify-center mr-3">
                      <CloudOutlined className="text-xs" />
                    </div>
                    <span className="text-sm text-white">2GB cloud storage</span>
                  </div>
                </div>
                <Button type="primary" className="font-semibold">
                  Start free trial
                </Button>
              </div>
              <Divider className="border-green-300 my-5" />
              <a className="text-white text-base font-normal hover:text-slate-200 pb-5 block">
                Request a demo
              </a>
            </Card>

            <div className="mt-7">
              <Card
                title={
                  <div className="flex justify-between py-2">
                    <h3>Card title</h3>
                    <Button size="small">Action</Button>
                  </div>
                }
                className="border-white"
              >
                <p className="break-normal text-slate-500 py-2">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Facilis non dolore est
                  fuga nobis ipsum illum eligendi nemo iure repellat, soluta, optio minus ut
                  reiciendis voluptates enim impedit veritatis officiis.
                </p>
                <div className="pt-3">
                  <Button type="primary">Go somewhere</Button>
                </div>
              </Card>
            </div>

            <div className="mt-7">
              <ImageFillCard imgSrc="https://picsum.photos/400/300?random=3" updateTime={3}>
                This is a wider card with supporting text below as a natural lead-in to additional
                content. This content is a little bit longer.
              </ImageFillCard>
            </div>

            <div className="mt-7">
              <Card
                className="text-center border-white"
                title={<h4 className="font-semibold text-indigo-410 py-4">BRAVO PACK</h4>}
              >
                <div className="flex flex-col items-center p-6">
                  <div className="text-normal text-2.75 font-semibold">$49</div>
                  <span className="text-muted font-normal">per application</span>

                  <div className="w-full my-4">
                    <div className="flex items-center h-12">
                      <div className="w-6 h-6 rounded-full text-white bg-gradient-to-l from-indigo-500 to-indigo-410 flex items-center justify-center mr-3">
                        <CodeOutlined className="text-xs" />
                      </div>
                      <span className="text-sm font-normal text-muted">Complete documentation</span>
                    </div>
                    <div className="flex items-center h-12">
                      <div className="w-6 h-6 rounded-full text-white bg-gradient-to-l from-indigo-500 to-indigo-410 flex items-center justify-center mr-3">
                        <EditOutlined className="text-xs" />
                      </div>
                      <span className="text-sm font-normal text-muted">Working materials in Sketch</span>
                    </div>
                    <div className="flex items-center h-12">
                      <div className="w-6 h-6 rounded-full text-white bg-gradient-to-l from-indigo-500 to-indigo-410 flex items-center justify-center mr-3">
                        <CloudOutlined className="text-xs" />
                      </div>
                      <span className="text-sm font-normal text-muted">2GB cloud storage</span>
                    </div>
                  </div>
                  <Button type="primary" className="font-semibold">
                    Start free trial
                  </Button>
                </div>
                <Divider className="my-5" />
                <a className="text-muted hover:text-muted font-normal text-base pb-5 block">
                  Request a demo
                </a>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cards
