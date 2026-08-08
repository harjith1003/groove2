import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

const Tab = createBottomTabNavigator();

function Screen({ label }: { label: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>{label}</Text>
    </View>
  );
}

export default function RootNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Library">
        {() => <Screen label="Library" />}
      </Tab.Screen>

      <Tab.Screen name="NowPlaying">
        {() => <Screen label="Now Playing" />}
      </Tab.Screen>

      <Tab.Screen name="Queue">
        {() => <Screen label="Queue" />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}