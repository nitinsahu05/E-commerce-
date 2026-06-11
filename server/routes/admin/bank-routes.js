const express = require("express");
const { getBankDetails, updateBankDetails } = require("../../controllers/admin/bank-controller");

const router = express.Router();

router.get("/get", getBankDetails);
router.put("/update", updateBankDetails);

module.exports = router;
