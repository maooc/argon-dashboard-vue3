import React, { useState } from 'react'
import { Row, Col, Card, Alert, Button, Modal, notification, Space } from 'antd'
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons'
import Swal from 'sweetalert2'

const Notifications: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [warningModalVisible, setWarningModalVisible] = useState(false)
  const [api, contextHolder] = notification.useNotification()

  const openNotification = (type: 'success' | 'info' | 'warning' | 'error') => {
    const icons = {
      success: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      info: <InfoCircleOutlined style={{ color: '#1890ff' }} />,
      warning: <WarningOutlined style={{ color: '#faad14' }} />,
      error: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
    }

    api[type]({
      message: `${type.charAt(0).toUpperCase() + type.slice(1)} Notification`,
      description: 'This is the content of the notification. It supports multiple lines of text.',
      icon: icons[type],
      placement: 'topRight',
    })
  }

  const showSweetAlert = (type: 'success' | 'error' | 'warning' | 'info' | 'question') => {
    Swal.fire({
      title: `${type.charAt(0).toUpperCase() + type.slice(1)}!`,
      text: 'This is a sweet alert message!',
      icon: type,
      confirmButtonText: 'OK',
      confirmButtonColor: '#5e72e4',
    })
  }

  const showToastWithTimer = () => {
    let timerInterval: ReturnType<typeof setInterval>
    Swal.fire({
      title: 'Auto close alert!',
      html: 'I will close in <b></b> milliseconds.',
      timer: 2000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading()
        const b = Swal.getHtmlContainer()?.querySelector('b')
        if (b) {
          timerInterval = setInterval(() => {
            b.textContent = String(Swal.getTimerLeft())
          }, 100)
        }
      },
      willClose: () => {
        clearInterval(timerInterval)
      }
    }).then((result) => {
      if (result.dismiss === Swal.DismissReason.timer) {
        console.log('I was closed by the timer')
      }
    })
  }

  return (
    <div className="notifications-page">
      {contextHolder}
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Alerts</h3>}
          >
            <div className="space-y-4">
              <Alert
                message="Primary Alert"
                description="This is a primary alert — check it out!"
                type="info"
                showIcon
                closable
              />
              <Alert
                message="Success Alert"
                description="This is a success alert — check it out!"
                type="success"
                showIcon
                closable
              />
              <Alert
                message="Warning Alert"
                description="This is a warning alert — check it out!"
                type="warning"
                showIcon
                closable
              />
              <Alert
                message="Danger Alert"
                description="This is an error alert — check it out!"
                type="error"
                showIcon
                closable
              />
              <Alert
                message="Simple Alert"
                type="info"
                showIcon
                banner
              />
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Modals</h3>}
          >
            <Space direction="vertical" size="middle" className="w-full">
              <Button type="primary" onClick={() => setModalVisible(true)} block>
                Open Default Modal
              </Button>
              <Button type="primary" danger onClick={() => setWarningModalVisible(true)} block>
                Open Warning Modal
              </Button>
            </Space>

            <Modal
              title="Modal Title"
              open={modalVisible}
              onOk={() => setModalVisible(false)}
              onCancel={() => setModalVisible(false)}
              okText="Confirm"
              cancelText="Cancel"
            >
              <p>Some contents...</p>
              <p>Some contents...</p>
              <p>Some contents...</p>
            </Modal>

            <Modal
              title="Warning"
              open={warningModalVisible}
              onOk={() => setWarningModalVisible(false)}
              onCancel={() => setWarningModalVisible(false)}
              okText="Yes, delete it"
              okButtonProps={{ danger: true }}
              cancelText="Cancel"
            >
              <div className="text-center py-4">
                <WarningOutlined className="text-6xl text-yellow-500 mb-4" />
                <h4 className="text-lg font-bold mb-2">Are you sure?</h4>
                <p className="text-gray-500 mb-0">
                  You won't be able to revert this operation!
                </p>
              </div>
            </Modal>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Toast Notifications</h3>}
          >
            <Space direction="vertical" size="middle" className="w-full">
              <Button
                onClick={() => openNotification('success')}
                block
                style={{ backgroundColor: '#52c41a', borderColor: '#52c41a', color: 'white' }}
              >
                <CheckCircleOutlined /> Success Notification
              </Button>
              <Button
                onClick={() => openNotification('info')}
                block
                type="primary"
              >
                <InfoCircleOutlined /> Info Notification
              </Button>
              <Button
                onClick={() => openNotification('warning')}
                block
                style={{ backgroundColor: '#faad14', borderColor: '#faad14', color: 'white' }}
              >
                <WarningOutlined /> Warning Notification
              </Button>
              <Button
                onClick={() => openNotification('error')}
                block
                danger
              >
                <CloseCircleOutlined /> Error Notification
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24}>
          <Card
            className="shadow-lg border-0"
            title={<h3 className="text-lg font-bold mb-0">Sweet Alert 2</h3>}
          >
            <Row gutter={[16, 16]}>
              <Col xs={12} md={4}>
                <Button
                  onClick={() => showSweetAlert('success')}
                  block
                  style={{ backgroundColor: '#52c41a', borderColor: '#52c41a', color: 'white' }}
                >
                  Success
                </Button>
              </Col>
              <Col xs={12} md={4}>
                <Button onClick={() => showSweetAlert('info')} block type="primary">
                  Info
                </Button>
              </Col>
              <Col xs={12} md={4}>
                <Button
                  onClick={() => showSweetAlert('warning')}
                  block
                  style={{ backgroundColor: '#faad14', borderColor: '#faad14', color: 'white' }}
                >
                  Warning
                </Button>
              </Col>
              <Col xs={12} md={4}>
                <Button onClick={() => showSweetAlert('error')} block danger>
                  Error
                </Button>
              </Col>
              <Col xs={12} md={4}>
                <Button onClick={() => showSweetAlert('question')} block>
                  Question
                </Button>
              </Col>
              <Col xs={12} md={4}>
                <Button onClick={showToastWithTimer} block type="primary">
                  Auto Close
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Notifications
