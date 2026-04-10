import React from 'react'
import { NavLink } from 'react-router-dom'
import { Button, Result } from 'antd'
import { HomeOutlined } from '@ant-design/icons'

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-20">
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={
          <NavLink to="/">
            <Button type="primary" icon={<HomeOutlined />}>
              Back Home
            </Button>
          </NavLink>
        }
      />
    </div>
  )
}

export default NotFound
