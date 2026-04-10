import React, { useState } from 'react'
import { Card, Form, Input, Button, Checkbox } from 'antd'
import { MailOutlined, LockOutlined } from '@ant-design/icons'
import { useAuthStore } from 'modules/auth/store'
import githubLogo from '@/assets/images/github.png'
import googleLogo from '@/assets/images/google.png'

interface LoginFormProps {
  email?: string
  password?: string
  description?: string
}

const LoginForm: React.FC<LoginFormProps> = ({ email = '', password = '', description = '' }) => {
  const { actLogin } = useAuthStore()
  const [formData, setFormData] = useState({ email, password })

  const handleSubmit = () => {
    actLogin({ email: formData.email, password: formData.password })
  }

  return (
    <div className="w-full">
      <Card className="bg-secondary text-center pb-6">
        <div className="text-muted text-center mt-2 mb-4">
          <small className="text-90">Sign in with</small>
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
            <small className="block w-full text-12.8 mb-6 text-muted">{description}</small>
          </div>
          <Form onFinish={handleSubmit} layout="vertical">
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
              <Checkbox className="text-muted font-normal">Remember me</Checkbox>
            </Form.Item>
            <Button type="primary" htmlType="submit" block>
              Sign in
            </Button>
          </Form>
        </div>
      </Card>
    </div>
  )
}

export default LoginForm
