import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { supabase } from "../../lib/supabase";

export default function AdminReports() {

    const router = useRouter();

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchReports = async () => {

        const { data, error } = await supabase
            .from("reports")
            .select(`
                id,
                reason,
                details,
                status,
                created_at,
                artworks (
                    title
                )
            `)
            .order("created_at", { ascending: false });

        if (error) {
            console.log("Reports error:", error.message);
            setError("Admin permission is required to view reports.");
            setReports([]);
            return;
        }

        setError("");
        setReports(data || []);
    };

    useFocusEffect(
        useCallback(() => {

            const loadReports = async () => {
                setLoading(true);
                await fetchReports();
                setLoading(false);
            };

            loadReports();

        }, [])
    );

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchReports();
        setRefreshing(false);
    };

    const renderReport = ({ item }) => (

        <View style={styles.reportCard}>

            <View style={styles.reportHeader}>
                <Ionicons
                    name="flag-outline"
                    size={23}
                    color="#A65D48"
                />

                <Text style={styles.reportStatus}>
                    {item.status || "Pending"}
                </Text>
            </View>

            <Text style={styles.reason}>
                {item.reason}
            </Text>

            <Text style={styles.artwork}>
                Artwork: {item.artworks?.title || "Unavailable"}
            </Text>

            {item.details ? (
                <Text style={styles.details}>
                    {item.details}
                </Text>
            ) : null}

            <Text style={styles.date}>
                {new Date(item.created_at).toLocaleDateString()}
            </Text>

        </View>
    );

    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={25}
                        color="#292722"
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Manage Reports
                </Text>

                <View style={{ width: 25 }} />

            </View>

            <View style={styles.statsCard}>

                <Ionicons
                    name="flag-outline"
                    size={30}
                    color="#A65D48"
                />

                <View>
                    <Text style={styles.statsNumber}>
                        {reports.length}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Total Reports
                    </Text>
                </View>

            </View>

            <Text style={styles.sectionTitle}>
                Submitted Reports
            </Text>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color="#A65D48"
                    style={{ marginTop: 40 }}
                />

            ) : error ? (

                <View style={styles.messageContainer}>
                    <Ionicons
                        name="lock-closed-outline"
                        size={35}
                        color="#A65D48"
                    />

                    <Text style={styles.messageTitle}>
                        Admin Access Required
                    </Text>

                    <Text style={styles.message}>
                        {error}
                    </Text>
                </View>

            ) : (

                <FlatList
                    data={reports}
                    keyExtractor={(item) => item.id}
                    renderItem={renderReport}
                    contentContainerStyle={styles.list}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            No reports have been submitted.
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
        fontSize: 21,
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

    reportCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 16,
        marginBottom: 13
    },

    reportHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    reportStatus: {
        color: "#A65D48",
        fontSize: 13,
        fontWeight: "600"
    },

    reason: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#292722",
        marginTop: 12
    },

    artwork: {
        fontSize: 13,
        color: "#8A867F",
        marginTop: 7
    },

    details: {
        fontSize: 13,
        color: "#292722",
        marginTop: 8
    },

    date: {
        fontSize: 12,
        color: "#8A867F",
        marginTop: 10
    },

    messageContainer: {
        alignItems: "center",
        marginTop: 55,
        paddingHorizontal: 20
    },

    messageTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#292722",
        marginTop: 15
    },

    message: {
        fontSize: 13,
        color: "#8A867F",
        textAlign: "center",
        marginTop: 8,
        lineHeight: 20
    },

    emptyText: {
        textAlign: "center",
        color: "#8A867F",
        marginTop: 40
    }

});