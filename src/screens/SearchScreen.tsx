import React, { useState } from 'react';
import { View, TextInput, FlatList, Image, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { GitHubUser } from '../types/github';

export default function SearchScreen({ navigation }: any) {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<GitHubUser[]>([]);
  const [loading, setLoading] = useState(false);

  const searchUsers = async (text: string) => {
    setQuery(text);
    if (text.trim() === '') {
      setUsers([]);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(
        `https://api.github.com/search/users?q=${text}&page=1`
      );
      setUsers(res.data.items);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search GitHub users..."
        value={query}
        onChangeText={searchUsers}
      />
      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => navigation.navigate('Details', { username: item.login })}
          >
            <Image source={{ uri: item.avatar_url }} style={styles.avatar} />
            <Text style={styles.username}>{item.login}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  username: { fontSize: 16 },
});