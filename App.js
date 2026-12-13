import React, { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Modal,
  Pressable,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const foods = [
  { id: 'adobo', name: 'Adobo', emoji: '🍲' },
  { id: 'sinigang', name: 'Sinigang', emoji: '🥣' },
  { id: 'lechon', name: 'Lechon', emoji: '🍖' },
  { id: 'halo-halo', name: 'Halo-halo', emoji: '🍧' },
  { id: 'pancit', name: 'Pancit', emoji: '🍜' },
];

const lightColors = {
  background: '#F3F5FF',
  surface: '#FFFFFF',
  text: '#20254A',
  muted: '#747A99',
  border: '#DDE1F3',
  accent: '#5B5FEF',
  pressed: '#E75B75',
  secondary: '#EAF8F5',
  foodRows: ['#FFF0E8', '#EAF8F5', '#F0EDFF', '#FFF4D9', '#E9F2FF'],
};

const darkColors = {
  background: '#151729',
  surface: '#22263D',
  text: '#F5F5FF',
  muted: '#B1B6D0',
  border: '#3A3F5E',
  accent: '#8588FF',
  pressed: '#F27791',
  secondary: '#293B43',
  foodRows: ['#493638', '#293F3C', '#35334F', '#48402D', '#2C3B50'],
};

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAlertVisible, setIsAlertVisible] = useState(false);
  const colors = isDarkMode ? darkColors : lightColors;

  const showAlert = () => {
    if (Platform.OS === 'web') {
      setIsAlertVisible(true);
      return;
    }

    Alert.alert('Hello!', 'You pressed the alert button.', [
      { text: 'OK', style: 'default' },
    ]);
  };

  const renderFood = ({ item, index }) => (
    <View
      style={[
        styles.foodRow,
        { backgroundColor: colors.foodRows[index % colors.foodRows.length] },
      ]}
    >
      <Text style={styles.foodEmoji}>{item.emoji}</Text>
      <Text style={[styles.foodName, { color: colors.text }]}>{item.name}</Text>
      <Text style={[styles.foodNumber, { color: colors.muted }]}>
        {String(index + 1).padStart(2, '0')}
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={renderFood}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.topLine}>
              <View>
                <Text style={[styles.eyebrow, { color: colors.accent }]}>
                  REACT NATIVE · LAB 07
                </Text>
                <Text style={[styles.title, { color: colors.text }]}>Input Lab</Text>
              </View>
              <View style={styles.titleIcon}>
                <Text style={styles.titleEmoji}>✨</Text>
              </View>
            </View>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Type, tap, toggle, and explore.
            </Text>

            <View style={[styles.greetingCard, { backgroundColor: colors.accent }]}>
              <Text style={styles.cardEyebrow}>A LITTLE HELLO</Text>
              <Text style={styles.greeting}>
                Hello, {name.trim() || 'friend'}!
              </Text>
              <Text style={styles.greetingHint}>
                {age ? `Age entered: ${age}` : 'Your greeting updates as you type.'}
              </Text>
              <Text style={styles.cardSparkle}>✦</Text>
            </View>

            <View style={[styles.sectionCard, { backgroundColor: colors.surface }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Tell us about you
              </Text>
              <Text style={[styles.label, { color: colors.muted }]}>Your name</Text>
              <TextInput
                accessibilityLabel="Your name"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Alex"
                placeholderTextColor={colors.muted}
                returnKeyType="next"
              />
              <Text style={[styles.label, styles.ageLabel, { color: colors.muted }]}>
                Your age
              </Text>
              <TextInput
                accessibilityLabel="Your age"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
                value={age}
                onChangeText={setAge}
                placeholder="e.g. 19"
                placeholderTextColor={colors.muted}
                keyboardType="numeric"
                returnKeyType="done"
              />
            </View>

            <View style={[styles.sectionCard, { backgroundColor: colors.surface }]}>
              <View style={styles.sectionHeadingRow}>
                <View>
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    Counter
                  </Text>
                  <Text style={[styles.smallHint, { color: colors.muted }]}>
                    Use the buttons to change the number
                  </Text>
                </View>
                <Text style={styles.counterIcon}>🔢</Text>
              </View>
              <View style={styles.counterRow}>
                <View style={[styles.nativeButton, { backgroundColor: colors.background }]}>
                  <Button
                    title="−"
                    color={colors.accent}
                    accessibilityLabel="Decrease counter"
                    onPress={() => setCount((current) => current - 1)}
                  />
                </View>
                <Text
                  accessibilityLabel={`Counter value ${count}`}
                  style={[styles.count, { color: colors.text }]}
                >
                  {count}
                </Text>
                <View style={[styles.nativeButton, { backgroundColor: colors.background }]}>
                  <Button
                    title="+"
                    color={colors.accent}
                    accessibilityLabel="Increase counter"
                    onPress={() => setCount((current) => current + 1)}
                  />
                </View>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Reset counter"
                onPress={() => setCount(0)}
                style={({ pressed }) => [
                  styles.resetButton,
                  { backgroundColor: pressed ? colors.pressed : colors.accent },
                ]}
              >
                <Text style={styles.resetButtonText}>↻  Reset counter</Text>
              </Pressable>
            </View>

            <View style={[styles.toggleRow, { backgroundColor: colors.surface }]}>
              <View style={styles.toggleText}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Dark Mode
                </Text>
                <Text style={[styles.smallHint, { color: colors.muted }]}>
                  Choose your screen colors
                </Text>
              </View>
              <Switch
                accessibilityLabel="Toggle dark mode"
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: '#C9CEE4', true: colors.accent }}
                thumbColor={isDarkMode ? '#FFFFFF' : '#FFFFFF'}
                ios_backgroundColor="#C9CEE4"
              />
            </View>

            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.alertButton,
                { backgroundColor: pressed ? colors.pressed : '#F07848' },
              ]}
              onPress={showAlert}
            >
              <Text style={styles.alertButtonText}>SHOW ALERT  →</Text>
            </Pressable>

            <View style={styles.foodHeading}>
              <View>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                  Favorite Foods
                </Text>
                <Text style={[styles.smallHint, { color: colors.muted }]}>
                  A few local favorites
                </Text>
              </View>
              <View style={[styles.foodCount, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.foodCountText, { color: colors.accent }]}>05</Text>
              </View>
            </View>
          </View>
        }
        ListFooterComponent={
          <Text style={[styles.footer, { color: colors.muted }]}>
            Made with React Native components 💜
          </Text>
        }
      />
      <Modal
        visible={isAlertVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsAlertVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            accessibilityRole="alert"
            style={[styles.alertDialog, { backgroundColor: colors.surface }]}
          >
            <Text style={[styles.dialogTitle, { color: colors.text }]}>Hello!</Text>
            <Text style={[styles.dialogMessage, { color: colors.muted }]}>
              You pressed the alert button.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setIsAlertVisible(false)}
              style={({ pressed }) => [
                styles.dialogOkButton,
                { backgroundColor: pressed ? colors.pressed : colors.accent },
              ]}
            >
              <Text style={styles.dialogOkText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  titleIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FFF0D7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleEmoji: {
    fontSize: 24,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
    marginBottom: 18,
  },
  greetingCard: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardEyebrow: {
    color: '#E5E5FF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 7,
  },
  greetingHint: {
    color: '#E5E5FF',
    fontSize: 13,
    marginTop: 5,
  },
  cardSparkle: {
    position: 'absolute',
    right: 20,
    top: 14,
    color: '#C8C9FF',
    fontSize: 44,
  },
  sectionCard: {
    borderRadius: 20,
    padding: 17,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 7,
  },
  ageLabel: {
    marginTop: 13,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  smallHint: {
    fontSize: 12,
    marginTop: 4,
  },
  counterIcon: {
    fontSize: 22,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 12,
  },
  nativeButton: {
    minWidth: 64,
    borderRadius: 12,
    overflow: 'hidden',
  },
  count: {
    fontSize: 30,
    fontWeight: '900',
    minWidth: 50,
    textAlign: 'center',
  },
  resetButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  toggleRow: {
    minHeight: 76,
    borderRadius: 18,
    paddingHorizontal: 17,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleText: {
    flex: 1,
  },
  alertButton: {
    minHeight: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  alertButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(17, 20, 42, 0.58)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  alertDialog: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 22,
    padding: 24,
  },
  dialogTitle: {
    fontSize: 22,
    fontWeight: '900',
  },
  dialogMessage: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 22,
  },
  dialogOkButton: {
    minHeight: 46,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    minWidth: 92,
  },
  dialogOkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
  },
  foodHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },
  foodCount: {
    width: 42,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  foodCountText: {
    fontWeight: '900',
    fontSize: 13,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 58,
    borderRadius: 15,
    paddingHorizontal: 14,
    marginBottom: 9,
  },
  foodEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  foodName: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  foodNumber: {
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 14,
  },
});
