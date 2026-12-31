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

export default function SignupScreen() {

    const router = useRouter();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {

        if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
            Alert.alert("Missing Information", "Please fill in all fields.");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Password Error", "Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Password Error", "Password must contain at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            const { data, error } = await supabase.auth.signUp({
                email: email.trim().toLowerCase(),
                password: password,
                options: {
                    data: {
                        full_name: fullName.trim()
                    }
                }
            });

            if (error) {
                Alert.alert("Signup Failed", error.message);
                return;
            }

            if (data.session) {
                Alert.alert("Success", "Your InkLore account has been created!");
                router.replace("/(tabs)");
            } else {
                Alert.alert(
                    "Check Your Email",
                    "Your account has been created. Please check your email to confirm your account before logging in.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.replace("/auth/login")
                        }
                    ]
                );
            }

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

            {/* HEADING */}

            <View style={styles.headingContainer}>
                <Text style={styles.heading}>
                    Join Our{"\n"}Creative World.
                </Text>

                <Text style={styles.description}>
                    Create your account and become part of
                    a community that celebrates art and creativity.
                </Text>
            </View>

            {/* SIGNUP FORM */}

            <View style={styles.form}>

                <Text style={styles.label}>Full Name</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    placeholderTextColor={COLORS.gray}
                    value={fullName}
                    onChangeText={setFullName}
                />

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
                    placeholder="Create a password"
                    placeholderTextColor={COLORS.gray}
                    secureTextEntry={true}
                    value={password}
                    onChangeText={setPassword}
                />

                <Text style={styles.label}>Confirm Password</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Re-enter your password"
                    placeholderTextColor={COLORS.gray}
                    secureTextEntry={true}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                />

                {/* CREATE ACCOUNT BUTTON */}

                <TouchableOpacity
                    style={styles.signupButton}
                    onPress={handleSignup}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <Text style={styles.signupButtonText}>
                            Create Account
                        </Text>
                    )}
                </TouchableOpacity>

            </View>

            {/* LOGIN NAVIGATION */}

            <View style={styles.loginContainer}>
                <Text style={styles.loginText}>
                    Already have an account?
                </Text>

                <Link href="/auth/login" asChild>
                    <TouchableOpacity>
                        <Text style={styles.loginLink}>
                            {" "}Log In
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
        paddingTop: 50,
        paddingBottom: 30,
    },

    header: {
        alignItems: "center",
        marginBottom: 40,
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
        marginBottom: 27,
    },

    heading: {
        fontSize: 38,
        fontWeight: "bold",
        color: COLORS.dark,
        lineHeight: 46,
        marginBottom: 12,
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        lineHeight: 22,
    },

    form: {
        width: "100%",
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 9,
    },

    input: {
        height: 53,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 14,
        color: COLORS.dark,
        backgroundColor: COLORS.white,
        marginBottom: 19,
    },

    signupButton: {
        backgroundColor: COLORS.terracotta,
        height: 55,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },

    signupButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },

    loginContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 30,
    },

    loginText: {
        color: COLORS.gray,
        fontSize: 13,
    },

    loginLink: {
        color: COLORS.terracotta,
        fontWeight: "bold",
        fontSize: 13,
    },

    footer: {
        textAlign: "center",
        color: COLORS.gray,
        fontSize: 11,
        marginTop: 35,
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