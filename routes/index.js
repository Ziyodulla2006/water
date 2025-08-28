
const router=require("express").Router()
const customerRouter=require("../routes/customer.routes")
const regionRouter=require("../routes/region.routes")
const water_productsRouter=require("../routes/water_products.routes")

router.use("/waterProducts",water_productsRouter)
router.use("/customers",customerRouter)
router.use("/regions",regionRouter)


module.exports=router