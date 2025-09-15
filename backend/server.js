const express=require('express');
const cors=require('cors');
const mysql=require('mysql2');
const app=express();
const tripDestinationsRoutes=require('./routes/tripDestinations');
const activitiesRoutes=require('./routes/activities');

app.use(cors());
app.use(express.json());
app.use('/api/trip-destinations',tripDestinationsRoutes);
app.use('/api/activities',activitiesRoutes);


const db=mysql.createConnection({
host:'localhost',
user:'root',
password:'riya',
database:'travel_map'
});



app.get('/api/trips', (req, res) => {
    db.query('SELECT * FROM Trips', function (error, results) {   // ✅ using normal function
        if (error) {
            console.error('DB Error:', error);   // logs the error in console
            return res.status(500).json({ error: error.message });
        }
        res.json(results);
    });
});

app.post('/api/trips',(req,res)=>{
    const {trip_name,start_date,end_date,notes}=req.body;
    db.query('INSERT INTO Trips(trip_name,start_date,end_date,notes)Values(?,?,?,?)',
        [trip_name,start_date,end_date,notes],
        (err,result)=>{
            if(err)return res.status(500).json({error:err});
            res.json({trip_id:result.insertId,trip_name,start_date,end_date,notes});

        }
    );
})

app.post('/api/destiatios',(req,res)=>{
    const{name,country,city,latitude,longitude}=req.body;
    dnb.query(
        'INSERT INTO Destinations(name,country,city,latitude,longitude)VALUES(?,?,?,?,?)',
        [name,country,city,latitude,longitude],
        (err,result)=>{
            if(err)return res.status(500).json({error:err});
            res.json({destinatio_id:result.insertId,name,country,city,latitude,longitude});

        }
    
    );
});
app.listen(3001,()=>console.log('Server running on port 3001'));

