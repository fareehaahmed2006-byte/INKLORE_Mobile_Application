import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { supabase } from "../../lib/supabase";

export default function AdminProfile() {

    const router = useRouter();

    const [profile, setProfile] = useState(null);
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {

        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            console.log("User error:", authError?.message);
            setLoading(false);
            return;
        }

        setEmail(user.email || "");

        const { data, error } = await supabase
            .from("profiles")
            .select("full_name, username, bio, avatar_url")
            .eq("id", user.id)
            .single();

        if (error) {
            console.log("Profile error:", error.message);
        } else {
            setProfile(data);
        }

        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            fetchProfile();
        }, [])
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#A65D48" />
            </View>
        );
    }

    const name = profile?.full_name || "User";

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >

            <View style={styles.header}>

                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={25}
                        color="#292722"
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Admin Profile
                </Text>

                <View style={{ width: 25 }} />

            </View>

            <View style={styles.profileCard}>

                {profile?.avatar_url ? (
                    <Image
                        source={{ uri: profile.avatar_url }}
                        style={styles.avatar}
                    />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>
                            {name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                )}

                <Text style={styles.name}>
                    {name}
                </Text>

                <Text style={styles.username}>
                    {profile?.username
                        ? `@${profile.username}`
                        : "No username"}
                </Text>

                <View style={styles.adminBadge}>
                    <Ionicons
                        name="shield-checkmark"
                        size={15}
                        color="#A65D48"
                    />
                    <Text style={styles.adminBadgeText}>
                        Admin Panel
                    </Text>
                </View>

            </View>

            <Text style={styles.sectionTitle}>
                Account Information
            </Text>

            <View style={styles.infoCard}>

                <View style={styles.infoRow}>
                    <Ionicons
                        name="person-outline"
                        size={21}
                        color="#A65D48"
                    />

                    <View style={styles.infoText}>
                        <Text style={styles.label}>Full Name</Text>
                        <Text style={styles.value}>{name}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                    <Ionicons
                        name="mail-outline"
                        size={21}
                        color="#A65D48"
                    />

                    <View style={styles.infoText}>
                        <Text style={styles.label}>Email Address</Text>
                        <Text style={styles.value}>{email}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                    <Ionicons
                        name="at-outline"
                        size={21}
                        color="#A65D48"
                    />

                    <View style={styles.infoText}>
                        <Text style={styles.label}>Username</Text>
                        <Text style={styles.value}>
                            {profile?.username || "Not set"}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                    <Ionicons
                        name="document-text-outline"
                        size={21}
                        color="#A65D48"
                    />

                    <View style={styles.infoText}>
                        <Text style={styles.label}>Bio</Text>
                        <Text style={styles.value}>
                            {profile?.bio || "No bio added yet."}
                        </Text>
                    </View>
                </View>

            </View>

            <TouchableOpacity
                style={styles.editButton}
                onPress={() => router.push("/edit-profile")}
            >
                <Ionicons
                    name="create-outline"
                    size={20}
                    color="#FFFFFF"
                />

                <Text style={styles.editButtonText}>
                    Edit Profile
                </Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F8F5F0"
    },

    content: {
        padding: 20,
        paddingBottom: 35
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F8F5F0"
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

    profileCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 25,
        alignItems: "center",
        marginBottom: 25
    },

    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50
    },

    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#EAE3D9",
        justifyContent: "center",
        alignItems: "center"
    },

    avatarText: {
        fontSize: 38,
        fontWeight: "bold",
        color: "#A65D48"
    },

    name: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#292722",
        marginTop: 15
    },

    username: {
        fontSize: 14,
        color: "#8A867F",
        marginTop: 5
    },

    adminBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F0ECE6",
        paddingHorizontal: 13,
        paddingVertical: 7,
        borderRadius: 20,
        marginTop: 13,
        gap: 6
    },

    adminBadgeText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#A65D48"
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#292722",
        marginBottom: 13
    },

    infoCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 18
    },

    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        gap: 14
    },

    infoText: {
        flex: 1
    },

    label: {
        fontSize: 12,
        color: "#8A867F",
        marginBottom: 4
    },

    value: {
        fontSize: 14,
        color: "#292722"
    },

    divider: {
        height: 1,
        backgroundColor: "#F0ECE6"
    },

    editButton: {
        backgroundColor: "#A65D48",
        borderRadius: 12,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        marginTop: 22
    },

    editButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600"
    }

});