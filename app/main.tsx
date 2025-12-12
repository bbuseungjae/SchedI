// app/(tabs)/index.tsx
import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

// Figma 이미지 URL들
const IMG_BG_1 =
  'https://www.figma.com/api/mcp/asset/a6f43d28-e6a9-4231-bea9-fa143aa934aa'; // image 28
const IMG_BG_2 =
  'https://www.figma.com/api/mcp/asset/d6e3d4d0-c95b-49ed-8761-af126b42717f'; // image 29
const IMG_PLUS_ICON =
  'https://www.figma.com/api/mcp/asset/a3f23634-5bee-4fcc-b2da-91e203a679e6'; // 플러스 버튼
const IMG_USER_ICON =
  'https://www.figma.com/api/mcp/asset/93444f04-4f7d-41cc-a444-76f80bb115c3'; // 유저 아이콘

export default function MainScreen() {
  const handlePressPlus = () => {
    console.log('Plus 버튼 클릭 (추후 연결)');
  };

  const handlePressUser = () => {
    console.log('User 버튼 클릭 (추후 연결)');
  };

  return (
    <View style={styles.container}>
      {/* 상단 오른쪽 아이콘들 */}
      <View style={styles.topIcons}>
        <TouchableOpacity onPress={handlePressPlus} style={styles.iconButton}>
          <Image source={{ uri: IMG_PLUS_ICON }} style={styles.iconImage} />
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePressUser} style={styles.iconButton}>
          <Image source={{ uri: IMG_USER_ICON }} style={styles.iconImage} />
        </TouchableOpacity>
      </View>

      {/* 중앙 텍스트 */}
      <View style={styles.titleWrapper}>
        <Text style={styles.subTitle}>은하 다람쥐</Text>
        <Text style={styles.mainTitle}>도토리 창고</Text>
      </View>

      {/* 가운데 병 + 다람쥐 그림 */}
      <View style={styles.illustrationWrapper}>
        <Image source={{ uri: IMG_BG_1 }} style={styles.bgImage} />
        <Image source={{ uri: IMG_BG_2 }} style={styles.fgImage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFAD1',
    paddingTop: 40,
  },
  topIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    gap: 16,
  },
  iconButton: {
    width: 48,
    height: 48,
  },
  iconImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  titleWrapper: {
    marginTop: 40,
    alignItems: 'center',
  },
  subTitle: {
    fontSize: 24,
    color: '#A48232',
  },
  mainTitle: {
    fontSize: 40,
    color: '#A48232',
  },
  illustrationWrapper: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  bgImage: {
    width: width * 1.1,
    height: width * 1.1,
    resizeMode: 'contain',
    position: 'absolute',
  },
  fgImage: {
    width: width * 0.9,
    height: width * 0.9,
    resizeMode: 'contain',
  },
});