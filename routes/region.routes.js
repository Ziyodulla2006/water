const {
  addRegion,
  getRegion,
  getRegionById,
  updateRegion,
  deleteRegion,
} = require("../controllers/region.controller");

const router = require("express").Router();

router.post("/", addRegion);
router.get("/",getRegion)
router.get("/:id",getRegionById)
router.patch("/:id",updateRegion)
router.delete("/:id",deleteRegion)

module.exports = router;
