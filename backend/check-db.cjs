const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite');

db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, rows) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Tables:', rows.map(r => r.name));
  
  console.log('\n--- Users ---');
  db.all("SELECT id, username, email, role, firstName, lastName FROM Users", [], (err, rows) => {
    console.log(rows);
    
    console.log('\n--- Courses ---');
    db.all("SELECT * FROM Courses", [], (err, rows) => {
      console.log(rows);
      
      console.log('\n--- Enrollments ---');
      db.all("SELECT * FROM Enrollments", [], (err, rows) => {
        console.log(rows);
        
        console.log('\n--- Results ---');
        db.all("SELECT * FROM Results", [], (err, rows) => {
          console.log(rows);
          db.close();
        });
      });
    });
  });
});