import "../styles/filterBar.css";

function FilterBar({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  category,
  setCategory,
  onSearch,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-bar-field filter-bar-field-search">
        <label className="filter-bar-label" htmlFor="filter-search">
          Search
        </label>
        <input
          id="filter-search"
          type="text"
          placeholder="Search tickets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-bar-field">
        <label className="filter-bar-label" htmlFor="filter-status">
          Status
        </label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="WAITING_FOR_CUSTOMER">Waiting</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      <div className="filter-bar-field">
        <label className="filter-bar-label" htmlFor="filter-priority">
          Priority
        </label>
        <select
          id="filter-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">All Priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="CRITICAL">Critical</option>
        </select>
      </div>

      <div className="filter-bar-field">
        <label className="filter-bar-label" htmlFor="filter-category">
          Category
        </label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="TECHNICAL">Technical</option>
          <option value="ACCOUNT">Account</option>
          <option value="BILLING">Billing</option>
          <option value="FEATURE_REQUEST">Feature Request</option>
        </select>
      </div>

      <button type="button" className="filter-bar-button" onClick={onSearch}>
        Search
      </button>
    </div>
  );
}

export default FilterBar;
