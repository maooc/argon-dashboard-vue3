import React from 'react'
import { Modal, Button } from 'antd'
import { BellFilled } from '@ant-design/icons'

interface WarningModalProps {
  triggerWarningModal: boolean
  onCloseWarningModal: () => void
}

const WarningModal: React.FC<WarningModalProps> = ({ triggerWarningModal, onCloseWarningModal }) => {
  return (
    <Modal
      open={triggerWarningModal}
      title="Your attention is required"
      onCancel={onCloseWarningModal}
      className="danger-modal"
      footer={[
        <Button key="ok" className="el-button--secondary" onClick={onCloseWarningModal}>
          Ok, got it
        </Button>,
        <Button key="close" type="primary" danger className="btn1-close" onClick={onCloseWarningModal}>
          Close
        </Button>,
      ]}
    >
      <div className="text-center py-4 text-white break-normal">
        <BellFilled className="text-4xl text-red-500" />
        <h4 className="text-gray-800 mt-6 mb-2 uppercase break-normal">You should read this!</h4>
        <p className="text-gray-600 break-normal">
          A small river named Duden flows by their place and supplies it with the necessary
          regelialia.
        </p>
      </div>
    </Modal>
  )
}

export default WarningModal
