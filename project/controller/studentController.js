const Student = require("../models/student");
// memanggil 2 function dari validator
const { validateStudent, validateId } = require("../utils/validator");
const errorHandler = require("../utils/errorHandler");

// deklarasi class StudentController
class StudentController {
  index(req, res) {
    Student.getAll((err, results) => {
      if (err) {
        return res.json({
          message: "Gagal ambil data Student!",
        });
      }
      if (results.length == 0) {
        return res.json({
          message: "Tidak ada data Student!",
        });
      }
      res.json({
        message: "Berhasil Ambil & Menampilkan Student!",
        data: results,
      });
    });
  }

  show(req, res) {
    let { id } = req.params;
    console.log("RAW PARAM:", req.params);
    console.log("ID VALUE:", id);
    console.log("TYPE:", typeof id);
    // 🔥 paksa jadi integer
    id = parseInt(id);

    if (isNaN(id)) {
      return res.status(400).json({
        message: "ID harus berupa angka",
        data: null,
      });
    }

    Student.getById(id, (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Gagal ambil data Student!",
          data: null,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Student tidak ditemukan",
          data: null,
        });
      }

      res.status(200).json({
        message: "Detail Student!",
        data: result[0],
      });
    });
  }

  create(req, res) {
    const data = req.body;
    const error = validateStudent(data);
    if (error) {
      return res.status(400).json({
        message: error
      });
      // return errorHandler(res, error, 400, error);
    }
    Student.create(data, (err) => {
      if (err) {
        return res.status(500).json({
          message: "Gagal tambah data Student!",
        });
        // return errorHandler(res, err, 500, "Gagal tambah data Student!");
      }

      res.json({
        message: "Berhasil tambah data Student!",
        data: data,
      });
    });
  }

  update(req, res) {
    const { id } = req.params;
    const data = req.body;
    Student.update(id, data, (err) => {
      if (err) {
        return res.json({
          message: "Gagal update data Student!",
        });
      }

      res.json({
        message: "Berhasil update data Student!",
        data: data
      });
    });
  }

  delete(req, res) {
    const { id } = req.params;
    Student.delete(id, (err) => {
      if (err) {
        return res.json({
          message: "Gagal hapus data Student!",
        });
      }

      res.json({
        message: "Berhasil hapus data Student!",
      });
    });
  }
}

module.exports = new StudentController();
