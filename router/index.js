const express = require("express");
const router = express.Router({ mergeParams: true });

router.use("/payment", require("./payment.router"));

module.exports = router;