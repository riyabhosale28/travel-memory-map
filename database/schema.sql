CREATE DATABASE travel_map; 
CREATE TABLE Destinations ( 
    destination_id INT AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(100) NOT NULL, 
    city VARCHAR(100) NOT NULL, 
    latitude DECIMAL(9,6), 
    longitude DECIMAL(9,6) 
    );
    
 CREATE TABLE Trips (
     trip_id INT AUTO_INCREMENT PRIMARY KEY,
      trip_name VARCHAR(100) NOT NULL,
       start_date DATE, end_date DATE, 
       notes TEXT
        );

 CREATE TABLE Activities ( 
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
     trip_id INT, destination_id INT,
      activity_date DATE, description TEXT,
       cost DECIMAL(10,2),
        FOREIGN KEY (trip_id) REFERENCES Trips(trip_id),
         FOREIGN KEY (destination_id) REFERENCES Destinations(destination_id) 
         ); 
         
CREATE TABLE Companions(
    companion_id INT AUTO_INCREMENT PRIMARY KEY, 
    name VARCHAR(100), relationship VARCHAR(50)
     ); 
CREATE TABLE trip_Companions( 
    trip_id INT, companion_id INT,
     PRIMARY KEY(trip_id,companion_id), 
     FOREIGN KEY(trip_id) REFERENCES Trips(trip_id),
      FOREIGN KEY(companion_id) REFERENCES Companions(companion_id) 
      ); 
CREATE TABLE Expenses( 
expense_id INT AUTO_INCREMENT PRIMARY KEY,
 trip_id INT, description VARCHAR(100), 
 amount DECIMAL(10,2), expense_date DATE,
  FOREIGN KEY (trip_id)REFERENCES Trips(trip_id) 
  ); 
  
  CREATE TABLE Trip_Destinations(
     trip_id INT, 
     destination_id INT, 
     PRIMARY_KEY(trip_id,destination_id),
      FOREIGN_KEY(trip_id) REFERENCES Trips(trip_id), 
      FOREIGN_KEY(destination_id) REFERENCES Destinations(destination_id)
       );
