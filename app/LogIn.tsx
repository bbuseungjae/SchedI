// app/login.tsx
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function LoginScreen() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    console.log('LOGIN', { id, password });

    // 로그인 성공 시 탭 화면으로 이동 (원하는 경로로 바꿔도 됨)
    router.replace('/(tabs)');
  };

  const handleSignUp = () => {
    // 나중에 회원가입 화면 만들면 /signup 으로 이동
    router.push('/SignUp');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />

      {/* Figma 아트보드 크기 기준 컨테이너 (393 x 852) */}
      <View style={styles.container}>
        {/* 프레임 이미지를 쓰고 싶으면 주석 해제해서 사용
        <Image
          source={require('../assets/frame-login.png')}
          style={styles.frame}
          resizeMode="stretch"
        />
        */}

        {/* 상단 상태바 (원하면 이미지로 넣고, 아니면 생략 가능) */}
        {/* 
        <Image
          source={require('../assets/statusbar-login.png')}
          style={styles.statusBar}
          resizeMode="contain"
        />
        */}

        {/* SchedI 투명 로고 2 (Figma: left 44, top 34, size 323) */}
        <Image
          // 이 경로는 네가 저장한 파일명에 맞게 수정해줘!
          source={require('../assets/images/SchedI.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* LOG IN 타이틀 (Figma: 중앙, text 32px) */}
        <Text style={styles.title}>LOG IN</Text>

        {/* ID 라벨 (Figma: left 60, top 386 근처) */}
        <Text style={styles.labelId}>ID</Text>

        {/* ID 입력 박스 (Figma: left 44, top 409, w 300, h 50) */}
        <View style={styles.inputBoxId}>
          <TextInput
            style={styles.input}
            value={id}
            onChangeText={setId}
            
            placeholderTextColor="#999999"
            autoCapitalize="none"
          />
        </View>

        {/* PASSWORD 라벨 (Figma: left 60, top 493.5 근처) */}
        <Text style={styles.labelPw}>PASSWORD</Text>

        {/* PASSWORD 입력 박스 (Figma: left 44, top 519, w 300, h 50) */}
        <View style={styles.inputBoxPw}>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            
            placeholderTextColor="#999999"
            secureTextEntry
          />
        </View>

        {/* 회원가입 유도 문구 (Figma: 가운데, top 635.5) */}
        <TouchableOpacity style={styles.signUpWrapper} onPress={handleSignUp}>
          <Text style={styles.signUpText}>
            DO YOU NOT HAVE AN ID YET?{'  '}
            <Text style={styles.signUpLink}>SIGN UP</Text>
          </Text>
        </TouchableOpacity>

        {/* LOG IN 버튼 (Figma: 박스 left 44, top 652, w 300, h 51) */}
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>LOG IN</Text>
        </TouchableOpacity>

        {/* Home indicator (Figma: left 130, top 838, w 134, h 5) */}
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 화면 전체
  root: {
    flex: 1,
    backgroundColor: '#9ADBF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Figma 아트보드 (393 x 852)
  container: {
    width: 393,
    height: 852,
    backgroundColor: '#9ADBF0',
    position: 'relative',
  },

  // (선택) 전체 프레임 이미지
  frame: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 393,
    height: 852,
  },

  // (선택) 상단 상태바 이미지
  statusBar: {
    position: 'absolute',
    left: 55,
    top: 21.78,
    width: 302.328,
    height: 12.378,
  },

  // 로고: left 44, top 34, size 323
  logo: {
    position: 'absolute',
    left: 44,
    top: 50,
    width: 300,
    height: 350, // 세로는 살짝 줄여서 위·아래 겹침 방지
  },

  // LOG IN 타이틀: 중앙 정렬
  title: {
    position: 'absolute',
    top: 342.5,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
  },

  // ID 라벨: Figma 값 기준
  labelId: {
    position: 'absolute',
    left: 60,
    top: 386,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },

  // ID 박스: left 44, top 409, w 300, h 50
  inputBoxId: {
    position: 'absolute',
    left: 44,
    top: 409,
    width: 300,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0.3,
    borderColor: '#000000',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  // PASSWORD 라벨
  labelPw: {
    position: 'absolute',
    left: 60,
    top: 493.5,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },

  // PASSWORD 박스: left 44, top 519, w 300, h 50
  inputBoxPw: {
    position: 'absolute',
    left: 44,
    top: 519,
    width: 300,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0.3,
    borderColor: '#000000',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  input: {
    fontSize: 16,
    color: '#000000',
  },

  // 회원가입 텍스트: 가운데
  signUpWrapper: {
    position: 'absolute',
    top: 635.5,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 10,
    color: '#000000',
  },
  signUpLink: {
    color: '#0011FF',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },

  // LOGIN 버튼
  loginButton: {
    position: 'absolute',
    left: 44,
    top: 652,
    width: 300,
    height: 51,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00BEFF',
  },

  // Home indicator (하단 바)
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
