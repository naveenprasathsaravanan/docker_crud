const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
app.use(express.json());
app.use(cors());
app.post("/add", (req, res) => {
    const { sname } = req.body;
    const sql = "insert into sa(sname) values(?)";
    db.query(sql, [sname], (err, result) => { 
        if (err) { 
            console.error(err);
            res.status(500).json({
                success: false,
                message: "failed to add data",
                error: err
            });
         } res.status(201).json(
            { success: true, 
                message: "data added successfully" 
            }); });
});
app.get("/sample", (req, res) => {
    const sql = "select * from sa";
    db.query(sql, (err, result) => { if (err){
        console.error(err);        
        return res.status(500).json(
            {
                success:false,
                message:"failed to fetch data",
                error:err
            }
        )
    }; 
    res.json(result) });
});
app.put("/update/:id", (req, res) => {
    const { id } = req.params;
    const { sname } = req.body;
    const sql = "update sa set sname =? where id=?";
    db.query(sql, [sname,id], (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({
                success: false,
                message: "failed to update data",
                error: err
            });
        } else {
            res.status(201).json({
                success: true,
                message: "data updated successfully"
            });
        }
    });
});
app.delete("/delete/:id",(req,res)=>{
    const {id}=req.params;
    const sql="delete from sa where id=?";
    db.query(sql,[id],(err,result)=>{
        if (err){
            console.error(err);
            res.status(500).json(
                {
                    success:false,
                    message:"failed to delete",
                    error:err
                }
            )
        }
        res.send("deleted successfully");
    });
});
const port = process.env.port || 5000;
app.listen(port, () => { console.log(`server running on ${port}`) });