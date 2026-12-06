import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../../constants/colors";

export default function AdminDashboard() {

    const router = useRouter();

    const stats = [
        {
            title: "Total Users",
            value: "128",
            icon: "people-outline",
            color: "#6B8E9B"
        },
        {
            title: "Artworks",
            value: "246",
            icon: "images-outline",
            color: COLORS.terracotta
        },
        {
            title: "Reports",
            value: "08",
            icon: "flag-outline",
            color: "#C18B55"
        }
    ];

    const activities = [
        {
            icon: "person-add-outline",
            title: "New member joined",
            detail: "A new user registered on InkLore.",
            time: "10 minutes ago"
        },
        {
            icon: "image-outline",
            title: "New artwork uploaded",
            detail: "A creator shared a new artwork.",
            time: "1 hour ago"
        },
        {
            icon: "flag-outline",
            title: "New report received",
            detail: "An artwork was reported for review.",
            time: "3 hours ago"
        }
    ];

    const actions = [
        {
            title: "Manage Users",
            icon: "people-outline",
            route: "/admin/users"
        },
        {
            title: "Manage Artworks",
            icon: "images-outline",
            route: "/admin/artworks"
        },
        {
            title: "View Reports",
            icon: "flag-outline",
            route: "/admin/reports"
        }
    ];

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.brand}>InkLore</Text>
                    <Text style={styles.heading}>Admin Dashboard</Text>
                    <Text style={styles.subtitle}>
                        Welcome back, Administrator!
                    </Text>
                </View>

                <View style={styles.adminIcon}>
                    <Ionicons
                        name="person"
                        size={24}
                        color={COLORS.terracotta}
                    />
                </View>
            </View>

            {/* Overview */}
            <Text style={styles.sectionTitle}>Overview</Text>

            <View style={styles.statsContainer}>
                {stats.map((item, index) => (
                    <View style={styles.statCard} key={index}>
                        <Ionicons
                            name={item.icon}
                            size={25}
                            color={item.color}
                        />

                        <Text style={styles.statValue}>
                            {item.value}
                        </Text>

                        <Text style={styles.statTitle}>
                            {item.title}
                        </Text>
                    </View>
                ))}
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            {actions.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.actionCard}
                    onPress={() => router.push(item.route)}
                >
                    <View style={styles.actionLeft}>
                        <View style={styles.actionIcon}>
                            <Ionicons
                                name={item.icon}
                                size={21}
                                color={COLORS.terracotta}
                            />
                        </View>

                        <Text style={styles.actionTitle}>
                            {item.title}
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={COLORS.gray}
                    />
                </TouchableOpacity>
            ))}

            {/* Recent Activity */}
            <Text style={styles.sectionTitle}>Recent Activity</Text>

            <View style={styles.activityCard}>
                {activities.map((item, index) => (
                    <View key={index}>
                        <View style={styles.activityRow}>
                            <View style={styles.activityIcon}>
                                <Ionicons
                                    name={item.icon}
                                    size={20}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <View style={styles.activityInfo}>
                                <Text style={styles.activityTitle}>
                                    {item.title}
                                </Text>

                                <Text style={styles.activityDetail}>
                                    {item.detail}
                                </Text>

                                <Text style={styles.activityTime}>
                                    {item.time}
                                </Text>
                            </View>
                        </View>

                        {index !== activities.length - 1 && (
                            <View style={styles.separator} />
                        )}
                    </View>
                ))}
            </View>

            <Text style={styles.footer}>
                InkLore Admin Panel
            </Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingHorizontal: 20
    },

    header: {
        marginTop: 55,
        marginBottom: 30,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    brand: {
        fontSize: 17,
        fontWeight: "700",
        color: COLORS.terracotta
    },

    heading: {
        fontSize: 25,
        fontWeight: "700",
        color: COLORS.dark,
        marginTop: 5
    },

    subtitle: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 5
    },

    adminIcon: {
        width: 48,
        height: 48,
        borderRadius: 25,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center"
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: COLORS.dark,
        marginBottom: 15,
        marginTop: 10
    },

    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 25
    },

    statCard: {
        backgroundColor: COLORS.white,
        width: "31.5%",
        borderRadius: 14,
        paddingVertical: 18,
        paddingHorizontal: 10,
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border
    },

    statValue: {
        fontSize: 23,
        fontWeight: "700",
        color: COLORS.dark,
        marginTop: 10
    },

    statTitle: {
        fontSize: 11,
        color: COLORS.gray,
        marginTop: 5,
        textAlign: "center"
    },

    actionCard: {
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 13,
        marginBottom: 11,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: COLORS.border
    },

    actionLeft: {
        flexDirection: "row",
        alignItems: "center"
    },

    actionIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 13
    },

    actionTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark
    },

    activityCard: {
        backgroundColor: COLORS.white,
        borderRadius: 15,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.border
    },

    activityRow: {
        flexDirection: "row",
        alignItems: "flex-start"
    },

    activityIcon: {
        width: 38,
        height: 38,
        borderRadius: 20,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12
    },

    activityInfo: {
        flex: 1
    },

    activityTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark
    },

    activityDetail: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 4,
        lineHeight: 18
    },

    activityTime: {
        fontSize: 11,
        color: COLORS.terracotta,
        marginTop: 6
    },

    separator: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 15
    },

    footer: {
        textAlign: "center",
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 25,
        marginBottom: 35
    }

});