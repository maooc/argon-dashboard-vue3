import React from 'react'
import { Table, Avatar, Progress, Dropdown, Menu, Popover } from 'antd'
import { EllipsisOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'

interface User {
  avatarPath: string
  name: string
}

interface Project {
  key: string
  projectLogoPath: string
  project: string
  budget: string
  status: string
  users: User[]
  completion: number
}

interface ProjectTableProps {
  tableData: Project[]
  theme?: 'light' | 'dark'
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'on schedule':
      return '#11CDEF'
    case 'delayed':
      return '#F5365C'
    case 'pending':
      return '#FB6340'
    default:
      return '#2DCE89'
  }
}

const ProjectTable: React.FC<ProjectTableProps> = ({ tableData, theme = 'light' }) => {
  const columns: ColumnsType<Project> = [
    {
      title: 'PROJECT',
      dataIndex: 'project',
      key: 'project',
      width: 280,
      render: (text: string, record: Project) => (
        <div className="flex items-center">
          <a
            href="#"
            className="inline-flex border border-slate-50 w-12 h-12 rounded-full bg-[#adb5bd] items-center justify-center"
          >
            <Avatar size={46} src={record.projectLogoPath} />
          </a>
          <span className="pl-5 mb-0 text-0.875 font-semibold cursor-auto">{text}</span>
        </div>
      ),
    },
    {
      title: 'BUDGET',
      dataIndex: 'budget',
      key: 'budget',
      width: 130,
      render: (budget: string) => (
        <div className="px-4 cursor-auto">
          <span className="text-0.8125 font-normal">${budget} USD</span>
        </div>
      ),
    },
    {
      title: 'STATUS',
      dataIndex: 'status',
      key: 'status',
      width: 167,
      render: (status: string) => (
        <div className="px-4 flex items-center">
          <i
            className="w-1.5 h-1.5 rounded-full inline-block mr-2"
            style={{ backgroundColor: getStatusColor(status) }}
          />
          <span className="text-0.875 font-normal">{status}</span>
        </div>
      ),
    },
    {
      title: 'USERS',
      dataIndex: 'users',
      key: 'users',
      width: 155,
      render: (users: User[]) => (
        <div className="px-4 flex items-center">
          <div className="flex justify-center -space-x-3">
            {users.map((user, index) => (
              <div key={index} className="relative hover:z-10">
                <Popover
                  placement="top"
                  content={user.name}
                  trigger="hover"
                >
                  <Avatar
                    size={38}
                    className="cursor-pointer border-2 rounded-full border-white"
                    src={user.avatarPath}
                  />
                </Popover>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'COMPLETION',
      dataIndex: 'completion',
      key: 'completion',
      width: 200,
      render: (completion: number, record: Project) => (
        <div className="px-4 flex flex-row items-center">
          <span className="text-0.8125">{completion}%</span>
          <div className="w-2/4 ml-2">
            <Progress
              percent={completion}
              showInfo={false}
              strokeColor={getStatusColor(record.status)}
            />
          </div>
        </div>
      ),
    },
    {
      title: '',
      key: 'action',
      width: 60,
      fixed: 'right',
      render: () => (
        <div className="text-center h-12 pt-2.5">
          <Dropdown
            overlay={
              <Menu className="my-0.5">
                <Menu.Item key="1" className="mx-0 hover:bg-secondary text-zinc-800">
                  <div className="flex items-center w-40 h-6">
                    <span className="mb-0 text-sm font-normal">Action</span>
                  </div>
                </Menu.Item>
                <Menu.Item key="2" className="mx-0 hover:bg-secondary text-zinc-800">
                  <div className="flex items-center w-40 h-6">
                    <span className="mb-0 text-sm font-normal">Another Action</span>
                  </div>
                </Menu.Item>
                <Menu.Item key="3" className="mx-0 hover:bg-secondary text-zinc-800">
                  <div className="flex items-center w-40 h-6">
                    <span className="mb-0 text-sm font-normal">Something else here</span>
                  </div>
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
            placement="bottomRight"
          >
            <EllipsisOutlined className="cursor-pointer text-gray-400 text-lg" />
          </Dropdown>
        </div>
      ),
    },
  ]

  return (
    <div className="w-full">
      <Table
        columns={columns}
        dataSource={tableData}
        pagination={false}
        className={`is-${theme}`}
      />
    </div>
  )
}

export default ProjectTable
