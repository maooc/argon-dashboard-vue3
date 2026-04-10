import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, Form, Input, Button, Checkbox } from 'antd'
import { MailOutlined, LockOutlined, UserOutlined } from '@ant-design/icons'
import { useAuthStore } from 'modules/auth/store'
import githubLogo from '@/assets/images/github.png'
import googleLogo from '@/assets/images/google.png'

const Register: React.FC = () => {
  const { actLogin } = useAuthStore()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const handleSubmit = () => {
    actLogin({ email: formData.email, password: formData.password })
  }

  return (
    <div>
      <div className="relative w-full bg-gradient-to-r from-indigo-410 to-indigo-450 py-24 lg:py-32 lg:pt-40">
        <div className="container xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75">
          <div className="text-center mb-12">
            <h1 className="text-white text-3.3 font-bold">Create an Account</h1>
          </div>
        </div>
      </div>
      <div className="container relative xl:max-w-5.75xl lg:max-w-4.5xl md:max-w-2.625xl sm:max-w-0.25xl w-full mx-auto px-3.75 pb-12">
        <div className="relative lg:max-w-5/12 md:max-w-7/12 w-full mx-auto md:px-2 -mt-32">
          <Card className="bg-secondary text-center pb-6">
            <div className="text-muted text-center mt-2 mb-4">
              <small className="text-90">Sign up with</small>
            </div>
            <div className="pb-6 flex flex-nowrap text-center justify-center gap-2">
              <Button className="bg-white border-white flex items-center">
                <img src={githubLogo} alt="" className="h-4 w-4" />
                <span className="pl-4 text-indigo-410">Github</span>
              </Button>
              <Button className="bg-white border-white flex items-center">
                <img src={googleLogo} alt="" className="h-4 w-4" />
                <span className="pl-4 text-indigo-410">Google</span>
              </Button>
            </div>
            <div className="content-center items-center w-full lg:p-6">
              <div className="mb-4 mt-2 text-center">
                <small className="block w-full text-12.8 mb-6 text-muted">Or sign up with credentials</small>
              </div>
              <Form onFinish={handleSubmit} layout="vertical">
                <Form.Item className="mb-4">
                  <Input
                    prefix={<UserOutlined className="text-gray-210" />}
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-md"
                  />
                </Form.Item>
                <Form.Item className="mb-4">
                  <Input
                    prefix={<MailOutlined className="text-gray-210" />}
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-md"
                  />
                </Form.Item>
                <Form.Item className="mb-6">
                  <Input.Password
                    prefix={<LockOutlined className="text-gray-210" />}
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="rounded-md"
                  />
                </Form.Item>
                <Form.Item className="mb-4">
                  <Checkbox className="text-muted font-normal">I agree to the Privacy Policy</Checkbox>
                </Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Create Account
                </Button>
              </Form>
            </div>
          </Card>
          <div className="flex pt-8">
            <div className="text-sm ml-auto">
              <Link to="/login" className="text-light text-90 font-normal hover:text-[#b1bbc4]">
                Already have an account? Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
