// app/index.tsx
import React, { useEffect, useState } from 'react';
import { Image, SafeAreaView, StatusBar, Text, TouchableOpacity, View, } from 'react-native';
import styles, { colors } from '../styles'; // Impor style dari luar folder app

export default function HomeScreen() {
  // State untuk pilihan pengguna
  const [kematangan, setKematangan] = useState<string>('setengahMatang');

  // State BARU untuk logika timer
  const [sisaWaktu, setSisaWaktu] = useState<number>(0);
  const [timerAktif, setTimerAktif] = useState<boolean>(false);

  // Logika BARU: useEffect untuk menjalankan timer
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerAktif && sisaWaktu > 0) {
      interval = setInterval(() => {
        setSisaWaktu(prevTime => prevTime - 1);
      }, 1000);
    } else if (sisaWaktu === 0 && timerAktif) {
      setTimerAktif(false);
      // Nanti kita akan ganti alert ini dengan notifikasi
      alert('Telur Anda sudah matang!');
    }
    // Membersihkan interval saat komponen tidak lagi ditampilkan
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerAktif, sisaWaktu]);

  // Fungsi BARU untuk menghitung waktu memasak
  const hitungWaktuMemasak = (): number => {
    let waktuDasar = 0; // dalam detik
    if (kematangan === 'setengahMatang') waktuDasar = 300; // 5 menit
    else if (kematangan === 'tigaPerempatMatang') waktuDasar = 450; // 7.5 menit
    else waktuDasar = 600; // 10 menit
    return waktuDasar;
  };

  // Fungsi BARU untuk memulai timer
  const mulaiTimer = () => {
    const totalWaktu = hitungWaktuMemasak();
    setSisaWaktu(totalWaktu);
    setTimerAktif(true);
  };

  // Fungsi BARU untuk mereset timer
  const resetTimer = () => {
    setTimerAktif(false);
    setSisaWaktu(0);
  };

  // Fungsi BARU untuk format waktu (00:00)
  const formatWaktu = (detik: number): string => {
    const menit = Math.floor(detik / 60);
    const sisaDetik = detik % 60;
    return `${menit.toString().padStart(2, '0')}:${sisaDetik.toString().padStart(2, '0')}`;
  };

  // Tampilan BARU: Jika timer aktif, tampilkan layar hitung mundur
  if (timerAktif) {
    return (
      <SafeAreaView style={[styles.container, styles.timerScreen]}>
        <StatusBar barStyle="dark-content" />
        <Image
          source={require('../assets/egg-logo.png')} // Path ke gambar Anda di folder assets
          style={{ width: 80, height: 80, resizeMode: 'contain' }} // Atur ukuran lewat style
        />

        <Text style={styles.timerText}>{formatWaktu(sisaWaktu)}</Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: colors.danger }]} onPress={resetTimer}>
          <Text style={styles.buttonText}>Batal</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Tampilan default (halaman pilihan)
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Pilih Kematangan Telur</Text>
      <View style={styles.optionsContainer}>
        {/* ... (bagian TouchableOpacity untuk pilihan tetap sama) ... */}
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
      {/* Tombol BARU untuk memulai timer */}
      <TouchableOpacity style={styles.button} onPress={mulaiTimer}>
        <Text style={styles.buttonText}>Mulai Masak!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}