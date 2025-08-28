const pool = require("../config/db");

const addCustomer = async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    const newCustomers = await pool.query(
      `
            INSERT INTO customers(name,phone,email)
            VALUES ($1,$2,$3) RETURNING *
            `,
      [name, phone, email]
    );

    console.log(newCustomers.rows);
    res
      .status(201)
      .send({ messaage: "New Customer added", data: newCustomers.rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).send({ error: error });
  }
};

const getCustomer= async (req,res)=>{
    try {
        const result= await pool.query(`SELECT * FROM customers`)
        res.status(200).send(result.rows)
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const getCustomerById=async (req,res)=>{
    try {
        const {id}=req.params
        const result=await pool.query(`
            SELECT * FROM customers WHERE id=$1
            `,[id])
        if(result.rows.length==0){
            return res.status(404).send({message:"Customer not found"})
        }

        res.status(200).send(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const updateCustomer=async (req,res)=>{
    try {
        const {id}=req.params
        const {name,phone,email}=req.params

        const result=await pool.query(`
            UPDATE customers SET name=$1, phone=$2, email=$3 WHERE id=$4 RETURNING *
            `,
        [name,phone,email,id])
        if(result.rows.length==0){
            return res.status(404).send({message:"Customer not found"})
        }

        res.status(200).send(result.rows[0])
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

const deleteCustomer=async (req,res)=>{
    try {
        const {id}=req.params

        const result=await pool.query(
            `
            DELETE FROM customers WHERE id=$1 RETURNING *
            `,
            [id]
        )
        if(result.rows.length==0){
            return res.status(404).send({message:"Customer not found"})
        }

        res.status(200).send({messaage:"Customer Deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).send({error:error})
    }
}

module.exports = {
  addCustomer,
  getCustomer,
  getCustomerById,
  updateCustomer,
  deleteCustomer
};
