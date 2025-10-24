import { MongoClient, Db, ObjectId } from 'mongodb';

let db: Db;

export const connectDB = async (): Promise<Db> => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/music_collection';
    const client = new MongoClient(uri);
    
    await client.connect();
    console.log('✅ Conectado ao MongoDB com sucesso!');
    
    db = client.db();
    return db;
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error);
    process.exit(1);
  }
};

export const getDB = (): Db => {
  if (!db) {
    throw new Error('Database não inicializado. Chame connectDB() primeiro.');
  }
  return db;
};

export { ObjectId };
