import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import COLORS from "../constants/colors";

const notifications = [
    {
        id: 1,
        icon: "heart",
        title: "New like",
        message: "Olivia liked your artwork.",
        time: "10 minutes ago",
        color: "#C76B64"
    },
    {
        id: 2,
        icon: "person-add",
        title: "New follower",
        message: "Emma started following you.",
        time: "1 hour ago",
        color: "#8A9B79"
    },
    {
        id: 3,
        icon: "chatbubble",
        title: "New comment",
        message: "Sophia commented on your artwork.",
        time: "Yesterday",
        color: "#B58B62"
    },
    {
        id: 4,
        icon: "sparkles",
        title: "Welcome to InkLore!",
        message: "Discover beautiful artwork and share your creativity.",
        time: "2 days ago",
        color: COLORS.terracotta
    }
];

export default function NotificationsScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Notifications</Text>

                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.subtitle}>
                    Stay updated with what's happening.
                </Text>

                <Text style={styles.sectionTitle}>Recent</Text>

                {notifications.map((item) => (
                    <View key={item.id} style={styles.notificationCard}>
                        <View
                            style={[
                                styles.iconContainer,
                                { backgroundColor: item.color + "20" }
                            ]}
                        >
                            <Ionicons
                                name={item.icon}
                                size={22}
                                color={item.color}
                            />
                        </View>

                        <View style={styles.notificationContent}>
                            <Text style={styles.notificationTitle}>
                                {item.title}
                            </Text>

                            <Text style={styles.message}>
                                {item.message}
                            </Text>

                            <Text style={styles.time}>
                                {item.time}
                            </Text>
                        </View>

                        <View style={styles.dot} />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingTop: 55,
        paddingHorizontal: 20
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 25
    },

    headerTitle: {
        fontSize: 23,
        fontWeight: "bold",
        color: COLORS.dark
    },

    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        marginBottom: 28
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 15
    },

    notificationCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 16,
        marginBottom: 12
    },

    iconContainer: {
        width: 45,
        height: 45,
        borderRadius: 23,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13
    },

    notificationContent: {
        flex: 1
    },

    notificationTitle: {
        fontSize: 15,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 4
    },

    message: {
        fontSize: 13,
        color: COLORS.gray,
        marginBottom: 5
    },

    time: {
        fontSize: 11,
        color: COLORS.gray
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.terracotta,
        marginLeft: 8
    }
});