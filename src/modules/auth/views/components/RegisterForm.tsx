import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Card, Button, Form, Input, Checkbox } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'
import useStore from 'store'

interface RegisterFormProps {
  description?: string
}

const RegisterForm: React.FC<RegisterFormProps> = ({ description = '' }) => {
  const store = useStore()
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  const isAuthenticated = store.auth.isAuthenticated

  const handleRegisterClick = async () => {
    try {
      if (!isAuthenticated) {
        store.auth.actLogin({ email: formData.email, password: formData.password })
      }
    } catch (e) {
      console.log('err::: ', e)
    }
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="w-full">
      <Card className="bg-secondary text-center pb-6">
        <div slot="header">
          <div className="text-muted text-center mt-2 mb-4">
            <small className="text-90">Sign up with</small>
          </div>
          <div className="pb-6 flex flex-nowrap text-center justify-center gap-4">
            <Button className="bg-white border-white" href="#">
              <img src="/src/assets/images/github.png" alt="" className="h-4 w-4 inline" />
              <span className="pl-4 text-indigo-410">Github</span>
            </Button>
            <Button className="bg-white border-white" href="#">
              <img src="/src/assets/images/google.png" alt="" className="h-4 w-4 inline" />
              <span className="pl-4 text-indigo-410">Google</span>
            </Button>
          </div>
        </div>
        <div className="content-center items-center w-full lg:p-6">
          <div className="mb-4 mt-2 text-center">
            <small className="block w-full text-12.8 mb-6 text-muted">{description}</small>
          </div>
          <Form className="authentication-form">
            <Form.Item className="mb-4 rounded-md" name="name">
              <div className="relative">
                <div className="z-10 absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserOutlined className="text-gray-210" />
                </div>
                <Input
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="pl-10"
                  size="large"
                />
              </div>
            </Form.Item>
            <Form.Item className="warning-input mb-4 rounded-md" name="email">
              <div className="relative">
                <div className="z-10 absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailOutlined className="text-gray-210" />
                </div>
                <Input
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="pl-10"
                  size="large"
                />
              </div>
            </Form.Item>
            <Form.Item className="mb-6 rounded-md" name="password">
              <div className="relative">
                <div className="z-10 absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockOutlined className="text-gray-210" />
                </div>
                <Input.Password
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="pl-10"
                  size="large"
                />
              </div>
            </Form.Item>
            <Form.Item className="mb-4">
              <Checkbox className="text-muted font-normal">
                I agree to the{' '}
                <a href="#!" className="text-primary">
                  terms and conditions
                </a>
              </Checkbox>
            </Form.Item>
          </Form>
          <Button type="primary" onClick={handleRegisterClick} size="large">
            Create account
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default RegisterForm
