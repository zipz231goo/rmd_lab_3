import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import GameScreen from './screens/GameScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [tapEnabled, setTapEnabled] = useState(true);
  const [doubleTapEnabled, setDoubleTapEnabled] = useState(true);
  const [longPressEnabled, setLongPressEnabled] = useState(true);
  const [swipeEnabled, setSwipeEnabled] = useState(true);
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Game') {
              iconName = 'game-controller';
            } else if (route.name === 'Settings') {
              iconName = 'settings';
            }
            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },

          tabBarActiveTintColor: '#2e7d32',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Game">
          {() => (
            <GameScreen
              tapEnabled={tapEnabled}
              doubleTapEnabled={doubleTapEnabled}
              longPressEnabled={longPressEnabled}
              swipeEnabled={swipeEnabled}
              darkTheme={darkTheme}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Settings">
          {() => (
            <SettingsScreen
              tapEnabled={tapEnabled}
              setTapEnabled={setTapEnabled}

              doubleTapEnabled={doubleTapEnabled}
              setDoubleTapEnabled={setDoubleTapEnabled}

              longPressEnabled={longPressEnabled}
              setLongPressEnabled={setLongPressEnabled}

              swipeEnabled={swipeEnabled}
              setSwipeEnabled={setSwipeEnabled}

              darkTheme={darkTheme}
              setDarkTheme={setDarkTheme}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}