import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import globalStyles from '../app/styles/globalstyles.ts'; // Adjust path if needed

const ANDROID_WIDTH = 360;
const ANDROID_HEIGHT = 800;

const SplashScreen = () => {
  const router = useRouter();

  useEffect(() => {
  const timer = setTimeout(() => {
    router.replace('/login');
  }, 2000);

  return () => clearTimeout(timer);
}, [router]);

  return (
    <View style={globalStyles.outerWrapper}>
      <View style={globalStyles.androidFrame}>
        {/* Main Red Shadow */}
        <LinearGradient
          colors={[
            'rgba(232, 6, 6, 0.15)',
            'rgba(169, 27, 27, 0.1)',
            'rgba(255, 0, 0, 0.05)',
            'rgba(255, 0, 0, 0.02)',
            'transparent',
          ]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0, y: 0 }}
          style={[globalStyles.rightShadow, localStyles.rightShadowOverride]}
        />

        {/* Smudged Top Fade */}
        <LinearGradient
          colors={['black', 'transparent']}
          style={globalStyles.topFade}
        />

        {/* Smudged Bottom Fade */}
        <LinearGradient
          colors={['transparent', 'black']}
          style={globalStyles.bottomFade}
        />

        {/* Text Block */}
        <View style={globalStyles.titleRow}>
          <Text style={[globalStyles.title, localStyles.titleOverride]}>
            Kmark’s
            <Text style={globalStyles.highlight}>GYM</Text>
          </Text>
          <Text style={[globalStyles.subtitle, localStyles.subtitleOverride]}>make a difference</Text>
        </View>
      </View>
    </View>
  );
};

export default SplashScreen;

const localStyles = StyleSheet.create({
  rightShadowOverride: {
    top: ANDROID_HEIGHT * 0.15,
    width: 380,
    height: ANDROID_HEIGHT * 0.7,
    opacity: 3.5,
  },
  titleOverride: {
    color: '#aaa', // Original splash screen title color
  },
  subtitleOverride: {
    fontSize: 19,
    textAlign: 'left',
    alignSelf: 'flex-end',
    paddingLeft: 109,
  },
});