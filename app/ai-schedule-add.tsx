// app/ai-schedule-add.tsx
import React from 'react';
import {
    Image,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

// === Figma에서 가져온 이미지 Asset URL들 ===
const IMG_SPIRAL_CALENDAR =
  'https://www.figma.com/api/mcp/asset/3df9b968-c1de-43a8-aba7-02c69bce84b9';
const IMG_SCHEDI_LOGO =
  'https://www.figma.com/api/mcp/asset/3775421c-1289-46ea-b795-323e75753d08';
const IMG_STATUS_BAR =
  'https://www.figma.com/api/mcp/asset/06d7cf16-8d53-4804-a5be-6ce0a1ed537c';
const IMG_MICROPHONE =
  'https://www.figma.com/api/mcp/asset/20152dbf-e552-48db-a012-a9bb6f254c43';
const IMG_ICON_WORK =
  'https://www.figma.com/api/mcp/asset/e71b6020-7c5e-4c85-bd14-51549a53a436';
const IMG_ICON_RED =
  'https://www.figma.com/api/mcp/asset/eb407950-9f5b-4125-bc07-f0a5bb54e6df';
const IMG_ICON_PURPLE =
  'https://www.figma.com/api/mcp/asset/f8c0126c-3e86-458b-b46c-324386778f2a';
const IMG_SUMMARY_BG =
  'https://www.figma.com/api/mcp/asset/6368c5e9-4ee3-4e5a-9a2f-6651df7b9c14';
const IMG_SUMMARY_AVATAR =
  'https://www.figma.com/api/mcp/asset/64b8117a-af38-4278-83ef-68b7def395c3';

// 필요하면 폰 프레임 이미지도 쓸 수 있음 (지금은 생략해서 실제 기기 사이즈에 맞춤)
// const IMG_FRAME = 'https://www.figma.com/api/mcp/asset/b7883771-21bb-4231-a176-8b47ba28ff36';

function AiScheduleAdd() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />
      <View style={styles.root}>
        {/* 상단 상태바 (Figma 이미지 그대로) */}
        <View style={styles.statusBarContainer}>
          <Image source={{ uri: IMG_STATUS_BAR }} style={styles.statusBarImage} />
        </View>

        {/* 로고 + 플러스 버튼 */}
        <View style={styles.headerRow}>
          <Image source={{ uri: IMG_SCHEDI_LOGO }} style={styles.logo} />
          <TouchableOpacity style={styles.plusButton}>
            <View style={styles.plusBox}>
              <View style={styles.plusLineHorizontal} />
              <View style={styles.plusLineVertical} />
            </View>
          </TouchableOpacity>
        </View>

        {/* 메인 콘텐츠 영역 */}
        <View style={styles.mainArea}>
          {/* 1. 달력 카드 (10월 + Today/Tomorrow 일정) */}
          <View style={styles.calendarCard}>
            {/* 10월 타이틀 */}
            <View style={styles.monthHeader}>
              <Text style={styles.monthText}>10월</Text>
            </View>

            {/* 요일 헤더 (일~토) */}
            <View style={styles.weekdayRow}>
              <Text style={[styles.weekdayText, { color: '#FF383C' }]}>일</Text>
              <Text style={styles.weekdayText}>월</Text>
              <Text style={styles.weekdayText}>화</Text>
              <Text style={styles.weekdayText}>수</Text>
              <Text style={styles.weekdayText}>목</Text>
              <Text style={styles.weekdayText}>금</Text>
              <Text style={[styles.weekdayText, { color: '#0088FF' }]}>토</Text>
            </View>

            {/* 날짜 그리드는 Figma처럼 100% 동일하게 구성하려면
                모든 셀을 수기로 맞춰야 해서,
                여기서는 Today 기준이 되는 "02"만 강조해서 표시 */}
            <View style={styles.datesRow}>
              <View style={styles.dateCellEmpty} />
              <View style={styles.dateCellSelected}>
                <Text style={styles.dateSelectedText}>02</Text>
              </View>
              <View style={styles.dateCellEmpty} />
              <View style={styles.dateCellEmpty} />
              <View style={styles.dateCellEmpty} />
              <View style={styles.dateCellEmpty} />
              <View style={styles.dateCellEmpty} />
            </View>

            {/* Today 섹션 */}
            <View style={styles.sectionHeader}>
              <Image
                source={{ uri: IMG_SPIRAL_CALENDAR }}
                style={styles.sectionIcon}
              />
              <Text style={styles.sectionTitle}>Today</Text>
            </View>

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLeft}>
                <Image source={{ uri: IMG_ICON_WORK }} style={styles.scheduleDot} />
                <Text style={styles.scheduleName}>클라이언트 A 시안 피드백 미팅</Text>
              </View>
              <Text style={styles.scheduleTime}>10:00</Text>
            </View>

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLeft}>
                <Image source={{ uri: IMG_ICON_RED }} style={styles.scheduleDot} />
                <Text style={[styles.scheduleName, { color: '#BE1A1A' }]}>
                  견적 · 예산 검토
                </Text>
              </View>
              <Text style={styles.scheduleTime}>14:00</Text>
            </View>

            {/* Tomorrow 섹션 */}
            <View style={[styles.sectionHeader, { marginTop: 16 }]}>
              <Image
                source={{ uri: IMG_SPIRAL_CALENDAR }}
                style={styles.sectionIcon}
              />
              <Text style={styles.sectionTitle}>Tomorrow</Text>
            </View>

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLeft}>
                <Image source={{ uri: IMG_ICON_WORK }} style={styles.scheduleDot} />
                <Text style={styles.scheduleName}>클라이언트 C 작업 점검</Text>
              </View>
              <Text style={styles.scheduleTime}>13:00</Text>
            </View>

            <View style={styles.scheduleRow}>
              <View style={styles.scheduleLeft}>
                <Image source={{ uri: IMG_ICON_PURPLE }} style={styles.scheduleDot} />
                <Text style={[styles.scheduleName, { color: '#341D76' }]}>
                  자기계발
                </Text>
              </View>
              <Text style={styles.scheduleTime}>19:00</Text>
            </View>
          </View>

          {/* 2. AI가 만든 일정 요약 카드 */}
          <View style={styles.aiSummaryWrapper}>
            {/* 왼쪽 보라색 동그라미 + 텍스트 + 시간은
                Figma 기준: "병원 예약 전화하기" 15:00 */}
            <View style={styles.aiSummaryHeaderRow}>
              <View style={styles.purpleDot} />
              <Text style={styles.aiSummaryHeaderText}>병원 예약 전화하기</Text>
              <View style={{ flex: 1 }} />
              <Text style={styles.aiSummaryHeaderTime}>15:00</Text>
            </View>

            {/* 카드 전체 배경 */}
            <Image source={{ uri: IMG_SUMMARY_BG }} style={styles.summaryBg} />

            {/* 카드 안 내용들 */}
            <View style={styles.summaryContent}>
              <View style={styles.summaryTagRow}>
                <View style={styles.summaryTagIconCircle} />
                <Text style={styles.summaryTagText}>업무</Text>
              </View>

              <Text style={styles.summaryAiTitle}>AI 자동 등록 완료</Text>
              <Text style={styles.summaryMainTitle}>클라이언트 C 작업</Text>

              <Text style={styles.summaryLine}>
                작업 일정: 📅 2025년 10월 11일 (수) ⏰ 14:00 - 17:00
              </Text>
              <Text style={styles.summaryLine}>
                예비 작업 📅 2025년 10월 13일 (금) ⏰ 10:00 - 12:00
              </Text>

              <Image
                source={{ uri: IMG_SUMMARY_AVATAR }}
                style={styles.summaryAvatar}
              />
            </View>
          </View>
        </View>

        {/* 3. 하단 메세지 입력 바 */}
        <View style={styles.messageBarWrapper}>
          <View style={styles.messageInputContainer}>
            <TextInput
              placeholder="메세지를 입력하세요"
              placeholderTextColor="#979C9E"
              style={styles.textInput}
            />
            <Image source={{ uri: IMG_MICROPHONE }} style={styles.micIcon} />
          </View>

          <TouchableOpacity style={styles.sendButton}>
            {/* 실제 아이콘은 SVG/이미지로 넣어도 되고, 지금은 간단한 화살표 느낌으로 */}
            <View style={styles.sendArrow} />
          </TouchableOpacity>
        </View>

        {/* 홈 인디케이터 (iPhone 하단) */}
        <View style={styles.homeIndicator} />
      </View>
    </SafeAreaView>
  );
}

