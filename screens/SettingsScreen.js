import {
  View,
  Text,
  StyleSheet,
  Switch,
} from 'react-native';

const lightTheme = {
  background: '#e8f5e9',
  card: '#ffffff',
  text: '#1b5e20',
};

const darkMode = {
  background: '#121212',
  card: '#1e1e1e',
  text: '#ffffff',
};

export default function SettingsScreen({

  tapEnabled,
  setTapEnabled,

  doubleTapEnabled,
  setDoubleTapEnabled,

  longPressEnabled,
  setLongPressEnabled,

  swipeEnabled,
  setSwipeEnabled,

  darkTheme,
  setDarkTheme,

}) {
  
  const theme = darkTheme
  ? darkMode
  : lightTheme;

  return (

    <View 
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            color: theme.text,
          },
        ]}
      >
        Gesture Settings
      </Text>

      <View
        style={[
          styles.settingRow,
          {
            backgroundColor: theme.card,
          },
        ]}
      >

        <Text
          style={[
            styles.settingText,
            {
              color: theme.text,
            },
          ]}
        >
          Enable Tap
        </Text>

        <Switch
          value={tapEnabled}
          onValueChange={setTapEnabled}
        />

      </View>

      <View
        style={[
          styles.settingRow,
          {
            backgroundColor: theme.card,
          },
        ]}
      >

        <Text
          style={[
            styles.settingText,
            {
              color: theme.text,
            },
          ]}
        >
          Enable Double Tap
        </Text>

        <Switch
          value={doubleTapEnabled}
          onValueChange={setDoubleTapEnabled}
        />

      </View>

      <View
        style={[
          styles.settingRow,
          {
            backgroundColor: theme.card,
          },
        ]}
      >

        <Text
          style={[
            styles.settingText,
            {
              color: theme.text,
            },
          ]}
        >
          Enable Long Press
        </Text>

        <Switch
          value={longPressEnabled}
          onValueChange={setLongPressEnabled}
        />

      </View>

      <View
        style={[
          styles.settingRow,
          {
            backgroundColor: theme.card,
          },
        ]}
      >

        <Text
          style={[
            styles.settingText,
            {
              color: theme.text,
            },
          ]}
        >
          Enable Swipe
        </Text>

        <Switch
          value={swipeEnabled}
          onValueChange={setSwipeEnabled}
        />

      </View>

      <View
        style={[
          styles.settingRow,
          {
            backgroundColor: theme.card,
          },
        ]}
      >
        <Text
          style={[
            styles.settingText,
            {
              color: theme.text,
            },
          ]}
        >
          Dark Theme
        </Text>

        <Switch
          value={darkTheme}
          onValueChange={setDarkTheme}
        />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#e8f5e9',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    // color: '#1b5e20',
    marginBottom: 40,
  },

  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'white',
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
  },

  settingText: {
    fontSize: 18,
  },

});