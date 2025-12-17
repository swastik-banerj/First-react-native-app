import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useState } from 'react';
import AllItems from './AllItems';
import CreateScreen from './CreateScreen';


const HomeScreen = () => {
  const [view, setView] = useState('CreateScreen');
  const [data, setdata] = useState([
  { id: 1, name: 'Wheat', stock: 5, unit: 'kg' },
  { id: 2, name: 'Rice', stock: 10, unit: 'kg' },
  { id: 3, name: 'Barley', stock: 15, unit: 'kg' },
  { id: 4, name: 'Corn', stock: 2, unit: 'kg' },
]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.btnContainer}>
        <Pressable
          style={[
            styles.button,
            view === 'AllItems' ? { backgroundColor: '#72C372FF' } : null,
          ]}
          onPress={() => setView('AllItems')}
        >
          <Text
            style={[
              styles.btnText,
              view === 'AllItems' ? { color: 'white' } : null,
            ]}
          >
            All Items
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            view === 'LowStock' ? { backgroundColor: '#72C372FF' } : null,
          ]}
          onPress={() => setView('LowStock')}
        >
          <Text
            style={[
              styles.btnText,
              view === 'LowStock' ? { color: 'white' } : null,
            ]}
          >
            Low Stock
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            view === 'Create' ? { backgroundColor: '#72C372FF' } : null,
          ]}
          onPress={() => setView('Create')}
        >
          <Text
            style={[
              styles.btnText,
              view === 'Create' ? { color: 'white' } : null,
            ]}
          >
            Create
          </Text>
        </Pressable>
      </View>

      {view === 'AllItems' && <AllItems data={data} />}
      {view === 'LowStock' && <AllItems data={data.filter((item) => item.stock < 10)} />}
      {view === 'Create' && <CreateScreen data={data} setdata={setdata} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    paddingTop: '15%',
    paddingLeft: '5%',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4e3333ff',
  },

  btnContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  button: {
    marginVertical: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#72C372FF',
  },

  btnText: {
    color: '#72C372FF',
    fontSize: 15,
  },
});
