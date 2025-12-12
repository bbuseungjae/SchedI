// app/index.tsx  (혹은 app/boot.tsx 로 쓰고 _layout에서 initialRouteName='boot' 설정해도 됨)
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';

export default function BootScreen() {
  // 🔹 부팅 후 일정 시간 지나면 로그인 화면으로 이동
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/LogIn'); 
    }, 1500); // 1.5초 후 이동 (원하면 시간 조절 가능)

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />

      {/* Figma 아트보드(393 x 852) 기준 컨테이너 */}
      <View style={styles.container}>
        {/* (선택) 전체 프레임 이미지 */}
        {/*
        <Image
          source={require('../assets/frame-boot.png')}
          style={styles.frame}
          resizeMode="stretch"
        />
        */}

        {/* (선택) 상단 status bar 이미지 */}
        {/*
        <Image
          source={require('../assets/statusbar-boot.png')}
          style={styles.statusBar}
          resizeMode="contain"
        />
        */}

        {/* SchedI 투명 로고 1 (left:34, top:266, size:335) */}
        <Image
          source={require('../assets/images/SchedI.png')} // 🔁 네가 실제 저장한 로고 경로
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Home indicator (left:130, top:838, w:134, h:5) */}
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 화면 전체 가운데 정렬
  root: {
    flex: 1,
    backgroundColor: '#9ADBF0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Figma 아트보드(393 x 852)
  container: {
    width: 393,
    height: 852,
    backgroundColor: '#9ADBF0',
    position: 'relative',
  },

  // (옵션) 프레임 이미지
  frame: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 393,
    height: 852,
  },

  // (옵션) status bar 이미지
  statusBar: {
    position: 'absolute',
    left: 55,
    top: 21.78,
    width: 302.328,
    height: 12.378,
  },

  // 가운데 로고
  logo: {
    position: 'absolute',
    left: 34,
    top: 266,
    width: 335,
    height: 335,
  },

  // 하단 홈 인디케이터
  homeIndicator: {
    position: 'absolute',
    left: 130,
    top: 838,
    width: 134,
    height: 5,
    backgroundColor: '#000000',
    borderRadius: 100,
  },
});
