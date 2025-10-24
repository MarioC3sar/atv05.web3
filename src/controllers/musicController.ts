import { Request, Response } from 'express';
import { getDB, ObjectId } from '../database/connection';
import { MusicItem, MusicItemDB } from '../models/MusicItem';

const COLLECTION_NAME = 'music_items';

// GET - Listar todos os itens
export const getAllItems = async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const items = await db.collection<MusicItemDB>(COLLECTION_NAME).find().toArray();
    
    const formattedItems = items.map(item => ({
      ...item,
      _id: item._id.toString()
    }));
    
    res.json(formattedItems);
  } catch (error) {
    console.error('Erro ao buscar itens:', error);
    res.status(500).json({ error: 'Erro ao buscar itens' });
  }
};

// GET - Buscar item por ID
export const getItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    
    const item = await db.collection<MusicItemDB>(COLLECTION_NAME).findOne({ 
      _id: new ObjectId(id) 
    });
    
    if (!item) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    
    res.json({
      ...item,
      _id: item._id.toString()
    });
  } catch (error) {
    console.error('Erro ao buscar item:', error);
    res.status(500).json({ error: 'Erro ao buscar item' });
  }
};

// POST - Criar novo item
export const createItem = async (req: Request, res: Response) => {
  try {
    const newItem: MusicItemDB = req.body;
    
    // Validação básica
    if (!newItem.titulo || !newItem.artista || !newItem.tipo || !newItem.ano || !newItem.genero || !newItem.estado) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios: titulo, artista, tipo, ano, genero, estado' 
      });
    }
    
    if (newItem.tipo !== 'vinil' && newItem.tipo !== 'cd') {
      return res.status(400).json({ error: 'Tipo deve ser "vinil" ou "cd"' });
    }
    
    if (!['novo', 'usado', 'seminovo'].includes(newItem.estado)) {
      return res.status(400).json({ error: 'Estado deve ser "novo", "usado" ou "seminovo"' });
    }
    
    const db = getDB();
    const result = await db.collection<MusicItemDB>(COLLECTION_NAME).insertOne(newItem);
    
    res.status(201).json({
      message: 'Item criado com sucesso',
      id: result.insertedId.toString()
    });
  } catch (error) {
    console.error('Erro ao criar item:', error);
    res.status(500).json({ error: 'Erro ao criar item' });
  }
};

// PUT - Atualizar item
export const updateItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData: Partial<MusicItemDB> = req.body;
    
    // Remove o _id do updateData se existir
    delete updateData._id;
    
    const db = getDB();
    const result = await db.collection<MusicItemDB>(COLLECTION_NAME).updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    
    res.json({ 
      message: 'Item atualizado com sucesso',
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Erro ao atualizar item:', error);
    res.status(500).json({ error: 'Erro ao atualizar item' });
  }
};

// DELETE - Deletar item
export const deleteItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = getDB();
    
    const result = await db.collection<MusicItemDB>(COLLECTION_NAME).deleteOne({ 
      _id: new ObjectId(id) 
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    
    res.json({ message: 'Item deletado com sucesso' });
  } catch (error) {
    console.error('Erro ao deletar item:', error);
    res.status(500).json({ error: 'Erro ao deletar item' });
  }
};
