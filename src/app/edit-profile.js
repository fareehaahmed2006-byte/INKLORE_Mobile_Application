import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { decode } from "base64-arraybuffer";
import * as ImagePicker from "expo-image-picker";

import COLORS from "../constants/colors";
import { supabase } from "../lib/supabase";

export default function EditProfileScreen() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");

    const [avatarUrl, setAvatarUrl] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    // FETCH PROFILE
    const fetchProfile = async () => {
        try {
            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                Alert.alert("Error", "Please log in again.");
                router.replace("/auth/login");
                return;
            }

            setEmail(user.email || "");

            const { data, error } = await supabase
                .from("profiles")
                .select("full_name, username, bio, avatar_url")
                .eq("id", user.id)
                .single();

            if (error) {
                Alert.alert("Profile Error", error.message);
                return;
            }

            setName(data.full_name || "");
            setUsername(data.username || "");
            setBio(data.bio || "");
            setAvatarUrl(data.avatar_url || null);

        } catch (error) {
            Alert.alert("Error", error.message);
        } finally {
            setLoading(false);
        }
    };

    // SELECT PROFILE PHOTO
    const pickImage = async () => {
        try {
            const permission =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    "Permission Required",
                    "Please allow gallery access to select a profile picture."
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
                base64: true
            });

            if (!result.canceled) {
                setSelectedImage(result.assets[0]);
            }

        } catch (error) {
            Alert.alert("Image Error", error.message);
        }
    };

    // UPLOAD PROFILE PHOTO
    const uploadProfilePhoto = async (userId) => {
        if (!selectedImage) {
            return avatarUrl;
        }

        const extension = selectedImage.mimeType === "image/png"
            ? "png"
            : selectedImage.mimeType === "image/webp"
                ? "webp"
                : "jpg";

        const filePath =
            `${userId}/profile-${Date.now()}.${extension}`;

        const contentType =
            selectedImage.mimeType || "image/jpeg";

        const { error: uploadError } = await supabase.storage
            .from("artwork-images")
            .upload(
                filePath,
                decode(selectedImage.base64),
                {
                    contentType,
                    upsert: false
                }
            );

        if (uploadError) {
            throw uploadError;
        }

        const { data } = supabase.storage
            .from("artwork-images")
            .getPublicUrl(filePath);

        return data.publicUrl;
    };

    // SAVE PROFILE
    const handleSave = async () => {
        if (!name.trim()) {
            Alert.alert(
                "Missing Information",
                "Please enter your full name."
            );
            return;
        }

        setSaving(true);

        try {
            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                Alert.alert("Error", "Please log in again.");
                return;
            }

            // Upload selected photo if there is one
            const newAvatarUrl = await uploadProfilePhoto(user.id);

            // Update profile information and photo URL
            const { error } = await supabase
                .from("profiles")
                .update({
                    full_name: name.trim(),
                    username: username.trim() || null,
                    bio: bio.trim(),
                    avatar_url: newAvatarUrl
                })
                .eq("id", user.id);

            if (error) {
                throw error;
            }

            // Remove previous photo after successful profile update
            if (selectedImage && avatarUrl) {
                try {
                    const marker =
                        "/storage/v1/object/public/artwork-images/";

                    const imagePath = decodeURIComponent(
                        avatarUrl.split(marker)[1] || ""
                    );

                    if (imagePath) {
                        await supabase.storage
                            .from("artwork-images")
                            .remove([imagePath]);
                    }
                } catch (cleanupError) {
                    console.log(
                        "Old profile photo cleanup error:",
                        cleanupError.message
                    );
                }
            }

            Alert.alert(
                "Success",
                "Your profile has been updated successfully!",
                [
                    {
                        text: "OK",
                        onPress: () => router.back()
                    }
                ]
            );

        } catch (error) {
            console.log("Profile update error:", error.message);

            Alert.alert(
                "Update Failed",
                error.message || "Could not update your profile."
            );

        } finally {
            setSaving(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Edit Profile</Text>

                <View style={{ width: 24 }} />
            </View>

            {/* PROFILE PHOTO */}
            <View style={styles.avatarSection}>
                <View style={styles.avatar}>
                    {selectedImage ? (
                        <Image
                            source={{ uri: selectedImage.uri }}
                            style={styles.avatarImage}
                        />
                    ) : avatarUrl ? (
                        <Image
                            source={{ uri: avatarUrl }}
                            style={styles.avatarImage}
                        />
                    ) : (
                        <Text style={styles.avatarText}>
                            {name
                                ? name.charAt(0).toUpperCase()
                                : "A"}
                        </Text>
                    )}
                </View>

                <TouchableOpacity
                    onPress={pickImage}
                    disabled={saving}
                >
                    <Text style={styles.changePhoto}>
                        Change Photo
                    </Text>
                </TouchableOpacity>
            </View>

            {/* FULL NAME */}
            <Text style={styles.label}>Full Name</Text>

            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
            />

            {/* USERNAME */}
            <Text style={styles.label}>Username</Text>

            <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter username"
                autoCapitalize="none"
            />

            {/* EMAIL */}
            <Text style={styles.label}>Email Address</Text>

            <TextInput
                style={styles.input}
                value={email}
                editable={false}
                placeholder="Email address"
                keyboardType="email-address"
            />

            {/* BIO */}
            <Text style={styles.label}>Bio</Text>

            <TextInput
                style={[styles.input, styles.bioInput]}
                value={bio}
                onChangeText={setBio}
                placeholder="Tell us about yourself"
                multiline
                maxLength={150}
            />

            {/* SAVE BUTTON */}
            <TouchableOpacity
                style={[
                    styles.saveButton,
                    (loading || saving) && styles.disabledButton
                ]}
                onPress={handleSave}
                disabled={loading || saving}
            >
                {saving ? (
                    <ActivityIndicator color={COLORS.white} />
                ) : (
                    <Text style={styles.saveButtonText}>
                        {loading ? "Loading..." : "Save Changes"}
                    </Text>
                )}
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
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: COLORS.terracotta,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
        overflow: "hidden"
    },

    avatarImage: {
        width: "100%",
        height: "100%",
        borderRadius: 55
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

    disabledButton: {
        opacity: 0.7
    },

    saveButtonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: "bold"
    }
});