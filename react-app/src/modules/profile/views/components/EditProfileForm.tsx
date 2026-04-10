import React from 'react'
import { Card, Form, Input, Button, Upload } from 'antd'
import { UserOutlined, MailOutlined, LockOutlined } from '@ant-design/icons'

const EditProfileForm: React.FC = () => {
  const [userForm] = Form.useForm()
  const [passForm] = Form.useForm()

  const onUserSubmit = (values: any) => {
    console.log('User info:', values)
  }

  const onPassSubmit = (values: any) => {
    console.log('Password changed:', values)
  }

  return (
    <div className="w-full">
      <Card className="items-center border-white">
        <div className="flex justify-between py-2 mb-4">
          <h3 className="text-lg font-semibold">Edit Profile</h3>
          <Button type="primary" size="small" className="text-sky-700">
            Settings
          </Button>
        </div>

        <div className="user-info">
          <h6 className="text-xs text-gray-400 py-1 -tracking-tighter uppercase mb-6 leading-6">
            USER INFORMATION
          </h6>
          <div className="lg:pl-6">
            <Form form={userForm} layout="vertical" onFinish={onUserSubmit}>
              <Form.Item name="name" label="Name">
                <Input placeholder="Admin" prefix={<UserOutlined />} />
              </Form.Item>
              <Form.Item name="email" label="Email">
                <Input placeholder="admin@argon.com" prefix={<MailOutlined />} />
              </Form.Item>
              <Form.Item name="photo" label="Profile photo">
                <Upload>
                  <Input placeholder="demo.png" readOnly addonAfter="Browse" />
                </Upload>
              </Form.Item>
              <div className="flex justify-center mt-8">
                <Button type="primary" htmlType="submit" className="bg-success-500 border-success-500">
                  Save
                </Button>
              </div>
            </Form>
          </div>
        </div>

        <hr className="my-6 border-gray-200" />

        <div className="pass-info">
          <h6 className="text-xs text-gray-400 py-1 -tracking-tighter uppercase mb-6 leading-6">
            PASSWORD
          </h6>
          <div className="lg:pl-6">
            <Form form={passForm} layout="vertical" onFinish={onPassSubmit}>
              <Form.Item name="oldPassword" label="Current Password">
                <Input.Password placeholder="Current Password" prefix={<LockOutlined />} />
              </Form.Item>
              <Form.Item name="newPassword" label="New Password">
                <Input.Password placeholder="New Password" prefix={<LockOutlined />} />
              </Form.Item>
              <Form.Item name="confirmPassword" label="Confirm New Password">
                <Input.Password placeholder="Confirm New Password" prefix={<LockOutlined />} />
              </Form.Item>
              <div className="flex justify-center mt-8">
                <Button type="primary" htmlType="submit" className="bg-success-500 border-success-500">
                  Change password
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default EditProfileForm
