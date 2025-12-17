import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  FlatList,
} from 'react-native';
import { useState } from 'react';

const CreateScreen = ({ data, setdata }) => {
  const [itemName, setitemName] = useState('');
  const [stockAmt, setStockAmt] = useState('');
  const [isEdit, setisEdit] = useState(false)
  const [editItemId, seteditItemId] = useState(null)

  const handlerAddItem = () => {

    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: stockAmt,
    }

    setdata([...data, newItem]);
    setitemName('')
    setStockAmt('')
    setisEdit(false)
  }

  const deleteItemHandler = (id) => {
    setdata(data.filter((item) => item.id !== id));
  }

  const editItemHandler = (item) => {
    setisEdit(true);
    setitemName(item.name);
    setStockAmt(item.stock);
    seteditItemId(item.id);
  }

  const updateHandler = () => {
    setdata(data.map((item) => (
      item.id === editItemId ? {...item, name:itemName, stock: stockAmt} : item
    )))
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter an item name..."
        placeholderTextColor="#9e9797ff"
        style={styles.input}
        value={itemName}
        onChangeText={item => setitemName(item)}
      />

      <TextInput
        placeholder="Enter stock amount..."
        placeholderTextColor="#9e9797ff"
        style={styles.input}
        value={stockAmt}
        onChangeText={item => setStockAmt(item)}
      />

      <Pressable style={styles.button} onPress={() => isEdit ? updateHandler() : handlerAddItem()} >
        <Text style={styles.btnText}>{isEdit ? 'Edit Item' : 'Add Item'}</Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>Items in stock</Text>
        </View>

        <FlatList
          data={data}
          keyExtractor={item => item.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                { backgroundColor: item.stock < 10 ? '#FFCCCC' : '#D7F6BFFF' },
              ]}
            >
              <Text style={styles.itemText}>{item.name}</Text>
              

              <View style={{flexDirection: "row", gap:15}} >
                <Text style={styles.itemText}>{item.stock}</Text>

                <Pressable onPress={() => editItemHandler(item)}>
                   <Text style={styles.itemText}>Edit</Text>
                </Pressable>

                <Pressable onPress={() => deleteItemHandler(item.id)}>
                   <Text style={styles.itemText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    padding: '4%',
    gap: 10,
  },

  input: {
    borderWidth: 1.5,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderColor: '#7da75fff',
    borderRadius: 7,
  },

  button: {
    width: '25%',
    backgroundColor: '#CABFEEFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
    justifyContent: 'center',
    alignContent: 'center',
  },

  btnText: {
    color: '#323838ff',
    fontWeight: '500',
    fontSize: 15,
  },

  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },

  headingText: {
    fontWeight: '600',
    fontSize: 15.5,
    marginHorizontal: 5,
    marginVertical: 10,
  },

  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 10,
  },

  itemText: {
    fontWeight: '400',
    fontSize: 15,
  },
});
