const express=require('express');
const router=express.Router();
const db=require('../db');

router.post('/',(req,res)=>{
    const {trip_id,destination_id,activity_name,activity_date,description,cost}=req.body;
    db.query(
        'INSERT INTO Activities(trip_d,destination_id,activity_name,activity_date,description,cost)VALUES(?, ?, ?, ?, ?, ?)',
        [trip_id,destination_id,activity_name,activity_date,description,cost],
        (err,result)=>{
            if(err)return  res.status(500).json({error:err});
            res.json({activity_id:result.insertId,trip_id,destination_id,activity_name,activity_date,description,cost});

        }
    );
});
router.get('/:tripId',(req,res)=>{
    const {tripId}=req.params;
    db.query(
        'SELECT * FROM Activities WHERE trip_id=?',
        [tripId],
        (err,results)=>{
            if(err) return res.status(500).json({error:err});
            res.json(results);
        }
    );
});

module.exports=router;