function RoleSwitcher({ role, setRole }) {
  return (
    <div className="mb-4 d-flex justify-content-end align-items-center gap-2">
      <label className="fw-bold">Role:</label>

      <select
        className={`form-select w-auto ${
          role === "admin" ? "border-success fw-bold" : "border-secondary"
        }`}
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}

export default RoleSwitcher;