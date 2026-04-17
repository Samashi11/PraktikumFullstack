const db = require("../config/database");

class Student {
  // view data
  static getAll(callback) {
    const sql = "SELECT * FROM students";
    db.query(sql, callback);
  }

  // view detail (by id)
  static getById(id, callback) {
    const sql = "SELECT * FROM students WHERE student_id = ?";
    db.query(sql, [id], callback);
  }

  static create(data, callback) {
    const sql =
      "INSERT INTO students (full_name, birth_date, gender, class_id, photo) VALUES (?, ?, ?, ?, ?)";
    db.query(
      sql,
      [data.full_name, data.birth_date, data.gender, data.class_id, data.photo],
      callback,
    );
  }

  static update(id, data, callback) {
    const sql =
      "UPDATE students SET full_name = ?, birth_date = ?, gender = ?, class_id = ?, photo = ? WHERE student_id = ?";
    db.query(
      sql,
      [data.full_name, data.birth_date, data.gender, data.class_id, data.photo, id],
      callback,
    );
  }

  static delete(id, callback) {
    const sql = "DELETE FROM students WHERE student_id = ?";
    db.query(sql, [id], callback);
  }
}
module.exports = Student;
