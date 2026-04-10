import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Form, Input, Button } from 'antd'
import { MailOutlined } from '@ant-design/icons'

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = () => {
    console.log('Reset password for:', email)
  }

  return (
    <div>
      <div className="relative w-full bg-gradient-to-r from-indigo-410 to-indigo-450 py-24 lg:py-32 lg:pt-40">
        <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75">
          <div className="text-center mb-12">
            <h1 className="text-white text-3.3 font-bold">Reset Password</h1>
          </div>
        </div>
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75 pb-12">
        <div className="relative lg:max-w-5/12 md:max-w-7/12 w-full mx-auto md:px-2 -mt-32">
          <Card className="bg-secondary text-center pb-6">
            <div className="content-center items-center w-full lg:p-6">
              <div className="mb-4 mt-2 text-center">
                <small className="block w-full text-12.8 mb-6 text-muted">
                  Enter your email address and we'll send you a link to reset your password.
                </small>
              </div>
              <Form onFinish={handleSubmit} layout="vertical">
                <Form.Item className="mb-6">
                  <Input
                    prefix={<MailOutlined className="text-gray-210" />}
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-md"
                  />
                </Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Reset Password
                </Button>
              </Form>
            </div>
          </Card>
          <div className="flex pt-8">
            <div className="text-sm ml-auto">
              <Link to="/login" className="text-light text-90 font-normal hover:text-[#b1bbc4]">
                Back to login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
