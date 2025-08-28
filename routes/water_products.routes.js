const {
  addWaterProducts,
  getWaterProducts,
  getWaterProductsById,
  updateWaterProducts,
  deleteWaterProducts
} = require("../controllers/water_products.controller");

const router=require("express").Router()

router.post("/",addWaterProducts)
router.get("/",getWaterProducts)
router.get("/:id",getWaterProductsById)
router.patch("/:id",updateWaterProducts)
router.delete("/:id",deleteWaterProducts)

module.exports=router
