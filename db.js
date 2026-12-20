const sqlite3=require('sqlite3');
const {open}=require('sqlite');
async function initdb(){
    const db=await open({
        filename:'database.db',
        driver:sqlite3.Database
    });
    await db.exec(`
        create table if not exists students(
            id integer primary key autoincrement,
            name text not null,
            age integer
        )`
    );
    return db;
}

module.exports=initdb;