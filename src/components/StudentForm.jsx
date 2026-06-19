function StudentForm({
  formData,
  majors,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="student-form" onSubmit={onSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={onChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        min="1"
        value={formData.age}
        onChange={onChange}
      />

      <select name="major" value={formData.major} onChange={onChange}>
        <option value="">Select Major</option>

        {majors.map((major) => (
          <option key={major} value={major}>
            {major}
          </option>
        ))}
      </select>

      <button type="submit">
        {isEditing ? "Update Student" : "Add Student"}
      </button>

      {isEditing && (
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default StudentForm;
