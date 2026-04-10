import React from 'react'
import { Modal, Button } from 'antd'

interface DefaultModalProps {
  triggerModal: boolean
  onCloseModal: () => void
}

const DefaultModal: React.FC<DefaultModalProps> = ({ triggerModal, onCloseModal }) => {
  return (
    <Modal
      open={triggerModal}
      title="Type your modal title"
      onCancel={onCloseModal}
      footer={[
        <Button key="close" className="el-button--secondary" onClick={onCloseModal}>
          Close
        </Button>,
        <Button key="save" type="primary" className="btn-open" onClick={onCloseModal}>
          Save changes
        </Button>,
      ]}
    >
      <p>
        Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
        there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the
        Semantics, a large language ocean.
      </p>
      <br />
      <p>
        A small river named Duden flows by their place and supplies it with the necessary
        regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your
        mouth.
      </p>
    </Modal>
  )
}

export default DefaultModal
