import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Card, Button, Form, Input, Checkbox } from 'antd'
import { MailOutlined, LockOutlined } from '@ant-design/icons'
import useStore from 'store'
import { ILogin } from '../../store/types'

interface LoginFormProps {
  description?: string
  email?: string
  password?: string
}

const LoginForm: React.FC<LoginFormProps> = ({ description = '', email = '', password = '' }) => {
  const store = useStore()
  const [formData, setFormData] = useState<ILogin>({ email, password })

  const isAuthenticated = store.auth.isAuthenticated

  const handleLoginClick = async () => {
    try {
      if (!isAuthenticated) {
        store.auth.actLogin(formData)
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
            <small className="text-90">Sign in with</small>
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
            <Form.Item className="warning-input mb-4 rounded-md" name="email">
              <div className="relative">
                <div className="z-10 absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <div className="w-5 h-5">
                    <MailOutlined className="text-gray-210" />
                  </div>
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
                  <div className="w-5 h-5">
                    <LockOutlined className="text-gray-210" />
                  </div>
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
              <Checkbox className="text-muted font-normal">Remember me</Checkbox>
            </Form.Item>
          </Form>
          <Button type="primary" onClick={handleLoginClick} size="large">
            Sign in
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default LoginForm
