const StudentController = require("../controller/studentController");
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  // req is the request object(parameter), res is the response object
  res.send("Hello World!");
});

router.get("/students", StudentController.index);
router.get("/students/:id", StudentController.show);
router.post("/students", StudentController.create);
router.put("/students/:id", StudentController.update);
router.delete("/students/:id", StudentController.delete);

module.exports = router;
