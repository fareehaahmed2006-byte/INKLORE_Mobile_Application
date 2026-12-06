
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../constants/colors";

export default function AboutScreen() {

    const router = useRouter();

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

                <Text style={styles.headerTitle}>
                    About InkLore
                </Text>

                <View style={{ width: 25 }} />

            </View>

            {/* LOGO */}
            <View style={styles.logoSection}>

                <View style={styles.logoCircle}>
                    <Ionicons
                        name="color-palette-outline"
                        size={55}
                        color={COLORS.terracotta}
                    />
                </View>

                <Text style={styles.logoText}>
                    InkLore
                </Text>

                <Text style={styles.tagline}>
                    Every talent has a story.
                </Text>

                <Text style={styles.version}>
                    Version 1.0.0
                </Text>

            </View>

            {/* ABOUT */}
            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    Our Story
                </Text>

                <Text style={styles.description}>
                    InkLore is a creative space designed for
                    artists and art enthusiasts to share,
                    discover and appreciate creativity.
                    {"\n\n"}
                    From beautiful sketches and nature-inspired
                    creations to flowers, animals and everyday
                    objects, InkLore brings different forms of
                    artistic expression together.
                </Text>

            </View>

            {/* WHAT YOU CAN DO */}
            <View style={styles.section}>

                <Text style={styles.sectionTitle}>
                    What You Can Do
                </Text>

                <View style={styles.featureCard}>

                    <Ionicons
                        name="cloud-upload-outline"
                        size={25}
                        color={COLORS.terracotta}
                    />

                    <View style={styles.featureText}>
                        <Text style={styles.featureTitle}>
                            Share Your Art
                        </Text>

                        <Text style={styles.featureDescription}>
                            Upload and showcase your creative work.
                        </Text>
                    </View>

                </View>

                <View style={styles.featureCard}>

                    <Ionicons
                        name="compass-outline"
                        size={25}
                        color={COLORS.terracotta}
                    />

                    <View style={styles.featureText}>
                        <Text style={styles.featureTitle}>
                            Explore Creativity
                        </Text>

                        <Text style={styles.featureDescription}>
                            Discover artworks across different categories.
                        </Text>
                    </View>

                </View>

                <View style={styles.featureCard}>

                    <Ionicons
                        name="people-outline"
                        size={25}
                        color={COLORS.terracotta}
                    />

                    <View style={styles.featureText}>
                        <Text style={styles.featureTitle}>
                            Connect With Artists
                        </Text>

                        <Text style={styles.featureDescription}>
                            Discover artists and appreciate their creations.
                        </Text>
                    </View>

                </View>

                <View style={styles.featureCard}>

                    <Ionicons
                        name="heart-outline"
                        size={25}
                        color={COLORS.terracotta}
                    />

                    <View style={styles.featureText}>
                        <Text style={styles.featureTitle}>
                            Save Your Favorites
                        </Text>

                        <Text style={styles.featureDescription}>
                            Keep a personal collection of inspiring artworks.
                        </Text>
                    </View>

                </View>

            </View>

            {/* MISSION */}
            <View style={styles.missionCard}>

                <Ionicons
                    name="sparkles-outline"
                    size={30}
                    color={COLORS.terracotta}
                />

                <Text style={styles.missionTitle}>
                    Our Mission
                </Text>

                <Text style={styles.missionText}>
                    To provide a welcoming space where creativity
                    can be shared, discovered and appreciated.
                </Text>

            </View>

            {/* FOOTER */}
            <Text style={styles.footer}>
                Made with creativity ♡
            </Text>

            <View style={{ height: 30 }} />

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingTop: 55
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 25
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.dark
    },

    logoSection: {
        alignItems: "center",
        paddingVertical: 25
    },

    logoCircle: {
        width: 115,
        height: 115,
        borderRadius: 60,
        backgroundColor: COLORS.beige,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 15
    },

    logoText: {
        fontSize: 32,
        fontWeight: "bold",
        color: COLORS.terracotta
    },

    tagline: {
        fontSize: 14,
        color: COLORS.gray,
        marginTop: 7
    },

    version: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 12
    },

    section: {
        paddingHorizontal: 22,
        marginTop: 25
    },

    sectionTitle: {
        fontSize: 21,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 15
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        lineHeight: 24
    },

    featureCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        padding: 17,
        borderRadius: 13,
        marginBottom: 12,
        gap: 15
    },

    featureText: {
        flex: 1
    },

    featureTitle: {
        fontSize: 15,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 5
    },

    featureDescription: {
        fontSize: 12,
        color: COLORS.gray,
        lineHeight: 19
    },

    missionCard: {
        backgroundColor: COLORS.beige,
        marginHorizontal: 22,
        marginTop: 30,
        padding: 22,
        borderRadius: 15,
        alignItems: "center"
    },

    missionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 12,
        marginBottom: 10
    },

    missionText: {
        fontSize: 13,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 22
    },

    footer: {
        textAlign: "center",
        color: COLORS.terracotta,
        fontSize: 13,
        fontWeight: "600",
        marginTop: 30
    }

});