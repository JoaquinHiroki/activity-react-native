import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import countriesData from './countries.json';
import { useEffect, useState } from 'react';

type Country = {
  name: string;
  continent: string;
  attendingworldcup: boolean;
  cities: string[];
};

export default function App() {
  const [countries, setCountries] = useState<Country[]>([]);

  useEffect(() => {
    setCountries(countriesData);
  }, []);

  const handlePress = (country: Country) => {
    Alert.alert(
      country.name,
      `Continent: ${country.continent}\nAttending World Cup: ${country.attendingworldcup ? 'Yes' : 'No'}\nCities: ${country.cities.join(', ')}`
    );
  };

  return (
    <View style={styles.container}>
      <Text>Countries: {countries.length}</Text>
      <FlatList
        data={countries}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item)}>
            <Text style={styles.item}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60, 
    width: '100%',
  },
  item: {
    fontSize: 18,
    marginVertical: 4,
    textAlign: 'center', 
  },
});
