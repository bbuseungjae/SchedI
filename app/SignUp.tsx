// app/signup.tsx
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

export default function SignUpScreen() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    console.log('SIGN UP', { id, password });
    // 회원가입 완료 후 탭 화면으로 이동 (원하는 경로로 수정 가능)
    router.replace('/(tabs)');
  };

  const handleGoLogin = () => {
    router.replace('/LogIn');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />

      {/* Figma 아트보드(393 x 852) 기준 컨테이너 */}
      <View style={styles.container}>
        {/* 필요하면 프레임 / 상태바 이미지를 여기 추가할 수 있음
        <Image source={require('../assets/frame-signup.png')} style={styles.frame} />
        <Image source={require('../assets/statusbar-signup.png')} style={styles.statusBar} />
        */}

        {/* SchedI 투명 로고 2 (left:44, top:34, size:323) */}
        <Image
          source={require('../assets/images/SchedI.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* "Sign UP" 타이틀 (가운데 정렬, 32px) */}
        <Text style={styles.title}>Sign UP</Text>

        {/* ID 라벨 (left:60, top:386) */}
        <Text style={styles.labelId}>ID</Text>

        {/* ID 입력 박스 (left:44, top:409, w:300, h:50) */}
        <View style={styles.inputBoxId}>
          <TextInput
            style={styles.input}
            value={id}
            onChangeText={setId}
          
            placeholderTextColor="#999999"
            autoCapitalize="none"
          />
        </View>

        {/* PASSWORD 라벨 (left:60, top:493.5) */}
        <Text style={styles.labelPw}>PASSWORD</Text>

        {/* PASSWORD 입력 박스 (left:44, top:519, w:300, h:50) */}
        <View style={styles.inputBoxPw}>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            
            placeholderTextColor="#999999"
            secureTextEntry
          />
        </View>

        {/* "DO YOU ALREADY HAVE AN ID? LOG IN" (중앙, top:635.5) */}
        <TouchableOpacity style={styles.loginTextWrapper} onPress={handleGoLogin}>
          <Text style={styles.loginText}>
            DO YOU ALREADY HAVE AN ID?{'  '}
            <Text style={styles.loginLink}>LOG IN</Text>
          </Text>
        </TouchableOpacity>

        {/* Sign UP 버튼 (left:44, top:652, w:300, h:51) */}
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpButtonText}>Sign UP</Text>
        </TouchableOpacity>

        {/* Home indicator (left:130, top:838, w:134, h:5) */}
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 전체 화면 (가운데에 393x852 박스 배치)
  root: {
    flex: 1,
    backgroundColor: '#9ADBF0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Figma 아트보드
  container: {
    width: 393,
    height: 852,
    backgroundColor: '#9ADBF0',
    position: 'relative',
  },

  // (선택) 프레임 / 상태바 이미지 자리
  frame: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 393,
    height: 852,
  },
  statusBar: {
    position: 'absolute',
    left: 55,
    top: 21.78,
    width: 302.328,
    height: 12.378,
  },

  // 로고
  logo: {
    position: 'absolute',
    left: 44,
    top: 50,
    width: 300,
    height: 350,
  },

  // "Sign UP" 타이틀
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

  // ID 라벨
  labelId: {
    position: 'absolute',
    left: 60,
    top: 386,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },

  // ID 입력 박스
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

  // PASSWORD 입력 박스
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

  // 공통 인풋 텍스트
  input: {
    fontSize: 16,
    color: '#000000',
  },

  // "이미 ID 있음? LOG IN"
  loginTextWrapper: {
    position: 'absolute',
    top: 635.5,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 10,
    color: '#000000',
  },
  loginLink: {
    color: '#0011FF',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },

  // Sign UP 버튼
  signUpButton: {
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
  signUpButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00BBFA',
  },

  // Home indicator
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
