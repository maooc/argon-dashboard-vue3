import React, { useState } from 'react'
import { Card, Button, Form, Input } from 'antd'
import { MailOutlined } from '@ant-design/icons'
import Swal from 'sweetalert2'

const ForgotPasswordForm: React.FC = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = async () => {
    await Swal.fire({
      title: 'Success!',
      text: 'Password reset link has been sent to your email.',
      icon: 'success',
      confirmButtonText: 'OK',
    })
  }

  return (
    <div className="w-full">
      <Card className="bg-secondary text-center pb-6">
        <div className="content-center items-center w-full lg:p-6">
          <div className="mb-4 mt-2 text-center">
            <p className="text-lg text-gray-600 mb-6">
              You will receive a verification link to reset your password.
            </p>
          </div>
          <Form className="authentication-form">
            <Form.Item className="warning-input mb-6 rounded-md" name="email">
              <div className="relative">
                <div className="z-10 absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailOutlined className="text-gray-210" />
                </div>
                <Input
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  size="large"
                />
              </div>
            </Form.Item>
          </Form>
          <Button type="primary" onClick={handleSubmit} size="large">
            Send reset link
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default ForgotPasswordForm
