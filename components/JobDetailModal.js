import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function JobDetailModal({ visible, job, onClose, isLiked, onToggleLike }) {
    if (!job) return null;

    return (
        <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    {/* Header Bar */}
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Detalhes da Oportunidade</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={22} color="#943b8" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollBody}>
                        {/* Company Banner & Logo */}
                        <View style={styles.companyRow}>
                            {job.logo ? (
                                <Image source={{ uri: job.logo }} style={styles.companyLogo} />
                            ) : (
                                <View style={styles.companyLogoPlaceholder}>
                                    <Ionicons name="business" size={24} color="#38bdf8" />
                                </View>
                            )}
                            <View style={styles.companyMeta}>
                                <Text style={styles.companyName}>{job.empresa}</Text>
                                <Text style={styles.jobTitle}>{job.cargo}</Text>
                            </View>
                        </View>

                        {/* Badges Info */}
                        <View style={styles.badgeContainer}>
                            <View style={styles.infoBadge}>
                                <Ionicons name="ribbon-outline" size={14} color="#f43f5e" />
                                <Text style={styles.badgeText}>{job.nivel}</Text>
                            </View>

                            <View style={styles.infoBadge}>
                                <Ionicons name="location-outline" size={14} color="#38bdf8" />
                                <Text style={styles.badgeText}>{job.localizacao}</Text>
                            </View>

                            <View style={styles.infoBadge}>
                                <Ionicons name="home-outline" size={14} color="#34d399" />
                                <Text style={styles.badgeText}>{job.modelo}</Text>
                            </View>
                        </View>

                        {/* Salary Box */}
                        <View style={styles.salaryCard}>
                            <Ionicons name="cash-outline" size={20} color="#10b981" />
                            <View style={styles.salaryInfo}>
                                <Text style={styles.salaryLabel}>Remuneração Prevista</Text>
                                <Text style={styles.salaryValue}>{job.salario}</Text>
                            </View>
                        </View>

                        {/* Tech Stack */}
                        <Text style={styles.sectionHeader}>Tecnologias Requeridas</Text>
                        <View style={styles.techStackContainer}>
                            {job.tecnologias.map((tech, index) => (
                                <View key={index} style={styles.techTag}>
                                    <Ionicons name="code-slash" size={12} color="#38bdf8" />
                                    <Text style={styles.techTagText}>{tech}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Description */}
                        <Text style={styles.sectionHeader}>Sobre a Posição</Text>
                        <Text style={styles.descriptionText}>{job.descricao}</Text>

                        {/* Footer action inside modal */}
                        {onToggleLike && (
                            <TouchableOpacity
                                style={[
                                    styles.likeActionButton,
                                    isLiked && styles.likedActionButton,
                                ]}
                                onPress={() => onToggleLike(job)}
                                activeOpacity={0.8}>
                                <Ionicons
                                    name={isLiked ? 'heart' : 'heart-outline'}
                                    size={20}
                                    color="#ffffff"
                                />
                                <Text style={styles.likeActionText}>
                                    {isLiked ? 'Remover dos Favoritos' : 'Favoritar Esta Vaga'}
                                </Text>
                            </TouchableOpacity>
                        )}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#0f172a',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '85%',
        paddingBottom: 24,
        borderWidth: 1,
        borderColor: '#1e293b',
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1e293b',
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#f8fafc',
    },
    closeButton: {
        padding: 6,
        backgroundColor: '#1e293b',
        borderRadius: 20,
    },
    scrollBody: {
        padding: 20,
    },
    companyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    companyLogo: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: '#1e293b',
    },
    companyLogoPlaceholder: {
        width: 56,
        height: 56,
        borderRadius: 12,
        backgroundColor: '#1e293b',
        alignItems: 'center',
        justifyContent: 'center',
    },
    companyMeta: {
        marginLeft: 14,
        flex: 1,
    },
    companyName: {
        fontSize: 14,
        color: '#94a3b8',
        fontWeight: '600',
    },
    jobTitle: {
        fontSize: 19,
        fontWeight: '800',
        color: '#f8fafc',
        marginTop: 2,
    },
    badgeContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    infoBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 5,
    },
    badgeText: {
        color: '#cbd5e1',
        fontSize: 12,
        fontWeight: '600',
    },
    salaryCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(16, 185, 129, 0.25)',
        padding: 14,
        borderRadius: 12,
        marginBottom: 20,
        gap: 12,
    },
    salaryInfo: {
        flex: 1,
    },
    salaryLabel: {
        fontSize: 11,
        color: '#34d399',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    salaryValue: {
        fontSize: 16,
        fontWeight: '800',
        color: '#10b981',
        marginTop: 2,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '700',
        color: '#f8fafc',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    techStackContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 20,
    },
    techTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1e293b',
        borderWidth: 1,
        borderColor: '#334155',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 6,
    },
    techTagText: {
        color: '#e2e8f0',
        fontSize: 12,
        fontWeight: '600',
    },
    descriptionText: {
        fontSize: 14,
        lineHeight: 22,
        color: '#94a3b8',
        marginBottom: 24,
    },
    likeActionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f43f5e',
        paddingVertical: 14,
        borderRadius: 12,
        gap: 8,
    },
    likedActionButton: {
        backgroundColor: '#334155',
    },
    likeActionText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '700',
    },
});
