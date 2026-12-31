import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function AdminDashboard() {

    const router = useRouter();

    const [totalUsers, setTotalUsers] = useState(0);
    const [totalArtworks, setTotalArtworks] = useState(0);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {

            let isActive = true;

            const fetchDashboardData = async () => {

                try {
                    setLoading(true);

                    const [
                        usersResult,
                        artworksResult,
                        recentUsersResult,
                        recentArtworksResult
                    ] = await Promise.all([

                        supabase
                            .from("profiles")
                            .select("*", { count: "exact", head: true }),

                        supabase
                            .from("artworks")
                            .select("*", { count: "exact", head: true }),

                        supabase
                            .from("profiles")
                            .select("id, full_name, created_at")
                            .order("created_at", { ascending: false })
                            .limit(5),

                        supabase
                            .from("artworks")
                            .select("id, title, created_at")
                            .order("created_at", { ascending: false })
                            .limit(5)

                    ]);

                    if (!isActive) return;

                    if (usersResult.error) {
                        console.log("Users count error:", usersResult.error.message);
                    } else {
                        setTotalUsers(usersResult.count || 0);
                    }

                    if (artworksResult.error) {
                        console.log("Artworks count error:", artworksResult.error.message);
                    } else {
                        setTotalArtworks(artworksResult.count || 0);
                    }

                    if (recentUsersResult.error) {
                        console.log("Recent users error:", recentUsersResult.error.message);
                    }

                    if (recentArtworksResult.error) {
                        console.log("Recent artworks error:", recentArtworksResult.error.message);
                    }

                    const userActivities =
                        (recentUsersResult.data || []).map(user => ({
                            id: user.id,
                            icon: "person-add-outline",
                            title: "New member joined",
                            detail: `${user.full_name || "A user"} registered on InkLore.`,
                            created_at: user.created_at
                        }));

                    const artworkActivities =
                        (recentArtworksResult.data || []).map(artwork => ({
                            id: artwork.id,
                            icon: "image-outline",
                            title: "New artwork uploaded",
                            detail: `${artwork.title} was shared on InkLore.`,
                            created_at: artwork.created_at
                        }));

                    const combinedActivities = [
                        ...userActivities,
                        ...artworkActivities
                    ];

                    combinedActivities.sort(
                        (a, b) =>
                            new Date(b.created_at) - new Date(a.created_at)
                    );

                    if (isActive) {
                        setActivities(combinedActivities.slice(0, 5));
                    }

                } catch (error) {
                    console.log("Dashboard error:", error.message);

                } finally {
                    if (isActive) {
                        setLoading(false);
                    }
                }
            };

            fetchDashboardData();

            return () => {
                isActive = false;
            };

        }, [])
    );

    const getTimeAgo = (date) => {

        if (!date) return "";

        const seconds = Math.floor(
            (Date.now() - new Date(date).getTime()) / 1000
        );

        if (seconds < 60) return "Just now";

        const minutes = Math.floor(seconds / 60);

        if (minutes < 60) {
            return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
        }

        const hours = Math.floor(minutes / 60);

        if (hours < 24) {
            return `${hours} hour${hours === 1 ? "" : "s"} ago`;
        }

        const days = Math.floor(hours / 24);

        return `${days} day${days === 1 ? "" : "s"} ago`;
    };

    const stats = [
        {
            title: "Total Users",
            value: loading ? "..." : totalUsers,
            icon: "people-outline",
            color: "#6B8E9B"
        },
        {
            title: "Artworks",
            value: loading ? "..." : totalArtworks,
            icon: "images-outline",
            color: COLORS.terracotta
        },
        {
            title: "Reports",
            value: "—",
            icon: "flag-outline",
            color: "#C18B55"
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
        },
        {
            title: "Manage Admin Profile",
            icon: "person-circle-outline",
            route: "/admin/profile"
        }
    ];

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.header}>

                <View>
                    <Text style={styles.brand}>InkLore</Text>

                    <Text style={styles.heading}>
                        Admin Dashboard
                    </Text>

                    <Text style={styles.subtitle}>
                        Welcome back, Administrator!
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.adminIcon}
                    onPress={() => router.push("/admin/profile")}
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name="person"
                        size={24}
                        color={COLORS.terracotta}
                    />
                </TouchableOpacity>

            </View>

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

            <Text style={styles.sectionTitle}>Recent Activity</Text>

            <View style={styles.activityCard}>

                {loading ? (

                    <ActivityIndicator
                        size="small"
                        color={COLORS.terracotta}
                    />

                ) : activities.length === 0 ? (

                    <Text style={styles.emptyText}>
                        No recent activity yet.
                    </Text>

                ) : (

                    activities.map((item, index) => (

                        <View key={`${item.id}-${item.title}`}>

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
                                        {getTimeAgo(item.created_at)}
                                    </Text>

                                </View>

                            </View>

                            {index !== activities.length - 1 && (
                                <View style={styles.separator} />
                            )}

                        </View>

                    ))

                )}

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

    emptyText: {
        color: COLORS.gray,
        fontSize: 13,
        textAlign: "center",
        paddingVertical: 15
    },

    footer: {
        textAlign: "center",
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 25,
        marginBottom: 35
    }

});