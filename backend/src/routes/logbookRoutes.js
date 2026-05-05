const express = require("express");
const router = express.Router();
const controller = require("../controllers/logbookController");

//////////////////////////////////////////////////
// ✅ CRUD LOGBOOK
//////////////////////////////////////////////////

// GET semua logbook
router.get("/", controller.getAllLogbooks);

// GET logbook berdasarkan ID
router.get("/:id", controller.getLogbookById);

// CREATE logbook
router.post("/", controller.createLogbook);

// UPDATE logbook
router.put("/:id", controller.updateLogbook);

// DELETE logbook
router.delete("/:id", controller.deleteLogbook);

//////////////////////////////////////////////////
// 🔥 TRANSAKSI KOMPLEKS
//////////////////////////////////////////////////

// Create logbook + update summary
router.post("/transaction/create", controller.createWithSummary);

module.exports = router;