// screens/MainScreen.js
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import { useEffect, useRef, useState } from 'react';
import { SafeAreaView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import styles, { colors } from '../styles.js';

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export default function MainScreen() {
    const [kematangan, setKematangan] = useState('setengahMatang');
    const [sisaWaktu, setSisaWaktu] = useState(0);
    const [timerAktif, setTimerAktif] = useState(false);
    const notificationId = useRef(null);

    useEffect(() => {
        Notifications.requestPermissionsAsync();
    }, []);

    useEffect(() => {
        let interval = null;
        if (timerAktif && sisaWaktu > 0) {
            interval = setInterval(() => setSisaWaktu(prev => prev - 1), 1000);
        } else if (sisaWaktu === 0 && timerAktif) {
            setTimerAktif(false);
        }
        return () => clearInterval(interval);
    }, [timerAktif, sisaWaktu]);

    const hitungWaktuMemasak = () => {
        let waktuDasar = 0;
        if (kematangan === 'setengahMatang') waktuDasar = 300;
        else if (kematangan === 'tigaPerempatMatang') waktuDasar = 450;
        else waktuDasar = 600;
        return waktuDasar;
    };

    const mulaiTimer = async () => {
        const totalWaktu = hitungWaktuMemasak();
        if (totalWaktu <= 0) return;
        setSisaWaktu(totalWaktu);
        setTimerAktif(true);

        const id = await Notifications.scheduleNotificationAsync({
            content: {
                title: "Telur Anda Sudah Matang! 🥚",
                body: 'Saatnya mengangkat telur dari panci.',
                sound: 'default',
            },
            trigger: { seconds: totalWaktu },
        });
        notificationId.current = id;
    };

    const resetTimer = async () => {
        setTimerAktif(false);
        setSisaWaktu(0);
        if (notificationId.current) {
            await Notifications.cancelScheduledNotificationAsync(notificationId.current);
        }
    };

    const formatWaktu = (detik) => {
        const menit = Math.floor(detik / 60);
        const sisaDetik = detik % 60;
        return `${menit.toString().padStart(2, '0')}:${sisaDetik.toString().padStart(2, '0')}`;
    };

    if (timerAktif) {
        return (
            <SafeAreaView style={[styles.container, styles.timerScreen]}>
                <StatusBar barStyle="dark-content" />
                <MaterialCommunityIcons name="egg-timer" size={80} color={colors.primary} />
                <Text style={styles.timerText}>{formatWaktu(sisaWaktu)}</Text>
                <TouchableOpacity style={[styles.button, { backgroundColor: colors.danger }]} onPress={resetTimer}>
                    <Text style={styles.buttonText}>Batal</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <Text style={styles.title}>Pilih Kematangan</Text>
            <View style={styles.optionsContainer}>
                <TouchableOpacity style={[styles.optionCard, kematangan === 'setengahMatang' && styles.optionCardSelected]} onPress={() => setKematangan('setengahMatang')}>
                    <Text style={styles.optionText}>Setengah Matang</Text>
                    <Text style={styles.optionSubText}>Lumer & Lembut</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.optionCard, kematangan === 'tigaPerempatMatang' && styles.optionCardSelected]} onPress={() => setKematangan('tigaPerempatMatang')}>
                    <Text style={styles.optionText}>3/4 Matang</Text>
                    <Text style={styles.optionSubText}>Lembab di Tengah</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.optionCard, kematangan === 'matangSempurna' && styles.optionCardSelected]} onPress={() => setKematangan('matangSempurna')}>
                    <Text style={styles.optionText}>Matang Sempurna</Text>
                    <Text style={styles.optionSubText}>Padat & Kering</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.button} onPress={mulaiTimer}>
                <Text style={styles.buttonText}>Mulai Masak!</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}