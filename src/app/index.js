import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Link } from "expo-router";
import COLORS from "../constants/colors";

export default function WelcomeScreen() {
    return (
        <View style={styles.container}>

            <StatusBar
                barStyle="dark-content"
                backgroundColor={COLORS.cream}
            />

            {/* LOGO */}
            <View style={styles.header}>
                <Text style={styles.logo}>InkLore</Text>
            </View>

            {/* HERO IMAGE */}
            <View style={styles.imageContainer}>
                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1000"
                    }}
                    style={styles.heroImage}
                />
            </View>

            {/* MAIN CONTENT */}
            <View style={styles.content}>

                <Text style={styles.tagline}>
                    A WORLD OF ART & INSPIRATION
                </Text>

                <Text style={styles.heading}>
                    Every Talent{"\n"}
                    Has a Story.
                </Text>

                <Text style={styles.description}>
                    Discover beautiful artwork, share your
                    creativity, and find inspiration in every
                    little detail.
                </Text>

                {/* LOGIN BUTTON */}
                <Link href="/auth/login" asChild>
                    <TouchableOpacity style={styles.primaryButton}>
                        <Text style={styles.primaryButtonText}>
                            Log In
                        </Text>
                    </TouchableOpacity>
                </Link>

                {/* SIGNUP BUTTON */}
                <Link href="/auth/signup" asChild>
                    <TouchableOpacity style={styles.secondaryButton}>
                        <Text style={styles.secondaryButtonText}>
                            Create Account
                        </Text>
                    </TouchableOpacity>
                </Link>

                <Text style={styles.footer}>
                    A little space for a lot of creativity.
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingHorizontal: 28,
        paddingTop: 55,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
    },

    logo: {
    fontSize: 32,
    fontWeight: "bold",
    color: COLORS.terracotta,
    letterSpacing: 1,
    },
    
    imageContainer: {
        width: "100%",
        height: 290,
        borderRadius: 22,
        overflow: "hidden",
        marginBottom: 28,
    },

    heroImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },

    content: {
        alignItems: "center",
    },

    tagline: {
        fontSize: 11,
        letterSpacing: 3,
        color: COLORS.terracotta,
        fontWeight: "bold",
        marginBottom: 12,
    },

    heading: {
        fontSize: 37,
        fontWeight: "bold",
        color: COLORS.dark,
        textAlign: "center",
        lineHeight: 45,
        marginBottom: 15,
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 23,
        marginBottom: 25,
        paddingHorizontal: 8,
    },

    primaryButton: {
        width: "100%",
        backgroundColor: COLORS.terracotta,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 13,
    },

    primaryButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },

    secondaryButton: {
        width: "100%",
        borderWidth: 1.5,
        borderColor: COLORS.terracotta,
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
    },

    secondaryButtonText: {
        color: COLORS.terracotta,
        fontSize: 16,
        fontWeight: "bold",
    },

    footer: {
        color: COLORS.gray,
        fontSize: 11,
        marginTop: 22,
        marginBottom: 15,
    },

});