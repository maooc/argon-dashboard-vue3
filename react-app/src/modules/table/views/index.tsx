import React from 'react'
import ProjectTable from './components/ProjectTable'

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

const TablePage: React.FC = () => {
  const usersData: User[] = [
    { avatarPath: 'https://joeschmoe.io/api/v1/1', name: 'Ryan Tompson' },
    { avatarPath: 'https://joeschmoe.io/api/v1/2', name: 'Romina Hadid' },
    { avatarPath: 'https://joeschmoe.io/api/v1/3', name: 'Alexander Smith' },
    { avatarPath: 'https://joeschmoe.io/api/v1/4', name: 'Jessica Doe' },
  ]

  const tableData: Project[] = [
    {
      key: '1',
      projectLogoPath: 'https://via.placeholder.com/46',
      project: 'Argon Design System',
      budget: '2500',
      status: 'pending',
      users: usersData,
      completion: 60,
    },
    {
      key: '2',
      projectLogoPath: 'https://via.placeholder.com/46',
      project: 'Argon Design System',
      budget: '4000',
      status: 'completed',
      users: usersData,
      completion: 40,
    },
    {
      key: '3',
      projectLogoPath: 'https://via.placeholder.com/46',
      project: 'Argon',
      budget: '2500',
      status: 'delayed',
      users: usersData,
      completion: 40,
    },
    {
      key: '4',
      projectLogoPath: 'https://via.placeholder.com/46',
      project: 'Argon Design',
      budget: '3300',
      status: 'on schedule',
      users: usersData,
      completion: 10,
    },
    {
      key: '5',
      projectLogoPath: 'https://via.placeholder.com/46',
      project: 'Argon System',
      budget: '3000',
      status: 'completed',
      users: usersData,
      completion: 20,
    },
  ]

  return (
    <div className="w-full block mx-auto h-auto py-2">
      <div className="flex flex-wrap flex-col bg-white shadow mb-7 mx-auto rounded-md">
        <div className="py-5 px-6 border-b border-primary-white">
          <h3 className="cursor-auto">Light table</h3>
        </div>
        <div className="block overflow-x-auto w-full">
          <ProjectTable tableData={tableData} theme="light" />
        </div>
      </div>
      <div className="flex flex-wrap flex-col shadow mb-7 mx-auto rounded-md bg-dark">
        <div className="py-5 px-6 border-b border-dark-light">
          <h3 className="cursor-auto text-slate-50">Dark table</h3>
        </div>
        <div className="block overflow-x-auto w-full">
          <ProjectTable tableData={tableData} theme="dark" />
        </div>
      </div>
    </div>
  )
}

export default TablePage
