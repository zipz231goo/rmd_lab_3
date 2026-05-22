import { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable
} from 'react-native';


import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  Directions
} from 'react-native-gesture-handler';

import Animated, {
  runOnJS,
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

const lightTheme = {
  background: '#e8f5e9',
  text: '#1b5e20',
  secondaryText: '#2e7d32',
  card: '#ffffff',
  button: '#43a047',
  buttonText: '#ffffff',
};

const darkMode = {
  background: '#121212',
  text: '#ffffff',
  secondaryText: '#bdbdbd',
  card: '#1e1e1e',
  button: '#2e7d32',
  buttonText: '#ffffff',
};


export default function GameScreen({
    tapEnabled,
    doubleTapEnabled,
    longPressEnabled,
    swipeEnabled,
    darkTheme,
  }) {

  const [score, setScore] = useState(0);
  const level = Math.floor(score / 20) + 1;
  const isWinner = score >= 100;
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const randomPoints = Math.floor(Math.random() * 21) + 5;

  const theme = darkTheme
  ? darkMode
  : lightTheme;

  const addScore = (value) => {
    setScore((prev) => prev + value);
  };

  // Single tap
  const tapGesture = Gesture.Tap()
    .onEnd(() => {
      if (tapEnabled) {
        runOnJS(addScore)(1);
      }
    });

  // Double tap
  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (doubleTapEnabled) {
        runOnJS(addScore)(5);
      }
    });

  // Long press
  const longPressGesture = Gesture.LongPress()
    .minDuration(3000)
    .onEnd(() => {
      if (longPressEnabled) {
        runOnJS(addScore)(randomPoints);
      }
    });

  // Combining gestures
  const combinedGesture = Gesture.Exclusive(
    doubleTapGesture,
    longPressGesture,
    tapGesture
  );

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = event.scale;
      if (event.scale > 1.5) {
        runOnJS(addScore)(15);
      }
    });

  const flingRightGesture = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onEnd(() => {
      if (swipeEnabled) {
        runOnJS(addScore)(20);
      }
    });
  const flingLeftGesture = Gesture.Fling()
    .direction(Directions.LEFT)
    .onEnd(() => {
      if (swipeEnabled) {
        runOnJS(addScore)(-10);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  return (

    <GestureHandlerRootView style={{ flex: 1 }}>

      <View
        style={[
          styles.container,

          {
            backgroundColor: theme.background,
          },
        ]}
      >

        {
          isWinner && (

            <View
              style={[
                styles.winnerBox,
                {
                  backgroundColor: theme.card,
                },
              ]}
            >

              <Text
                style={[
                  styles.winnerTitle,
                  {
                    color: theme.text,
                  },
                ]}
              >
                You Win!
              </Text>

              <Text
                style={[
                  styles.winnerText,
                  {
                    color: theme.secondaryText,
                  },
                ]}
              >
                100 points collected successfully
              </Text>

            </View>

          )
        }

        <Text
          style={[
            styles.title,
            {
              color: theme.text,
            },
          ]}
        >
          Clicker Game
        </Text>

        <Text
          style={[
            styles.score,

            {
              color: theme.text
            },
          ]}
        >
          Score: {score}
        </Text>

        <Text
          style={[
            styles.level,

            {
              color: theme.secondaryText
            },
          ]}
        >
          Level: {level}
        </Text>

        <GestureDetector gesture={Gesture.Simultaneous(
            combinedGesture,
            panGesture,
            pinchGesture,
            flingRightGesture,
            flingLeftGesture
          )}
        >

          <Animated.View
            style={[
              styles.circle,
              {
                backgroundColor: theme.button,
              },
              animatedStyle,
            ]}
          >

            <Text style={[
              styles.circleText,
              {
                color: theme.buttonText,
              }
            ]}
            >
              TAP
            </Text>

          </Animated.View>

        </GestureDetector>

        <Pressable
          style={[
            styles.resetButton,
            {
              backgroundColor: theme.button,
            },
          ]}
          onPress={() => {
            setScore(0);
            scale.value = 1;
            translateX.value = 0;
            translateY.value = 0;
          }}
        >
          <Text style={styles.resetText}>
            RESET
          </Text>

        </Pressable>

        <Text
          style={[
            styles.info,
            {
              color: theme.secondaryText,
            },
          ]}
        >
          Tap = +1
        </Text>

        <Text
          style={[
            styles.info,
            {
              color: theme.secondaryText,
            },
          ]}
        >
          Double Tap = +5
        </Text>

        <Text
          style={[
            styles.info,
            {
              color: theme.secondaryText,
            },
          ]}
        >
          Long Press = +10
        </Text>

      </View>

    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#e8f5e9',
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    // color: '#1b5e20',
    marginBottom: 16,
  },

  score: {
    fontSize: 30,
    marginBottom: 16,
  },

  circle: {
    width: 140,
    height: 140,
    borderRadius: 90,
    // backgroundColor: '#43a047',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
  },

  circleText: {
    fontSize: 32,
    // color: 'white',
    fontWeight: 'bold',
  },

  info: {
    marginTop: 15,
    fontSize: 18,
  },

  level: {
    fontSize: 24,
    // color: '#2e7d32',
    marginBottom: 16,
    fontWeight: 'bold',
  },

  resetButton: {
    marginTop: 16,
    // backgroundColor: '#1b5e20',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
  },

  resetText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  winnerBox: {
    marginTop: 20,
    // backgroundColor: '#c8e6c9',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
    width: '75%',
  },

  winnerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    // color: '#1b5e20',
    marginBottom: 4,
  },

  winnerText: {
    fontSize: 15,
    // color: '#2e7d32',
    textAlign: 'center',
  },
});