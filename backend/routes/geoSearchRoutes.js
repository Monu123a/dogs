const router = require("express").Router();
const { searchNearby } = require("../controllers/geoSearchController");

// Public route — unified geo search
router.get("/nearby", searchNearby);

module.exports = router;
