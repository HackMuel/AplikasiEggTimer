// styles.ts
import { StyleSheet } from 'react-native';

export const colors = {
    background: '#F5F5DC', // Krem
    text: '#3A3A3A',
    primary: '#FFC107', // Kuning
    card: '#FFFFFF',
};

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 80,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
        textAlign: 'center',
        marginBottom: 40,
    },
    optionsContainer: {
        width: '100%',
    },
    optionCard: {
        backgroundColor: colors.card,
        padding: 20,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        marginBottom: 15,
        alignItems: 'center',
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
});