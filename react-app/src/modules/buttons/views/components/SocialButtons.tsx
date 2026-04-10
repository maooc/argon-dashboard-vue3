import React from 'react'
import { Button, Space } from 'antd'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faTwitter, faGoogle, faGithub } from '@fortawesome/free-brands-svg-icons'

const SocialButtons: React.FC = () => {
  return (
    <Space wrap>
      <Button type="primary" icon={<FontAwesomeIcon icon={faFacebook} />}>Facebook</Button>
      <Button style={{ backgroundColor: '#1da1f2', borderColor: '#1da1f2', color: 'white' }} icon={<FontAwesomeIcon icon={faTwitter} />}>Twitter</Button>
      <Button style={{ backgroundColor: '#db4437', borderColor: '#db4437', color: 'white' }} icon={<FontAwesomeIcon icon={faGoogle} />}>Google</Button>
      <Button style={{ backgroundColor: '#333', borderColor: '#333', color: 'white' }} icon={<FontAwesomeIcon icon={faGithub} />}>Github</Button>
    </Space>
  )
}

export default SocialButtons
