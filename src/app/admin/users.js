import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function AdminUsers() {

    const router = useRouter();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchUsers = async () => {

        const { data, error } = await supabase
            .from("profiles")
            .select("id, full_name, username, avatar_url, created_at")
            .order("created_at", { ascending: false });

        if (error) {
            console.log("Users error:", error.message);
            return;
        }

        setUsers(data || []);
    };

    useFocusEffect(
        useCallback(() => {

            const loadUsers = async () => {
                setLoading(true);
                await fetchUsers();
                setLoading(false);
            };

            loadUsers();

        }, [])
    );

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchUsers();
        setRefreshing(false);
    };

    const renderUser = ({ item }) => {

        const name = item.full_name || "Unnamed User";

        return (
            <View style={styles.userCard}>

                {item.avatar_url ? (
                    <Image
                        source={{ uri: item.avatar_url }}
                        style={styles.avatar}
                    />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>
                            {name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                )}

                <View style={styles.userInfo}>
                    <Text style={styles.userName}>
                        {name}
                    </Text>

                    <Text style={styles.username}>
                        {item.username
                            ? `@${item.username}`
                            : "No username"}
                    </Text>

                    <Text style={styles.joinDate}>
                        Joined: {
                            item.created_at
                                ? new Date(item.created_at).toLocaleDateString()
                                : "Unknown"
                        }
                    </Text>
                </View>

                <Ionicons
                    name="person-circle-outline"
                    size={25}
                    color={COLORS.terracotta || "#A65D48"}
                />

            </View>
        );
    };

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={25}
                        color={COLORS.dark || "#292722"}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Manage Users
                </Text>

                <View style={{ width: 25 }} />
            </View>

            <View style={styles.statsCard}>
                <Ionicons
                    name="people-outline"
                    size={30}
                    color={COLORS.terracotta || "#A65D48"}
                />

                <View>
                    <Text style={styles.statsNumber}>
                        {users.length}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Registered Users
                    </Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>
                All Users
            </Text>

            {loading ? (
                <ActivityIndicator
                    size="large"
                    color={COLORS.terracotta || "#A65D48"}
                    style={{ marginTop: 40 }}
                />
            ) : (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id}
                    renderItem={renderUser}
                    contentContainerStyle={styles.list}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            No registered users found.
                        </Text>
                    }
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F8F5F0",
        padding: 20
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 25
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#292722"
    },

    statsCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 20,
        flexDirection: "row",
        alignItems: "center",
        gap: 18,
        marginBottom: 25
    },

    statsNumber: {
        fontSize: 25,
        fontWeight: "bold",
        color: "#292722"
    },

    statsLabel: {
        fontSize: 14,
        color: "#8A867F"
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#292722",
        marginBottom: 15
    },

    list: {
        paddingBottom: 25
    },

    userCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 15,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center"
    },

    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25
    },

    avatarPlaceholder: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#EAE3D9",
        justifyContent: "center",
        alignItems: "center"
    },

    avatarText: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#A65D48"
    },

    userInfo: {
        flex: 1,
        marginLeft: 13
    },

    userName: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#292722"
    },

    username: {
        fontSize: 13,
        color: "#8A867F",
        marginTop: 3
    },

    joinDate: {
        fontSize: 12,
        color: "#8A867F",
        marginTop: 4
    },

    emptyText: {
        textAlign: "center",
        color: "#8A867F",
        marginTop: 40,
        fontSize: 14
    }

});