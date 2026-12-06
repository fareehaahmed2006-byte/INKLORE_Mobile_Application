import { useState } from "react";

import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../constants/colors";

export default function SettingsScreen() {

    const router = useRouter();

    const [notifications, setNotifications] = useState(true);
    const [emailUpdates, setEmailUpdates] = useState(false);

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* HEADER */}
            <View style={styles.header}>

                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={25}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Settings</Text>

                <View style={{ width: 25 }} />

            </View>

            {/* ACCOUNT */}
            <Text style={styles.sectionTitle}>Account</Text>

            <View style={styles.card}>

                <TouchableOpacity
                    style={styles.settingRow}
                    onPress={() => router.push("/edit-profile")}
                >
                    <View style={styles.iconBox}>
                        <Ionicons name="person-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Edit Profile</Text>
                        <Text style={styles.settingDescription}>
                            Update your personal information
                        </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity style={styles.settingRow}>
                    <View style={styles.iconBox}>
                        <Ionicons name="lock-closed-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Privacy</Text>
                        <Text style={styles.settingDescription}>
                            Manage your privacy preferences
                        </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
                </TouchableOpacity>

            </View>

            {/* NOTIFICATIONS */}
            <Text style={styles.sectionTitle}>Notifications</Text>

            <View style={styles.card}>

                <View style={styles.settingRow}>

                    <View style={styles.iconBox}>
                        <Ionicons name="notifications-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Push Notifications</Text>
                        <Text style={styles.settingDescription}>
                            Receive activity notifications
                        </Text>
                    </View>

                    <Switch
                        value={notifications}
                        onValueChange={setNotifications}
                        trackColor={{
                            false: COLORS.border,
                            true: COLORS.terracotta
                        }}
                        thumbColor={COLORS.white}
                    />

                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>

                    <View style={styles.iconBox}>
                        <Ionicons name="mail-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Email Updates</Text>
                        <Text style={styles.settingDescription}>
                            Receive updates through email
                        </Text>
                    </View>

                    <Switch
                        value={emailUpdates}
                        onValueChange={setEmailUpdates}
                        trackColor={{
                            false: COLORS.border,
                            true: COLORS.terracotta
                        }}
                        thumbColor={COLORS.white}
                    />

                </View>

            </View>

            {/* PREFERENCES */}
            <Text style={styles.sectionTitle}>Preferences</Text>

            <View style={styles.card}>

                <View style={styles.settingRow}>

                    <View style={styles.iconBox}>
                        <Ionicons name="moon-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Appearance</Text>
                        <Text style={styles.settingDescription}>
                            Light theme
                        </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />

                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>

                    <View style={styles.iconBox}>
                        <Ionicons name="language-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>Language</Text>
                        <Text style={styles.settingDescription}>
                            English
                        </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />

                </View>

            </View>

            {/* ABOUT */}
            <Text style={styles.sectionTitle}>More</Text>

            <View style={styles.card}>

                <TouchableOpacity
                    style={styles.settingRow}
                    onPress={() => router.push("/about")}
                >

                    <View style={styles.iconBox}>
                        <Ionicons name="information-circle-outline" size={21} color={COLORS.terracotta} />
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingName}>About InkLore</Text>
                        <Text style={styles.settingDescription}>
                            Learn more about InkLore
                        </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />

                </TouchableOpacity>

            </View>

            <Text style={styles.footer}>InkLore · Version 1.0.0</Text>

            <View style={{ height: 35 }} />

        </ScrollView>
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
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 30
    },

    headerTitle: {
        fontSize: 23,
        fontWeight: "bold",
        color: COLORS.dark
    },

    sectionTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 12,
        marginTop: 15
    },

    card: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        paddingHorizontal: 15,
        marginBottom: 12
    },

    settingRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16
    },

    iconBox: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: COLORS.beige,
        alignItems: "center",
        justifyContent: "center"
    },

    settingInfo: {
        flex: 1,
        marginLeft: 13
    },

    settingName: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark
    },

    settingDescription: {
        fontSize: 11,
        color: COLORS.gray,
        marginTop: 5
    },

    divider: {
        height: 1,
        backgroundColor: COLORS.border
    },

    footer: {
        textAlign: "center",
        color: COLORS.gray,
        fontSize: 12,
        marginTop: 25
    }

});