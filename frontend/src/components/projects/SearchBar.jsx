import { useState } from 'react';
import { PROJECT_STATUS } from '../../constants/projectStatus';

const SearchBar = ({ onSearch, onFilterStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.trim()) {
      onSearch(value);
    }
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;
    setSelectedStatus(value);
    if (value) {
      onFilterStatus(value);
    }
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedStatus('');
    onSearch('');
    onFilterStatus('');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search input */}
        <div className="flex-1">
          <label htmlFor="search" className="sr-only">
            Search projects
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={handleSearchChange}
              className="input-field pl-10"
              placeholder="Search projects by name..."
            />
          </div>
        </div>

        {/* Status filter */}
        <div className="md:w-64">
          <label htmlFor="status" className="sr-only">
            Filter by status
          </label>
          <select
            id="status"
            value={selectedStatus}
            onChange={handleStatusChange}
            className="input-field"
          >
            <option value="">All Statuses</option>
            <option value={PROJECT_STATUS.NOT_STARTED}>Not Started</option>
            <option value={PROJECT_STATUS.IN_PROGRESS}>In Progress</option>
            <option value={PROJECT_STATUS.COMPLETED}>Completed</option>
          </select>
        </div>

        {/* Clear filters button */}
        {(searchTerm || selectedStatus) && (
          <button
            onClick={handleClearFilters}
            className="btn-secondary whitespace-nowrap"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
