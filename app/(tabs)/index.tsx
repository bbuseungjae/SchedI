// app/(tabs)/index.tsx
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

export default function MainScreen() {
  const [message, setMessage] = useState('');
  const isTyping = message.trim().length > 0;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleChatAction = () => {
    if (!isTyping) {
      console.log('Start voice input');
    } else {
      const text = message.trim();
      if (!text) return;

      // 🔹 /chat 화면으로 initialMessage 같이 전달
      router.push({
        pathname: '/chat',
        params: { initialMessage: text },
      });

      setMessage('');
    }
  };

  /** 🔹 Figma 달력 구조: 10월, 6줄 그리드 + 02 하이라이트 */
  const year = 2023;
  const monthIndex = 9;
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const prevMonthDays = new Date(year, monthIndex, 0).getDate();

  const calendarRows: { day: number; inCurrentMonth: boolean; weekday: number }[][] = [];
  for (let week = 0; week < 6; week++) {
    const row: { day: number; inCurrentMonth: boolean; weekday: number }[] = [];
    for (let weekday = 0; weekday < 7; weekday++) {
      const cellIndex = week * 7 + weekday;
      const dateNumber = cellIndex - firstDay + 1;

      if (dateNumber <= 0) {
        row.push({
          day: prevMonthDays + dateNumber,
          inCurrentMonth: false,
          weekday,
        });
      } else if (dateNumber > daysInMonth) {
        row.push({
          day: dateNumber - daysInMonth,
          inCurrentMonth: false,
          weekday,
        });
      } else {
        row.push({
          day: dateNumber,
          inCurrentMonth: true,
          weekday,
        });
      }
    }
    calendarRows.push(row);
  }

  const selectedDate = 2;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#9ADBF0" />

      <View style={styles.container}>
        {/* =================== 헤더 =================== */}
        <View style={styles.header}>
          <Image
            source={require('../../assets/images/SchedI.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.plusButton}>
              <Text style={styles.plusText}>+</Text>
            </TouchableOpacity>

            <View style={styles.notificationWrapper}>
              <Image
                source={require('../../assets/images/bell_transparent.png')}
                style={styles.notificationIcon}
                resizeMode="contain"
              />
            </View>

            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setIsSidebarOpen(true)}
            >
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* =================== 메인 카드 =================== */}
        <View style={styles.mainCard}>
          <Text style={styles.monthText}>10월</Text>

          {/* Small Calendar */}
          <View style={styles.smallCalendar}>
            <View style={styles.weekdayRow}>
              {['일', '월', '화', '수', '목', '금', '토'].map((d, idx) => (
                <Text
                  key={d}
                  style={[
                    styles.weekdayText,
                    idx === 0 && styles.weekdaySun,
                    idx === 6 && styles.weekdaySat,
                  ]}
                >
                  {d}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarRows.map((row, rowIdx) => (
                <View key={rowIdx} style={styles.weekRow}>
                  {row.map((cell, colIdx) => {
                    const isSelected = cell.inCurrentMonth && cell.day === selectedDate;
                    const isSunday = colIdx === 0;
                    const isSaturday = colIdx === 6;
                    const outside = !cell.inCurrentMonth;

                    if (isSelected) {
                      return (
                        <View key={colIdx} style={styles.dayCell}>
                          <View style={styles.dateCircle}>
                            <Text style={styles.dateCircleText}>
                              {String(cell.day).padStart(2, '0')}
                            </Text>
                          </View>
                        </View>
                      );
                    }

                    return (
                      <View key={colIdx} style={styles.dayCell}>
                        <Text
                          style={[
                            styles.dayText,
                            isSunday && !outside && styles.daySunday,
                            isSaturday && !outside && styles.daySaturday,
                            outside && styles.dayOutside,
                          ]}
                        >
                          {cell.day}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          </View>

          {/* Today */}
          <View style={styles.todaySection}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionIcon}>📅</Text>
              <Text style={styles.sectionTitle}>Today</Text>
            </View>

            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={[styles.taskDot, { backgroundColor: '#2C5A41' }]} />
                <Text style={[styles.taskText, { color: '#2C5A41' }]}>
                  클라이언트 A 시안 피드백 미팅
                </Text>
              </View>
              <Text style={styles.taskTime}>10:00</Text>
            </View>

            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={[styles.taskDot, { backgroundColor: '#BE1A1A' }]} />
                <Text style={[styles.taskText, { color: '#BE1A1A' }]}>
                  견적 · 예산 검토
                </Text>
              </View>
              <Text style={styles.taskTime}>14:00</Text>
            </View>
          </View>

          {/* Tomorrow */}
          <View style={styles.tomorrowSection}>
            <View style={styles.sectionTitleRow}>
              <Text style={styles.sectionIcon}>📅</Text>
              <Text style={styles.sectionTitle}>Tomorrow</Text>
            </View>

            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={[styles.taskDot, { backgroundColor: '#2C5A41' }]} />
                <Text style={[styles.taskText, { color: '#2C5A41' }]}>
                  클라이언트 C 작업 점검
                </Text>
              </View>
              <Text style={styles.taskTime}>13:00</Text>
            </View>

            <View style={styles.taskRow}>
              <View style={styles.taskLeft}>
                <View style={[styles.taskDot, { backgroundColor: '#341D76' }]} />
                <Text style={[styles.taskText, { color: '#341D76' }]}>
                  자기계발
                </Text>
              </View>
              <Text style={styles.taskTime}>19:00</Text>
            </View>
          </View>

          {/* 병원 예약 전화하기 */}
          <View style={styles.extraScheduleRow}>
            <View style={styles.recommendDot} />
            <Text style={styles.recommendText}>병원 예약 전화하기</Text>
            <Text style={styles.recommendTime}>15:00</Text>
          </View>
        </View>

        {/* =================== 채팅 카드 =================== */}
        <View style={styles.chatCard}>
          <View style={styles.chatInputWrapper}>
            <TextInput
              style={styles.chatInput}
              placeholder="메세지를 입력하세요"
              placeholderTextColor="#979C9E"
              value={message}
              onChangeText={setMessage}
            />
          </View>

          <TouchableOpacity
            style={styles.chatActionButton}
            onPress={handleChatAction}
            activeOpacity={0.8}
          >
            {isTyping ? (
              <Text style={styles.chatArrow}>➤</Text>
            ) : (
              <Image
                source={require('../../assets/images/mic_transparent.png')}
                style={styles.chatMicIcon}
                resizeMode="contain"
              />
            )}
          </TouchableOpacity>
        </View>

        {/* 홈 인디케이터 */}
        <View style={styles.homeIndicator} />

        {/* =================== 사이드바 =================== */}
        {isSidebarOpen && (
          <View style={styles.sidebarOverlay}>
            <TouchableOpacity
              style={styles.sidebarBackdrop}
              activeOpacity={1}
              onPress={() => setIsSidebarOpen(false)}
            />
            <View style={styles.sidebar}>
              <Text style={styles.sidebarTitle}>메뉴</Text>
              <TouchableOpacity style={styles.sidebarItem}>
                <Text style={styles.sidebarItemText}>내 프로필</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sidebarItem}>
                <Text style={styles.sidebarItemText}>스케줄 관리</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.sidebarItem}>
                <Text style={styles.sidebarItemText}>설정</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

/* =================== 스타일 =================== */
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
  plusButton: {
    width: 40,
    height: 40,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  plusText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  notificationWrapper: {
    width: 32,
    height: 32,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationIcon: {
    width: 35,
    height: 35,
  },
  menuButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 35,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  mainCard: {
    position: 'absolute',
    top: 152,
    left: 37,
    width: 321,
    height: 498,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  monthText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  smallCalendar: {
    marginTop: 4,
    width: '100%',
  },
  weekdayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    paddingHorizontal: 4,
    opacity: 0.7,
  },
  weekdayText: {
    width: 26,
    textAlign: 'center',
    fontSize: 10,
    color: '#333333',
  },
  weekdaySun: {
    color: '#FF383C',
  },
  weekdaySat: {
    color: '#0088FF',
  },
  calendarGrid: {
    paddingHorizontal: 4,
    marginTop: 2,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  dayCell: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    fontSize: 10,
    color: '#333333',
  },
  daySunday: {
    color: '#FF383C',
  },
  daySaturday: {
    color: '#0088FF',
  },
  dayOutside: {
    color: '#A0A0A0',
    opacity: 0.3,
  },
  dateCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#0C41FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCircleText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  todaySection: {
    marginTop: 16,
  },
  tomorrowSection: {
    marginTop: 12,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexShrink: 1,
  },
  taskDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  taskText: {
    fontSize: 12,
    fontWeight: '600',
  },
  taskTime: {
    fontSize: 12,
    color: '#333333',
    marginLeft: 8,
  },
  extraScheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  recommendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#CB30E0',
    marginRight: 6,
  },
  recommendText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#CB30E0',
  },
  recommendTime: {
    marginLeft: 'auto',
    fontSize: 12,
    color: '#333333',
  },
  chatCard: {
    position: 'absolute',
    left: 37,
    top: 708,
    width: 321,
    height: 76,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    paddingHorizontal: 24,
    paddingVertical: 16,
    justifyContent: 'center',
  },
  chatInputWrapper: {
    borderWidth: 1.5,
    borderColor: '#979C9E',
    borderRadius: 48,
    height: 32,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingRight: 40,
  },
  chatInput: {
    fontSize: 12,
    color: '#000000',
  },
  chatActionButton: {
    position: 'absolute',
    right: 30,
    top: 22,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatMicIcon: {
    width: 20,
    height: 20,
  },
  chatArrow: {
    fontSize: 18,
  },
  homeIndicator: {
    position: 'absolute',
    left: 130,
    top: 838,
    width: 134,
    height: 5,
    backgroundColor: '#000000',
    borderRadius: 100,
  },
  sidebarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  sidebarBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  sidebar: {
    width: 260,
    backgroundColor: '#FFFFFF',
    paddingTop: 80,
    paddingHorizontal: 20,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: -2, height: 0 },
    elevation: 8,
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },
  sidebarItem: {
    paddingVertical: 10,
  },
  sidebarItemText: {
    fontSize: 16,
    color: '#333333',
  },
});
