import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { GitHubUserDetails } from '../types/github';

export default function DetailsScreen({ route }: any) {
  const { username } = route.params;
  const [user, setUser] = useState<GitHubUserDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://api.github.com/users/${username}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [username]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (!user) return <Text>User not found.</Text>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
      <Text style={styles.name}>{user.name || user.login}</Text>
      <Text>{user.bio}</Text>
      <Text>Location: {user.location}</Text>
      <Text>Followers: {user.followers} | Following: {user.following}</Text>
      <Text>Public Repos: {user.public_repos}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 6 },
});