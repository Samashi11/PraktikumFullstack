function validateStudent(data) {
  if (!data.full_name) {
    return "Full Name wajib diisi!";
  }
  if (!data.birth_date) {
    return "Birth Date wajib diisi!";
  }
  if (!data.gender) {
    return "Gender wajib diisi!";
  }
  if (data.class_id && isNaN(data.class_id)) {
    return "Class-ID harus angka!";
  }
  return null;
}
function validateId(id) {
  if (isNaN(id)) {
    return "ID harus angka!";
  }
  return null;
}
module.exports = { validateStudent, validateId };
