import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ route, navigation }) {
  const { userId } = route.params;

  return (
    <View>
      <Text>Profile Screen</Text>
      <Text>User ID: {userId}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}