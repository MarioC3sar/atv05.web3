export interface MusicItem {
  _id?: string;
  titulo: string;
  artista: string;
  tipo: 'vinil' | 'cd';
  ano: number;
  genero: string;
  gravadora?: string;
  estado: 'novo' | 'usado' | 'seminovo';
  preco?: number;
  dataAquisicao?: Date;
  observacoes?: string;
}

export interface MusicItemDB extends Omit<MusicItem, '_id'> {
  _id?: any;
}
