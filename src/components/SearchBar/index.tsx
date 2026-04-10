import React, { useState } from 'react'
import { SearchOutlined, CloseOutlined } from '@ant-design/icons'

interface SearchBarProps {
  onCloseSearch: () => void
}

const SearchBar: React.FC<SearchBarProps> = ({ onCloseSearch }) => {
  const [searchValue, setSearchValue] = useState('')

  return (
    <form className="flex flex-wrap items-stretch w-full relative">
      <input
        type="text"
        placeholder="Search here..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        className="form-control border-slate-50 border-solid shadow-none text-slate-600 bg-slate-50 rounded-sm px-3 py-2.5 h-9.5 text-sm leading-5 w-full relative flex-auto min-w-0"
      />
      <button
        type="button"
        className="btn px-3 py-2 text-base font-normal leading-6 text-center whitespace-nowrap bg-slate-50 border border-solid border-slate-50 rounded-r-md flex items-center"
        onClick={onCloseSearch}
      >
        {searchValue ? (
          <CloseOutlined className="text-slate-400 hover:text-slate-600" />
        ) : (
          <SearchOutlined className="text-slate-400" />
        )}
      </button>
    </form>
  )
}

export default SearchBar
