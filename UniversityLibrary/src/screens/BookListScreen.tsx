import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useContext } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { BookContext } from '../context/BookContext';
import { RootStackParamList } from '../navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Catalog'>;

export default function BookListScreen() {
  const context = useContext(BookContext);
  const navigation = useNavigation<NavigationProp>();

  if (!context) return null;

  return (
    <View style={{ padding: 20 }}>
      <FlatList
        data={context.state.books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <TouchableOpacity
                style={{
                padding: 15,
                borderBottomWidth: 1,
                marginBottom: 10
                }}
                onPress={() =>
                navigation.navigate('Details', { bookId: item.id })
                }
            >
                <Text style={{ fontSize: 18 }}>{item.title}</Text>
                <Text>{item.author}</Text>
                <Text
                    style={{
                        marginTop: 5,
                        color: item.isCheckedOut ? 'red' : 'green'
                    }}
                    >
                    {item.isCheckedOut ? 'Checked Out' : 'Available'}
                </Text>
            </TouchableOpacity>
        )}
      />
    </View>
  );
}