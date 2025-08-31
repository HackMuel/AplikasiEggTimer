// screens/SplashScreen.js
import { useEffect } from 'react';
import { Image, StatusBar, StyleSheet, View } from 'react-native';

export default function SplashScreen({ navigation }) {
    useEffect(() => {
        setTimeout(() => {
            navigation.replace('Home');
        }, 2000);
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <Image
                source={require('../assets/egg-logo.png')}
                style={styles.logo}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F5DC',
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
});