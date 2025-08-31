// app/index.tsx
import React, { useState } from 'react';
import { SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles from '../styles'; // Impor style dari luar folder app

export default function HomeScreen() {
  // Menggunakan TypeScript dengan mendefinisikan tipe state adalah string
  const [kematangan, setKematangan] = useState<string>('setengahMatang');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Pilih Kematangan Telur</Text>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[styles.optionCard, kematangan === 'setengahMatang' && styles.optionCardSelected]}
          onPress={() => setKematangan('setengahMatang')}>
          <Text style={styles.optionText}>Setengah Matang</Text>
          <Text style={styles.optionSubText}>Lumer & Lembut</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, kematangan === 'tigaPerempatMatang' && styles.optionCardSelected]}
          onPress={() => setKematangan('tigaPerempatMatang')}>
          <Text style={styles.optionText}>3/4 Matang</Text>
          <Text style={styles.optionSubText}>Lembab di Tengah</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.optionCard, kematangan === 'matangSempurna' && styles.optionCardSelected]}
          onPress={() => setKematangan('matangSempurna')}>
          <Text style={styles.optionText}>Matang Sempurna</Text>
          <Text style={styles.optionSubText}>Padat & Kering</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}