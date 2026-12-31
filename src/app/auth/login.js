import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { Link, useRouter } from "expo-router";
import { useState } from "react";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function LoginScreen() {

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {

        if (!email.trim() || !password) {
            Alert.alert("Missing Information", "Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.trim().toLowerCase(),
                password: password
            });

            if (error) {
                Alert.alert("Login Failed", error.message);
                return;
            }

            Alert.alert("Welcome Back!", "You have successfully logged in.");

            router.replace("/(tabs)");

        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <StatusBar barStyle="dark-content" />

            {/* BACK TO HOME */}

            <Link href="/" asChild>
                <TouchableOpacity style={styles.backButton}>
                    <Text style={styles.backText}>← Back to Home</Text>
                </TouchableOpacity>
            </Link>

            {/* BRAND */}

            <View style={styles.header}>
                <Link href="/" asChild>
                    <TouchableOpacity>
                        <Text style={styles.logo}>InkLore</Text>
                    </TouchableOpacity>
                </Link>

                <Text style={styles.brandTagline}>
                    EVERY TALENT HAS A STORY
                </Text>
            </View>

            {/* WELCOME TEXT */}

            <View style={styles.headingContainer}>
                <Text style={styles.heading}>
                    Welcome{"\n"}Back.
                </Text>

                <Text style={styles.description}>
                    Continue your creative journey and
                    explore a world of inspiration.
                </Text>
            </View>

            {/* LOGIN FORM */}

            <View style={styles.form}>

                <Text style={styles.label}>Email Address</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your email address"
                    placeholderTextColor={COLORS.gray}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={styles.label}>Password</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.gray}
                    secureTextEntry={true}
                    value={password}
                    onChangeText={setPassword}
                />

                {/* FORGOT PASSWORD */}

                <TouchableOpacity
                    style={styles.forgotContainer}
                    onPress={() => Alert.alert(
                        "Forgot Password",
                        "Password recovery will be implemented next."
                    )}
                >
                    <Text style={styles.forgotText}>
                        Forgot Password?
                    </Text>
                </TouchableOpacity>

                {/* LOGIN BUTTON */}

                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleLogin}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <Text style={styles.loginButtonText}>
                            Log In
                        </Text>
                    )}
                </TouchableOpacity>

            </View>

            {/* SIGNUP NAVIGATION */}

            <View style={styles.signupContainer}>
                <Text style={styles.signupText}>
                    Don't have an account?
                </Text>

                <Link href="/auth/signup" asChild>
                    <TouchableOpacity>
                        <Text style={styles.signupLink}>
                            {" "}Sign Up
                        </Text>
                    </TouchableOpacity>
                </Link>
            </View>

            {/* FOOTER */}

            <Text style={styles.footer}>
                A little space for a lot of creativity.
            </Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
    },

    content: {
        flexGrow: 1,
        paddingHorizontal: 28,
        paddingTop: 65,
        paddingBottom: 30,
    },

    header: {
        alignItems: "center",
        marginBottom: 65,
    },

    logo: {
        fontSize: 34,
        fontWeight: "bold",
        color: COLORS.terracotta,
        letterSpacing: 1,
    },

    brandTagline: {
        fontSize: 9,
        letterSpacing: 2,
        color: COLORS.gray,
        marginTop: 5,
    },

    headingContainer: {
        marginBottom: 35,
    },

    heading: {
        fontSize: 43,
        fontWeight: "bold",
        color: COLORS.dark,
        lineHeight: 51,
        marginBottom: 12,
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        lineHeight: 23,
    },

    form: {
        width: "100%",
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 10,
    },

    input: {
        height: 55,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 14,
        color: COLORS.dark,
        backgroundColor: COLORS.white,
        marginBottom: 23,
    },

    forgotContainer: {
        alignItems: "flex-end",
        marginTop: -10,
        marginBottom: 27,
    },

    forgotText: {
        color: COLORS.terracotta,
        fontSize: 13,
        fontWeight: "600",
    },

    loginButton: {
        backgroundColor: COLORS.terracotta,
        height: 55,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    loginButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },

    signupContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 35,
    },

    signupText: {
        color: COLORS.gray,
        fontSize: 13,
    },

    signupLink: {
        color: COLORS.terracotta,
        fontWeight: "bold",
        fontSize: 13,
    },

    footer: {
        textAlign: "center",
        color: COLORS.gray,
        fontSize: 11,
        marginTop: 45,
    },

    backButton: {
        alignSelf: "flex-start",
        marginBottom: 25,
    },

    backText: {
        color: COLORS.terracotta,
        fontSize: 14,
        fontWeight: "600",
    },

});