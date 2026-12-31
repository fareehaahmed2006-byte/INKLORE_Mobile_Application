import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";

import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function ProfileScreen() {

    const router = useRouter();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [avatarUrl, setAvatarUrl] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    const [artworkCount, setArtworkCount] = useState(0);
    const [savedCount, setSavedCount] = useState(0);

    useFocusEffect(
        useCallback(() => {

            let isActive = true;

            const fetchProfile = async () => {

                try {

                    setLoading(true);

                    const {
                        data: { user },
                        error: authError
                    } = await supabase.auth.getUser();

                    if (authError || !user) {
                        return;
                    }

                    const [
                        profileResult,
                        artworkResult,
                        savedResult
                    ] = await Promise.all([

                        supabase
                            .from("profiles")
                            .select("full_name, bio, avatar_url, role")
                            .eq("id", user.id)
                            .single(),

                        supabase
                            .from("artworks")
                            .select("*", {
                                count: "exact",
                                head: true
                            })
                            .eq("user_id", user.id),

                        supabase
                            .from("saved_artworks")
                            .select("*", {
                                count: "exact",
                                head: true
                            })
                            .eq("user_id", user.id)

                    ]);

                    if (!isActive) return;

                    if (profileResult.error) {

                        console.log(
                            "Profile error:",
                            profileResult.error.message
                        );

                        setIsAdmin(false);

                    } else {

                        setFullName(
                            profileResult.data.full_name || ""
                        );

                        setBio(
                            profileResult.data.bio || ""
                        );

                        setAvatarUrl(
                            profileResult.data.avatar_url || null
                        );

                        setIsAdmin(
                            profileResult.data.role === "admin"
                        );
                    }

                    if (artworkResult.error) {

                        console.log(
                            "Artwork count error:",
                            artworkResult.error.message
                        );

                    } else {

                        setArtworkCount(artworkResult.count || 0);
                    }

                    if (savedResult.error) {

                        console.log(
                            "Saved count error:",
                            savedResult.error.message
                        );

                    } else {

                        setSavedCount(savedResult.count || 0);
                    }

                    setEmail(user.email || "");

                } catch (error) {

                    console.log(
                        "Error fetching profile:",
                        error.message
                    );

                    if (isActive) {
                        setIsAdmin(false);
                    }

                } finally {

                    if (isActive) {
                        setLoading(false);
                    }

                }
            };

            fetchProfile();

            return () => {
                isActive = false;
            };

        }, [])
    );

    // LOGOUT
    const handleLogout = () => {

        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Log Out",
                    style: "destructive",
                    onPress: async () => {

                        const { error } =
                            await supabase.auth.signOut();

                        if (error) {
                            Alert.alert(
                                "Logout Failed",
                                error.message
                            );
                            return;
                        }

                        router.replace("/auth/login");
                    }
                }
            ]
        );
    };

    return (

        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <View style={styles.content}>

                <Text style={styles.smallHeading}>
                    YOUR SPACE
                </Text>

                <Text style={styles.heading}>
                    My Profile
                </Text>

                {/* PROFILE CARD */}
                <View style={styles.profileCard}>

                    <View style={styles.avatarContainer}>

                        <View style={styles.avatar}>

                            {avatarUrl ? (

                                <Image
                                    source={{ uri: avatarUrl }}
                                    style={styles.avatarImage}
                                />

                            ) : (

                                <Text style={styles.avatarText}>
                                    {fullName
                                        ? fullName.charAt(0).toUpperCase()
                                        : "A"}
                                </Text>

                            )}

                        </View>

                        <TouchableOpacity
                            style={styles.editIcon}
                            onPress={() => router.push("/edit-profile")}
                        >
                            <Ionicons
                                name="pencil"
                                size={14}
                                color={COLORS.white}
                            />
                        </TouchableOpacity>

                    </View>

                    <Text style={styles.name}>
                        {loading
                            ? "Loading..."
                            : fullName || "InkLore User"}
                    </Text>

                    <Text style={styles.email}>
                        {email}
                    </Text>

                    <Text style={styles.bio}>
                        {bio ||
                            "Exploring creativity, one artwork at a time."}
                    </Text>

                    <View style={styles.memberBadge}>

                        <Ionicons
                            name="color-palette-outline"
                            size={15}
                            color={COLORS.terracotta}
                        />

                        <Text style={styles.memberText}>
                            InkLore Member
                        </Text>

                    </View>

                </View>

                {/* STATISTICS */}
                <View style={styles.statsContainer}>

                    <TouchableOpacity
                        style={styles.stat}
                        onPress={() => router.push("/my-artworks")}
                    >

                        <Ionicons
                            name="images-outline"
                            size={22}
                            color={COLORS.terracotta}
                        />

                        <Text style={styles.statNumber}>
                            {artworkCount}
                        </Text>

                        <Text style={styles.statLabel}>
                            Artworks
                        </Text>

                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity
                        style={styles.stat}
                        onPress={() => router.push("/(tabs)/saved")}
                    >

                        <Ionicons
                            name="heart-outline"
                            size={22}
                            color={COLORS.terracotta}
                        />

                        <Text style={styles.statNumber}>
                            {savedCount}
                        </Text>

                        <Text style={styles.statLabel}>
                            Saved
                        </Text>

                    </TouchableOpacity>

                </View>

                {/* ACCOUNT SETTINGS */}
                <Text style={styles.sectionTitle}>
                    Account Settings
                </Text>

                <View style={styles.settingsCard}>

                    <TouchableOpacity
                        style={styles.setting}
                        onPress={() => router.push("/edit-profile")}
                    >

                        <View style={styles.settingLeft}>

                            <View style={styles.settingIcon}>
                                <Ionicons
                                    name="person-outline"
                                    size={20}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <Text style={styles.settingText}>
                                Edit Profile
                            </Text>

                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={19}
                            color={COLORS.gray}
                        />

                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity
                        style={styles.setting}
                        onPress={() => router.push("/settings")}
                    >

                        <View style={styles.settingLeft}>

                            <View style={styles.settingIcon}>
                                <Ionicons
                                    name="settings-outline"
                                    size={20}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <Text style={styles.settingText}>
                                Settings
                            </Text>

                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={19}
                            color={COLORS.gray}
                        />

                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity
                        style={styles.setting}
                        onPress={() => router.push("/about")}
                    >

                        <View style={styles.settingLeft}>

                            <View style={styles.settingIcon}>
                                <Ionicons
                                    name="information-circle-outline"
                                    size={20}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <Text style={styles.settingText}>
                                About InkLore
                            </Text>

                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={19}
                            color={COLORS.gray}
                        />

                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity
                        style={styles.setting}
                        onPress={() => router.push("/help-support")}
                    >

                        <View style={styles.settingLeft}>

                            <View style={styles.settingIcon}>
                                <Ionicons
                                    name="help-circle-outline"
                                    size={20}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <Text style={styles.settingText}>
                                Help & Support
                            </Text>

                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={19}
                            color={COLORS.gray}
                        />

                    </TouchableOpacity>

                    {/* ADMIN DASHBOARD - ADMINS ONLY */}
                    {isAdmin && (

                        <>
                            <View style={styles.separator} />

                            <TouchableOpacity
                                style={styles.setting}
                                onPress={() => router.push("/admin/dashboard")}
                            >

                                <View style={styles.settingLeft}>

                                    <View style={styles.settingIcon}>
                                        <Ionicons
                                            name="grid-outline"
                                            size={20}
                                            color={COLORS.terracotta}
                                        />
                                    </View>

                                    <Text style={styles.settingText}>
                                        Admin Dashboard
                                    </Text>

                                </View>

                                <Ionicons
                                    name="chevron-forward"
                                    size={19}
                                    color={COLORS.gray}
                                />

                            </TouchableOpacity>
                        </>

                    )}

                </View>

                {/* LOGOUT */}
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                >

                    <Ionicons
                        name="log-out-outline"
                        size={20}
                        color={COLORS.terracotta}
                    />

                    <Text style={styles.logoutText}>
                        Log Out
                    </Text>

                </TouchableOpacity>

                <Text style={styles.footer}>
                    Every talent has a story.
                </Text>

                <Text style={styles.version}>
                    InkLore · Version 1.0
                </Text>

            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
    },

    content: {
        padding: 24,
        paddingTop: 55,
        paddingBottom: 40,
    },

    smallHeading: {
        fontSize: 11,
        letterSpacing: 2,
        fontWeight: "bold",
        color: COLORS.terracotta,
        marginBottom: 8,
    },

    heading: {
        fontSize: 29,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 22,
    },

    profileCard: {
        backgroundColor: COLORS.white,
        borderRadius: 18,
        padding: 24,
        alignItems: "center",
    },

    avatarContainer: {
        position: "relative",
    },

    avatar: {
        width: 95,
        height: 95,
        borderRadius: 50,
        backgroundColor: COLORS.beige,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: COLORS.cream,
        overflow: "hidden",
    },

    avatarImage: {
        width: "100%",
        height: "100%",
        borderRadius: 50,
    },

    avatarText: {
        fontSize: 39,
        color: COLORS.terracotta,
        fontWeight: "bold",
    },

    editIcon: {
        position: "absolute",
        right: 0,
        bottom: 2,
        backgroundColor: COLORS.terracotta,
        width: 29,
        height: 29,
        borderRadius: 16,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: COLORS.white,
    },

    name: {
        fontSize: 21,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 15,
    },

    email: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 5,
    },

    bio: {
        fontSize: 14,
        color: COLORS.gray,
        marginTop: 15,
        textAlign: "center",
        lineHeight: 21,
    },

    memberBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: COLORS.cream,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 20,
        marginTop: 17,
    },

    memberText: {
        fontSize: 12,
        color: COLORS.terracotta,
        fontWeight: "600",
    },

    statsContainer: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        borderRadius: 15,
        padding: 20,
        marginTop: 18,
        justifyContent: "space-around",
        alignItems: "center",
    },

    stat: {
        alignItems: "center",
        flex: 1,
    },

    statNumber: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 7,
    },

    statLabel: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 3,
    },

    divider: {
        width: 1,
        height: 55,
        backgroundColor: COLORS.border,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 30,
        marginBottom: 13,
    },

    settingsCard: {
        backgroundColor: COLORS.white,
        borderRadius: 15,
        paddingHorizontal: 15,
    },

    setting: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
    },

    settingLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 13,
    },

    settingIcon: {
        width: 38,
        height: 38,
        borderRadius: 11,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
    },

    settingText: {
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.dark,
    },

    separator: {
        height: 1,
        backgroundColor: COLORS.border,
    },

    logoutButton: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.terracotta,
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        marginTop: 25,
    },

    logoutText: {
        color: COLORS.terracotta,
        fontSize: 15,
        fontWeight: "bold",
    },

    footer: {
        color: COLORS.terracotta,
        fontSize: 13,
        fontWeight: "600",
        textAlign: "center",
        marginTop: 28,
    },

    version: {
        color: COLORS.gray,
        fontSize: 11,
        textAlign: "center",
        marginTop: 7,
    },

});