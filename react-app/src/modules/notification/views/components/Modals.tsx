import React, { useState } from 'react'
import { Button, Modal } from 'antd'
import DefaultModal from './DefaultModal'
import WarningModal from './WarningModal'
import LoginForm from 'modules/auth/views/components/LoginForm'

const Modals: React.FC = () => {
  const [openDefaultModal, setOpenDefaultModal] = useState(false)
  const [openWarningModal, setOpenWarningModal] = useState(false)
  const [dialogFormVisible, setDialogFormVisible] = useState(false)

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-3 lg:gap-6">
        <div className="w-full">
          <Button type="primary" className="w-full" onClick={() => setOpenDefaultModal(true)}>
            Default
          </Button>
          <DefaultModal triggerModal={openDefaultModal} onCloseModal={() => setOpenDefaultModal(false)} />
        </div>

        <div className="w-full">
          <Button className="w-full bg-warning-500 border-warning-500 text-white hover:bg-warning-600 hover:border-warning-600" onClick={() => setOpenWarningModal(true)}>
            Notification
          </Button>
          <WarningModal
            triggerWarningModal={openWarningModal}
            onCloseWarningModal={() => setOpenWarningModal(false)}
          />
        </div>

        <div className="w-full">
          <Button className="w-full" onClick={() => setDialogFormVisible(true)}>
            Form
          </Button>
        </div>
      </div>

      <Modal
        open={dialogFormVisible}
        onCancel={() => setDialogFormVisible(false)}
        footer={null}
        className="sign-in-modal"
      >
        <LoginForm description="Or sign in with credentials" />
      </Modal>
    </div>
  )
}

export default Modals
