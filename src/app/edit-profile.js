import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import COLORS from "../constants/colors";

export default function EditProfileScreen() {
    const router = useRouter();

    const [name, setName] = useState("Art Enthusiast");
    const [username, setUsername] = useState("artlover");
    const [email, setEmail] = useState("artlover@example.com");
    const [bio, setBio] = useState(
        "Exploring creativity, one artwork at a time."
    );

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.dark} />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Edit Profile</Text>

                <View style={{ width: 24 }} />
            </View>

            <View style={styles.avatarSection}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>A</Text>
                </View>

                <TouchableOpacity>
                    <Text style={styles.changePhoto}>Change Photo</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.label}>Full Name</Text>
            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
            />

            <Text style={styles.label}>Username</Text>
            <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter username"
            />

            <Text style={styles.label}>Email Address</Text>
            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter email"
                keyboardType="email-address"
            />

            <Text style={styles.label}>Bio</Text>
            <TextInput
                style={[styles.input, styles.bioInput]}
                value={bio}
                onChangeText={setBio}
                placeholder="Tell us about yourself"
                multiline
                maxLength={150}
            />

            <TouchableOpacity
                style={styles.saveButton}
                onPress={() => router.back()}
            >
                <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cream
    },

    content: {
        padding: 20,
        paddingTop: 55,
        paddingBottom: 40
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

    avatarSection: {
        alignItems: "center",
        marginBottom: 30
    },

    avatar: {
        width: 95,
        height: 95,
        borderRadius: 50,
        backgroundColor: COLORS.terracotta,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12
    },

    avatarText: {
        fontSize: 38,
        color: COLORS.white,
        fontWeight: "bold"
    },

    changePhoto: {
        color: COLORS.terracotta,
        fontWeight: "600",
        fontSize: 14
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 9,
        marginTop: 15
    },

    input: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: 14,
        fontSize: 14,
        color: COLORS.dark
    },

    bioInput: {
        height: 100,
        textAlignVertical: "top"
    },

    saveButton: {
        backgroundColor: COLORS.terracotta,
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 30
    },

    saveButtonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: "bold"
    }
});