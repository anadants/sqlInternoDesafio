import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet } from "react-native";
import * as SQLite from "expo-sqlite";
import { Produto } from "./components/produto";
import { IniciarBD, insertProduto, deleteProduto, updateProduto } from "./databases/iniciarBD";

export default function App() {
  const [db, setDb] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  // abrir banco
  useEffect(() => {
    async function init() {
      const db = await SQLite.openDatabaseAsync("meubanco.db");
      setDb(db);
      await IniciarBD(db);
      carregarProdutos(db);
    }
    init();
  }, []);

  async function carregarProdutos(bd = db) {
    if (!bd) return;
    const result = await bd.getAllAsync("SELECT * FROM produtos");
    setProdutos(result);
  }

  async function handleAdd() {
    if (!nome || !quantidade) return;
    await insertProduto(db, nome, quantidade);
    setNome("");
    setQuantidade("");
    carregarProdutos();
  }

  async function handleDelete(id) {
    await deleteProduto(db, id);
    carregarProdutos();
  }

  function handleSelect(produto) {
    setProdutoSelecionado(produto);
    setNome(produto.nome);
    setQuantidade(String(produto.quantidade));
  }

  async function handleUpdate() {
    if (!produtoSelecionado) return;
    await updateProduto(db, produtoSelecionado.id, nome, quantidade);
    carregarProdutos();
    setProdutoSelecionado(null);
    setNome("");
    setQuantidade("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome do produto"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        placeholder="Quantidade"
        style={styles.input}
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="numeric"
      />

      <Button title="Adicionar" onPress={handleAdd} color="pink" />
      {produtoSelecionado && <Button title="Atualizar" onPress={handleUpdate}  color="pink"/>}

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Produto
            data={item}
            onDelete={() => handleDelete(item.id)}
            onSelect={() => handleSelect(item)}
            selecionado={produtoSelecionado?.id === item.id}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});











// import { SQLiteProvider } from 'expo-sqlite';
// import { IniciarBD } from './databases/iniciarBD';
// import { Index } from './inicial';

// export default function App() {
//   return (
//     <SQLiteProvider databaseName="meusDados.db" onInit={IniciarBD}>
//       <Index />
//     </SQLiteProvider>
//   );
// };




















































// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
