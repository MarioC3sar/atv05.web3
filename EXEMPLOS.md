# Exemplos de Dados para Teste

## Usando a Interface Web
Acesse http://localhost:3000 e use o formulário na página.

## Usando cURL (Terminal)

### Exemplo 1 - Pink Floyd (Vinil)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "The Dark Side of the Moon",
    "artista": "Pink Floyd",
    "tipo": "vinil",
    "ano": 1973,
    "genero": "Rock Progressivo",
    "gravadora": "Harvest Records",
    "estado": "seminovo",
    "preco": 150.00,
    "observacoes": "Edição remasterizada, capa em ótimo estado"
  }'
```

### Exemplo 2 - The Beatles (Vinil)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Abbey Road",
    "artista": "The Beatles",
    "tipo": "vinil",
    "ano": 1969,
    "genero": "Rock",
    "gravadora": "Apple Records",
    "estado": "usado",
    "preco": 200.00,
    "observacoes": "Edição original, algumas marcas de uso"
  }'
```

### Exemplo 3 - Nirvana (CD)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Nevermind",
    "artista": "Nirvana",
    "tipo": "cd",
    "ano": 1991,
    "genero": "Grunge",
    "gravadora": "DGC Records",
    "estado": "novo",
    "preco": 45.00,
    "observacoes": "CD lacrado, edição nacional"
  }'
```

### Exemplo 4 - Led Zeppelin (Vinil)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Led Zeppelin IV",
    "artista": "Led Zeppelin",
    "tipo": "vinil",
    "ano": 1971,
    "genero": "Rock",
    "gravadora": "Atlantic Records",
    "estado": "seminovo",
    "preco": 180.00
  }'
```

### Exemplo 5 - Michael Jackson (CD)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Thriller",
    "artista": "Michael Jackson",
    "tipo": "cd",
    "ano": 1982,
    "genero": "Pop",
    "gravadora": "Epic Records",
    "estado": "usado",
    "preco": 30.00,
    "observacoes": "CD com arranhões leves, toca perfeitamente"
  }'
```

### Exemplo 6 - Queen (Vinil)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "A Night at the Opera",
    "artista": "Queen",
    "tipo": "vinil",
    "ano": 1975,
    "genero": "Rock",
    "gravadora": "EMI",
    "estado": "seminovo",
    "preco": 160.00,
    "observacoes": "Inclui encarte original"
  }'
```

### Exemplo 7 - Radiohead (CD)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "OK Computer",
    "artista": "Radiohead",
    "tipo": "cd",
    "ano": 1997,
    "genero": "Rock Alternativo",
    "gravadora": "Parlophone",
    "estado": "novo",
    "preco": 55.00
  }'
```

### Exemplo 8 - David Bowie (Vinil)
```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "The Rise and Fall of Ziggy Stardust",
    "artista": "David Bowie",
    "tipo": "vinil",
    "ano": 1972,
    "genero": "Glam Rock",
    "gravadora": "RCA Records",
    "estado": "usado",
    "preco": 140.00,
    "observacoes": "Vinil com pequenos ruídos, capa preservada"
  }'
```

## Comandos Úteis

### Listar todos os itens
```bash
curl http://localhost:3000/api/items
```

### Buscar item específico (substitua ID_DO_ITEM)
```bash
curl http://localhost:3000/api/items/ID_DO_ITEM
```

### Atualizar preço de um item (substitua ID_DO_ITEM)
```bash
curl -X PUT http://localhost:3000/api/items/ID_DO_ITEM \
  -H "Content-Type: application/json" \
  -d '{"preco": 175.00}'
```

### Deletar um item (substitua ID_DO_ITEM)
```bash
curl -X DELETE http://localhost:3000/api/items/ID_DO_ITEM
```

## Usando MongoDB Compass

1. Abra o MongoDB Compass
2. Conecte em: `mongodb://localhost:27017`
3. Navegue até o banco: `music_collection`
4. Visualize a collection: `music_items`

## Testando pelo Navegador

1. Acesse: http://localhost:3000
2. Preencha o formulário com os dados de um disco/CD
3. Clique em "Adicionar Item"
4. Use os filtros para buscar itens específicos
5. Clique em "Editar" para modificar um item
6. Clique em "Excluir" para remover um item
