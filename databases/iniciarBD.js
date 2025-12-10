export async function IniciarBD(bd) {
  await bd.execAsync(`
    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      quantidade INTEGER NOT NULL
    );
  `);
}

// Inserir produto
export async function insertProduto(bd, nome, quantidade) {
  await bd.runAsync("INSERT INTO produtos (nome, quantidade) VALUES (?, ?)", [nome, quantidade]);
}

// Deletar produto
export async function deleteProduto(bd, id) {
  await bd.runAsync("DELETE FROM produtos WHERE id = ?", [id]);
}

// Atualizar produto
export async function updateProduto(bd, id, nome, quantidade) {
  await bd.runAsync("UPDATE produtos SET nome = ?, quantidade = ? WHERE id = ?", [nome, quantidade, id]);
}










// export async function IniciarBD(bd) {
//     await bd.execAsync(`
//       CREATE TABLE IF NOT EXISTS produtos (
//         id INTEGER PRIMARY KEY AUTOINCREMENT,
//         nome TEXT NOT NULL,
//         quantidade INTEGER NOT NULL
//       );
//     `);
//   }
  