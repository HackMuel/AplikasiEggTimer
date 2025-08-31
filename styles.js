// styles.js
import { Platform, StyleSheet } from 'react-native';

export const colors = {
    background: '#F5F5DC', // Krem / Beige
    text: '#3A3A3A',
    primary: '#FFC107', // Kuning
    card: '#FFFFFF',
    danger: '#ff3b30',
};

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
        marginVertical: 30,
        textAlign: 'center',
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: 20,
        width: '100%',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.text,
        marginBottom: Platform.OS === 'ios' ? -20 : 0,
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 30,
        marginTop: 40,
        width: '80%',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    timerScreen: {
        justifyContent: 'center',
    },
    timerText: {
        fontSize: 90,
        fontWeight: 'bold',
        color: colors.text,
        marginVertical: 20,
    },
    infoText: {
        fontSize: 18,
        color: colors.text,
        marginBottom: 40,
        textAlign: 'center',
    },
    optionsContainer: {
        width: '100%',
        marginVertical: 20,
    },
    optionCard: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        marginBottom: 15,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    optionCardSelected: {
        borderColor: colors.primary,
        backgroundColor: '#FFFBEA',
    },
    optionText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    optionSubText: {
        fontSize: 14,
        color: '#757575',
        marginTop: 4,
    },
    welcomeImage: {
        width: 120,
        height: 120,
        marginVertical: 40,
        resizeMode: 'contain',
    },
});