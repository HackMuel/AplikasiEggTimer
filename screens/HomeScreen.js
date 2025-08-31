// screens/HomeScreen.js
import { Image, SafeAreaView, Text, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Telur Sempurna</Text>
            <Image
                source={require('../assets/egg-logo.png')}
                style={styles.welcomeImage}
            />
            <Text style={styles.infoText}>Atur timer untuk kematangan telur yang pas!</Text>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate('Main')}
            >
                <Text style={styles.buttonText}>Mari Mulai Memasak</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}