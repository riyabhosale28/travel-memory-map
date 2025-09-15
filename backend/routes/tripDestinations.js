const express=require ('express');
const router=express.Router();
const db=require('../db');


router.post('/',(req,res)=>{
    const {trip_id,destination_id}=req.body;
    db.query(
       'INSERT INTO Trip_Destinations(trip_id,destination_id)Values(?,?)',
       [trip_id,destination_id],
       (err)=>{
        if(err) return res.status(500).json({error:err});
        res.json({trip_id,destination_id});
       }
    );
});

router.get('/:tripId',(req,res)=>{
    const{tripId} =req.params;
    db.query(
        'SELECT d.* FROM Trip_Destinations td JOIN Destinations d ON td.destination_id=d.destination_id WHERE td.trip_id=?',
        [tripId],
        (err,results)=>{
            if(err) return res.status(500).json({error:err});
            res.json(results);
        }
    );
});
module.exports=router;