export default AiScheduleAdd;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#9ADBF0',
  },
  root: {
    flex: 1,
    backgroundColor: '#9ADBF0',
    alignItems: 'center',
  },
  statusBarContainer: {
    width: 302,
    height: 13,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'stretch',
  },
  headerRow: {
    width: '100%',
    paddingHorizontal: 22,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    width: 140,
    height: 48,
    resizeMode: 'contain',
  },
  plusButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#008075',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusBox: {
    width: 18,
    height: 18,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusLineHorizontal: {
    position: 'absolute',
    width: 12,
    height: 1.5,
    backgroundColor: '#008075',
  },
  plusLineVertical: {
    position: 'absolute',
    width: 1.5,
    height: 12,
    backgroundColor: '#008075',
  },
  mainArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    marginTop: 16,
  },
  calendarCard: {
    width: 321,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 20,
    elevation: 5,
  },
  monthHeader: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  monthText: {
    fontSize: 18,
    color: '#333333',
    fontFamily: 'System',
    fontWeight: '600',
  },
  weekdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  weekdayText: {
    fontSize: 10,
    color: '#333333',
  },
  datesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  dateCellEmpty: {
    width: 22,
    height: 22,
  },
  dateCellSelected: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0C41FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateSelectedText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  sectionIcon: {
    width: 18,
    height: 18,
    marginRight: 8,
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 2,
    justifyContent: 'space-between',
  },
  scheduleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginRight: 4,
  },
  scheduleDot: {
    width: 8,
    height: 8,
    marginRight: 4,
  },
  scheduleName: {
    fontSize: 10,
    color: '#2C5A41',
    fontWeight: '600',
  },
  scheduleTime: {
    fontSize: 10,
    color: '#333333',
  },

  aiSummaryWrapper: {
    width: 358,
    marginTop: 16,
  },
  aiSummaryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    paddingHorizontal: 6,
  },
  purpleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CB30E0',
    marginRight: 4,
  },
  aiSummaryHeaderText: {
    fontSize: 10,
    color: '#CB30E0',
    fontWeight: '700',
  },
  aiSummaryHeaderTime: {
    fontSize: 10,
    color: '#333333',
  },
  summaryBg: {
    width: '100%',
    height: 273,
    resizeMode: 'stretch',
  },
  summaryContent: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: 273,
    paddingHorizontal: 40,
    paddingTop: 38,
  },
  summaryTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 100,
    height: 35,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A1A1A1',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
  },
  summaryTagIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#000000',
    marginRight: 6,
  },
  summaryTagText: {
    fontSize: 13,
    color: '#000000',
  },
  summaryAiTitle: {
    marginTop: 12,
    fontSize: 17,
    color: '#000000',
  },
  summaryMainTitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#000000',
  },
  summaryLine: {
    marginTop: 8,
    fontSize: 13,
    color: '#000000',
  },
  summaryAvatar: {
    position: 'absolute',
    left: 24,
    bottom: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
  },

  messageBarWrapper: {
    width: 321,
    height: 76,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 48,
    borderWidth: 1.5,
    borderColor: '#979C9E',
    paddingHorizontal: 20,
    height: 45,
    flex: 1,
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 10,
    color: '#000000',
  },
  micIcon: {
    width: 24,
    height: 24,
    marginLeft: 8,
    resizeMode: 'contain',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendArrow: {
    width: 18,
    height: 18,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#333333',
    transform: [{ rotate: '-45deg' }],
  },
  homeIndicator: {
    width: 134,
    height: 5,
    borderRadius: 100,
    backgroundColor: '#000000',
    marginBottom: 8,
  },
});
