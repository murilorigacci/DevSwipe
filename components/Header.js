import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ currentTab, onSelectTab, LikedCount }) {
    return (
        <View style={styles.container}>
            {/* Brand Title */}
            <View style={styles.brandRow}>
                <View style={styles.logoBadge}>
                    <Ionicons name="code-slash" size={20} color="#38bdf8" />
                </View>
                <Text style={styles.brandTitle}>
                    Dev<Text style={styles.brandAccent}>Swipe</Text>
                </Text>
                <Ionicons name="flame" size={22} color="#f43f5e" style={styles.fireIcon} />
            </View>

            {/* Navigation Tabs */}
            <View style={styles.tabBar}>
                <TouchableOpacity
                    style={[styles.tabButton, currentTab === 'swipe' && styles.tabButtonActive]}
                    onPress={() => onSelectTab('swipe')}
                    activeOpacity={0.7}>
                    <Ionicons
                        name="flame"
                        size={18}
                        color={currentTab === 'swipe' ? '#f43f5e' : '#94a3b8'}
                    />
                    <Text style={[styles.tabText, currentTab === 'swipe' && styles.tabTextActive]}>
                        Vagas
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tabButton, currentTab === 'liked' && styles.tabButtonActive]}
                    onPress={() => onSelectTab('liked')}
                    activeOpacity={0.7}>
                    <Ionicons
                        name="heart"
                        size={18}
                        color={currentTab === 'liked' ? '#ec4899' : '#94a3b8'}
                    />
                    <Text style={[styles.tabText, currentTab === 'liked' && styles.tabTextActive]}>
                        Curtidas
                    </Text>
                    {LikedCount > 0 && (
                        <View style={styles.counterBadge}>
                            <Text style={styles.counterText}>{LikedCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 12,
        backgroundColor: 'rgba(11, 15, 25, 0.85)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.08)',
    },
    brandRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14,
    },
    logoBadge: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: 'rgba(56, 189, 248, 0.15)',
        borderWidth: 1,
        borderColor: 'rgba(56, 189, 248, 0.3)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    brandTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#f8fafc',
        letterSpacing: 0.5,
    },
    brandAccent: {
        color: '#f43f5e',
    },
    fireIcon: {
        marginLeft: 4,
    },
    tabBar: {
        flexDirection: 'row',
        backgroundColor: 'rgba(30, 41, 59, 0.65)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        padding: 4,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 8,
        gap: 6,
    },
    tabButtonActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#94a3b8',
    },
    tabTextActive: {
        color: '#f8fafc',
    },
    counterBadge: {
        backgroundColor: '#f43f5e',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
        marginLeft: 4,
    },
    counterText: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: '700',
    },
});
