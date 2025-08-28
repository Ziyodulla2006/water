const pool=require("../config/db")

const addWaterProducts=async (req,res)=>{
    try {
        const {name,volume_litres,price}=req.body
        const newWaterProducts=await pool.query(`
            INSERT INTO water_products(name,volume_litres,price)
            VALUES ($1,$2,$3) RETURNING *
            `,
        [name,volume_litres,price]
        )
        console.log(newWaterProducts.rows)
        res.status(201).send({message:"New Water products added",data:newWaterProducts.rows[0]})

    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
} 

const getWaterProducts= async (req,res)=>{
    try {
        const result=await pool.query(`
            SELECT * FROM water_products 
            `)
        res.status(200).send(result.rows)
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})        
    }
}

const getWaterProductsById=async (req,res)=>{
    try {
        const {id}=req.params
        const result= await pool.query(`
            SELECT * FROM water_products WHERE id=$1
            `,[id])
        if(result.rows.length==0){
            return res.status(404).send({message:"Water products not found"})
        }

        res.status(200).send(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const updateWaterProducts=async (req,res)=>{
    try {
        const {id}=req.params
        const {name,volume_litres,price}=req.body

        const result=await pool.query(`
            UPDATE water_products SET name=$1,volume_litres=$2,price=$3 WHERE id=$4 RETURNING *
            `,[name,volume_litres,price,id])
        if(result.rows.length==0){
             return res.status(404).send({message:"Water products not found"})
            }
    
         res.status(200).send(result.rows[0])   
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error}) 
    }
}

const deleteWaterProducts=async (req,res)=>{
    try {
        const {id}=req.params
        const result=await pool.query(
            `
            DELETE FROM water_products WHERE id=$1 RETURNING *
            `,
            [id]
        )
        if(result.rows.length==0){
            return res.status(404).send({message:"Water products not found"})
        }
       res.status(200).send({message:"water products deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

module.exports={
    addWaterProducts,
    getWaterProducts,
    getWaterProductsById,
    updateWaterProducts,
    deleteWaterProducts
}