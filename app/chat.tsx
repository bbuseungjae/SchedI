// app/chat.tsx
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type ChatMessage = {
  id: string;
  type: 'user' | 'bot';
  text: string;
};

export default function ChatScreen() {
  // 🔹 쿼리 파라미터 가져오기
  const params = useLocalSearchParams<{
    initialMessage?: string | string[];
  }>();

  const rawInitial = Array.isArray(params.initialMessage)
    ? params.initialMessage[0]
    : params.initialMessage;

  const initialText =
    typeof rawInitial === 'string' ? rawInitial.trim() : '';

  // 🔹 DEBUG용: 화면에 바로 보여줄 문자열 (지금은 사용 X)
  const debugJson = JSON.stringify(
    { params, rawInitial, initialText },
    null,
    2
  );

  // 🔹 첫 렌더 시 initialMessage 있으면 바로 messages에 넣기
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    initialText
      ? [
          {
            id: 'init-user',
            type: 'user',
            text: initialText,
          },
        ]
      : []
  );

  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    const text = inputText.trim();
    if (!text) return;

    setMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        type: 'user',
        text,
      },
    ]);

    setInputText('');
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />

      <View style={styles.container}>
        {/* 상단 헤더 (로고 + 아이콘들) */}
        <View style={styles.header}>
          <Image
            source={require('../assets/images/SchedI.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIconBox}>
              <Text style={styles.headerPlus}>+</Text>
            </TouchableOpacity>
            <Image
              source={require('../assets/images/bell_transparent.png')}
              style={styles.headerBell}
              resizeMode="contain"
            />
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.headerMenu}>☰</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 채팅 카드 */}
        <View style={styles.chatCard}>
          {/* 카드 상단 SchedI 아이콘 + 닫기 버튼 */}
          <View style={styles.cardTop}>
            <View style={styles.cardIconCircle}>
              <Image
                source={require('../assets/images/chat_schedI.png')}
                style={styles.cardIcon}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.cardTitle}>SchedI</Text>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.cardCloseButton}
            >
              <Text style={styles.cardCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* 구분선 */}
          <View style={styles.cardDivider} />

          {/* 채팅 목록 */}
          <ScrollView
            style={styles.messagesScroll}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map(msg =>
              msg.type === 'user' ? (
                // 사용자: 오른쪽 파란 말풍선
                <View key={msg.id} style={styles.botBubbleWrapper}>
                  <View style={styles.botBubbleRow}>
                    <View style={styles.botBubble}>
                      <Text style={styles.botText}>{msg.text}</Text>
                    </View>
                    <View style={styles.botBubbleTail} />
                  </View>
                </View>
              ) : (
                // 봇: 왼쪽 하늘색 말풍선 + SchedI 라벨
                <View key={msg.id} style={styles.userBubbleWrapper}>
                  <Text style={styles.botLabel}>SchedI</Text>
                  <View>
                    <View style={styles.userBubbleTail} />
                    <View style={styles.userBubble}>
                      <Text style={styles.userText}>{msg.text}</Text>
                    </View>
                  </View>
                </View>
              )
            )}
          </ScrollView>
        </View>

        {/* 하단 입력창 */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.inputText}
            placeholder="메세지를 입력하세요"
            placeholderTextColor="#979C9E"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.inputSendButton} onPress={handleSend}>
            <Text style={styles.inputSendArrow}>➤</Text>
          </TouchableOpacity>
        </View>

        {/* 홈 인디케이터 */}
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#9ADBF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: 393,
    height: 852,
    backgroundColor: '#9ADBF0',
    position: 'relative',
  },

  /* 헤더 */
  header: {
    position: 'absolute',
    top: 10,
    left: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 150,
    height: 200,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  // ✅ 플러스 버튼 살짝 키운 버전
  headerIconBox: {
    width: 44,          // 40 → 44
    height: 44,         // 40 → 44
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,    // 12 → 14
  },
  headerPlus: {
    fontSize: 28,       // 24 → 28
    color: '#FFFFFF',
  },
  // ✅ 종 아이콘 살짝 키움
  headerBell: {
    width: 32,          // 28 → 32
    height: 32,
    marginRight: 14,    // 12 → 14
  },
  // ✅ 햄버거 아이콘 크기 조정
  headerMenu: {
    fontSize: 28,       // 24 → 28
    color: '#FFFFFF',
  },

  /* 🔴 DEBUG 박스 (현재는 미사용) */
  debugBox: {
    position: 'absolute',
    top: 100,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 8,
    padding: 8,
    zIndex: 100,
  },
  debugTitle: {
    color: '#FF5555',
    fontWeight: '700',
    fontSize: 12,
    marginBottom: 4,
  },
  debugText: {
    color: '#FFFFFF',
    fontSize: 10,
  },

  /* 채팅 카드 */
  chatCard: {
    position: 'absolute',
    top: 150,
    left: 24,
    width: 345,
    height: 610,
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardTop: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconCircle: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  cardTitle: {
    marginTop: 50,
    fontSize: 10,
    color: '#7F7F7F',
  },
  cardCloseButton: {
    position: 'absolute',
    top: 10,            // 12 → 10
    right: 20,          // 18 → 20
  },
  cardCloseText: {
    fontSize: 22,       // 18 → 22
    color: '#7F7F7F',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16,
  },

  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  /* 왼쪽(봇) 말풍선 스타일 */
  userBubbleWrapper: {
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  userBubble: {
    maxWidth: 240,
    backgroundColor: '#9ADBF0',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userBubbleTail: {
    width: 12,
    height: 12,
    borderBottomLeftRadius: 12,
    backgroundColor: '#9ADBF0',
    marginLeft: 8,
    marginBottom: -6,
    transform: [{ rotate: '45deg' }],
  },
  userText: {
    fontSize: 11,
    color: '#FFFFFF',
    lineHeight: 15,
  },

  /* 오른쪽(사용자) 말풍선 스타일 */
  botBubbleWrapper: {
    marginBottom: 16,
  },
  botLabel: {
    fontSize: 9,
    color: '#7F7F7F',
    marginLeft: 8,
    marginBottom: 4,
  },
  botBubbleRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  botBubble: {
    maxWidth: 240,
    backgroundColor: '#278EFF',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  botBubbleTail: {
    width: 12,
    height: 12,
    borderBottomRightRadius: 12,
    backgroundColor: '#278EFF',
    marginRight: 8,
    marginBottom: -6,
    transform: [{ rotate: '-45deg' }],
  },
  botText: {
    fontSize: 11,
    color: '#FFFFFF',
    lineHeight: 15,
  },

  /* 하단 입력창 */
  inputBar: {
    position: 'absolute',
    left: 37,
    top: 708,
    width: 321,
    height: 50,            // 44 → 50
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: '#979C9E',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,  // 18 → 20
  },
  inputText: {
    flex: 1,
    fontSize: 13,          // 12 → 13
    color: '#000000',
  },
  inputSendButton: {
    marginLeft: 10,        // 8 → 10
  },
  inputSendArrow: {
    fontSize: 22,          // 18 → 22
    color: '#000000',
  },

  /* 홈 인디케이터 */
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
