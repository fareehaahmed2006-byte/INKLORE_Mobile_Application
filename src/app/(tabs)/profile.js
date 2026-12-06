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

export default function ProfileScreen() {

        const router = useRouter();

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.content}>

                {/* Header */}
                <Text style={styles.smallHeading}>YOUR SPACE</Text>
                <Text style={styles.heading}>My Profile</Text>

                {/* Profile Card */}
                <View style={styles.profileCard}>

                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>A</Text>
                        </View>

                        <View style={styles.editIcon}>
                            <Ionicons
                                name="pencil"
                                size={14}
                                color={COLORS.white}
                            />
                        </View>
                    </View>

                    <Text style={styles.name}>Art Enthusiast</Text>

                    <Text style={styles.email}>
                        user@example.com
                    </Text>

                    <Text style={styles.bio}>
                        Exploring creativity, one artwork at a time.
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

                {/* Statistics */}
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
                        <Text style={styles.statNumber}>0</Text>
                        <Text style={styles.statLabel}>Artworks</Text>
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <View style={styles.stat}>
                        <Ionicons
                            name="heart-outline"
                            size={22}
                            color={COLORS.terracotta}
                        />
                        <Text style={styles.statNumber}>0</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>

                </View>

                {/* Account Settings */}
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

                </View>

                {/* Logout */}
                <TouchableOpacity style={styles.logoutButton}>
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