import {MongoClient, Db} from 'mongodb';

let db:Db

export const connectToDb = async () => {
    try{
        const client = new MongoClient(process.env.MONGO_URL!);
        await client.connect();
        db=client.db(process.env.DB_NAME);
        console.log('mongodb connected');
    }
    catch(error){
        console.log('db connection failed:',error);
        process.exit(1);
    }
}

export const getDB = () => {
  if (!db) {
    throw new Error('DB not connected. Call connectToDB first');
  }
  return db;
};