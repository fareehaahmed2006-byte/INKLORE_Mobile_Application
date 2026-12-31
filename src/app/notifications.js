import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { useCallback, useState } from "react";
import COLORS from "../constants/colors";
import { supabase } from "../lib/supabase";

export default function NotificationsScreen() {

    const router = useRouter();

    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            fetchNotifications();
        }, [])
    );

    const fetchNotifications = async () => {

        try {

            setLoading(true);

            const { data: { user }, error: userError } =
                await supabase.auth.getUser();

            if (userError || !user) {
                console.log("User not found.");
                return;
            }

            const { data, error } = await supabase
                .from("notifications")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            setNotifications(data || []);

        } catch (error) {

            console.log("Notifications error:", error.message);

        } finally {

            setLoading(false);

        }
    };

    const markAsRead = async (notificationId) => {

        const { error } = await supabase
            .from("notifications")
            .update({ is_read: true })
            .eq("id", notificationId);

        if (error) {
            console.log("Mark as read error:", error.message);
            return;
        }

        setNotifications(previous =>
            previous.map(item =>
                item.id === notificationId
                    ? { ...item, is_read: true }
                    : item
            )
        );
    };

    const getNotificationStyle = (title) => {

        const lowerTitle = title.toLowerCase();

        if (lowerTitle.includes("like")) {
            return {
                icon: "heart",
                color: "#C76B64"
            };
        }

        if (lowerTitle.includes("follow")) {
            return {
                icon: "person-add",
                color: "#8A9B79"
            };
        }

        if (lowerTitle.includes("comment")) {
            return {
                icon: "chatbubble",
                color: "#B58B62"
            };
        }

        if (lowerTitle.includes("welcome")) {
            return {
                icon: "sparkles",
                color: COLORS.terracotta
            };
        }

        return {
            icon: "notifications",
            color: COLORS.terracotta
        };
    };

    const getTimeAgo = (date) => {

        const seconds = Math.floor(
            (Date.now() - new Date(date).getTime()) / 1000
        );

        if (seconds < 60) {
            return "Just now";
        }

        const minutes = Math.floor(seconds / 60);

        if (minutes < 60) {
            return `${minutes} minutes ago`;
        }

        const hours = Math.floor(minutes / 60);

        if (hours < 24) {
            return `${hours} hours ago`;
        }

        const days = Math.floor(hours / 24);

        if (days === 1) {
            return "Yesterday";
        }

        if (days < 7) {
            return `${days} days ago`;
        }

        return new Date(date).toLocaleDateString();
    };

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>

                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Notifications
                </Text>

                <View style={{ width: 24 }} />

            </View>


            <ScrollView showsVerticalScrollIndicator={false}>

                <Text style={styles.subtitle}>
                    Stay updated with what's happening.
                </Text>

                <Text style={styles.sectionTitle}>
                    Recent
                </Text>


                {/* LOADING */}
                {loading ? (

                    <View style={styles.centerContainer}>
                        <ActivityIndicator
                            size="large"
                            color={COLORS.terracotta}
                        />

                        <Text style={styles.emptyText}>
                            Loading notifications...
                        </Text>
                    </View>

                ) : notifications.length === 0 ? (

                    /* EMPTY STATE */
                    <View style={styles.centerContainer}>

                        <Ionicons
                            name="notifications-outline"
                            size={45}
                            color={COLORS.gray}
                        />

                        <Text style={styles.emptyTitle}>
                            No notifications yet
                        </Text>

                        <Text style={styles.emptyText}>
                            You're all caught up!
                        </Text>

                    </View>

                ) : (

                    /* NOTIFICATION LIST */
                    notifications.map((item) => {

                        const notificationStyle =
                            getNotificationStyle(item.title);

                        return (

                            <TouchableOpacity
                                key={item.id}
                                activeOpacity={0.8}
                                style={[
                                    styles.notificationCard,
                                    !item.is_read && styles.unreadCard
                                ]}
                                onPress={() => {
                                    if (!item.is_read) {
                                        markAsRead(item.id);
                                    }
                                }}
                            >

                                <View
                                    style={[
                                        styles.iconContainer,
                                        {
                                            backgroundColor:
                                                notificationStyle.color + "20"
                                        }
                                    ]}
                                >
                                    <Ionicons
                                        name={notificationStyle.icon}
                                        size={22}
                                        color={notificationStyle.color}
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
                                        {getTimeAgo(item.created_at)}
                                    </Text>

                                </View>

                                {!item.is_read && (
                                    <View style={styles.dot} />
                                )}

                            </TouchableOpacity>

                        );
                    })

                )}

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

    unreadCard: {
        borderWidth: 1,
        borderColor: COLORS.border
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
    },

    centerContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 45
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 15
    },

    emptyText: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 10,
        textAlign: "center"
    }

});