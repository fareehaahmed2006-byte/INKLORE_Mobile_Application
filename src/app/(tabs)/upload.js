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

import { Ionicons } from "@expo/vector-icons";
import { decode } from "base64-arraybuffer";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

const categories = [
    "Nature",
    "Animals",
    "Flowers",
    "Buildings",
    "Sketch",
    "Objects"
];

export default function UploadScreen() {

    const [image, setImage] = useState(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [uploading, setUploading] = useState(false);

    // Select image from gallery
    const pickImage = async () => {

        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                "Permission Required",
                "Please allow gallery access to choose an artwork image."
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
            setImage(result.assets[0]);
        }
    };

    // Upload artwork to Supabase
    const handleUpload = async () => {

        if (!image || !title.trim() || !selectedCategory) {
            Alert.alert(
                "Missing Information",
                "Please select an image, enter a title and choose a category."
            );
            return;
        }

        try {
            setUploading(true);

            // Get logged-in user
            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                throw new Error("Please log in before uploading artwork.");
            }

            // Check image data
            if (!image.base64) {
                throw new Error("Image data is missing. Please select the image again.");
            }

            // Determine image format
            const mimeType = image.mimeType || "image/jpeg";
            const extension = mimeType.split("/")[1] || "jpeg";

            // Create unique file name
            const fileName = `${user.id}/${Date.now()}.${extension}`;

            // Convert Base64 image into binary data
            const imageData = decode(image.base64);

            // Upload image to Supabase Storage
            const { error: storageError } = await supabase.storage
                .from("artwork-images")
                .upload(fileName, imageData, {
                    contentType: mimeType,
                    upsert: false
                });

            if (storageError) {
                throw storageError;
            }

            // Get public image URL
            const { data: publicUrlData } = supabase.storage
                .from("artwork-images")
                .getPublicUrl(fileName);

            const imageUrl = publicUrlData.publicUrl;

            // Save artwork details in database
            const { error: databaseError } = await supabase
                .from("artworks")
                .insert({
                    user_id: user.id,
                    title: title.trim(),
                    description: description.trim(),
                    image_url: imageUrl,
                    category: selectedCategory
                });

            if (databaseError) {

                // Remove image if database save fails
                await supabase.storage
                    .from("artwork-images")
                    .remove([fileName]);

                throw databaseError;
            }

            Alert.alert(
                "Success!",
                "Your artwork has been shared with the InkLore community."
            );

            // Clear form
            setImage(null);
            setTitle("");
            setDescription("");
            setSelectedCategory("");

        } catch (error) {

            console.log("Artwork upload error:", error.message);

            Alert.alert(
                "Upload Failed",
                error.message || "Something went wrong. Please try again."
            );

        } finally {
            setUploading(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.content}>

                <Text style={styles.smallHeading}>CREATE & SHARE</Text>

                <Text style={styles.heading}>
                    Share Your Artwork
                </Text>

                <Text style={styles.subtitle}>
                    Every creation has a story. Share yours with the InkLore community.
                </Text>

                <Text style={styles.sectionTitle}>Artwork Image</Text>

                <TouchableOpacity
                    style={styles.uploadBox}
                    onPress={pickImage}
                    disabled={uploading}
                >
                    {image ? (
                        <Image
                            source={{ uri: image.uri }}
                            style={styles.imagePreview}
                        />
                    ) : (
                        <>
                            <View style={styles.uploadIconContainer}>
                                <Ionicons
                                    name="cloud-upload-outline"
                                    size={35}
                                    color={COLORS.terracotta}
                                />
                            </View>

                            <Text style={styles.uploadTitle}>
                                Upload your artwork
                            </Text>

                            <Text style={styles.uploadDescription}>
                                Choose an image of your creation
                            </Text>
                        </>
                    )}

                    <View style={styles.imageButton}>
                        <Ionicons
                            name="image-outline"
                            size={17}
                            color={COLORS.white}
                        />

                        <Text style={styles.imageButtonText}>
                            {image ? "Change Image" : "Choose Image"}
                        </Text>
                    </View>
                </TouchableOpacity>

                <Text style={styles.sectionTitle}>Artwork Details</Text>

                <Text style={styles.label}>Artwork Title</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Give your artwork a title"
                    placeholderTextColor={COLORS.gray}
                    value={title}
                    onChangeText={setTitle}
                    editable={!uploading}
                />

                <Text style={styles.label}>Description</Text>

                <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Tell us the story behind your creation..."
                    placeholderTextColor={COLORS.gray}
                    multiline
                    value={description}
                    onChangeText={setDescription}
                    editable={!uploading}
                />

                <Text style={styles.label}>Choose a Category</Text>

                <View style={styles.categoryContainer}>
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryChip,
                                selectedCategory === category &&
                                styles.selectedCategory
                            ]}
                            onPress={() => setSelectedCategory(category)}
                            disabled={uploading}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === category &&
                                    styles.selectedCategoryText
                                ]}
                            >
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity
                    style={[
                        styles.shareButton,
                        uploading && styles.disabledButton
                    ]}
                    onPress={handleUpload}
                    disabled={uploading}
                >
                    {uploading ? (
                        <ActivityIndicator color={COLORS.white} />
                    ) : (
                        <>
                            <Ionicons
                                name="paper-plane-outline"
                                size={19}
                                color={COLORS.white}
                            />

                            <Text style={styles.shareButtonText}>
                                Share Artwork
                            </Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={styles.bottomText}>
                    Your creativity deserves to be seen.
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
    },

    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        lineHeight: 22,
        marginTop: 10,
        marginBottom: 28,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 14,
        marginTop: 10,
    },

    uploadBox: {
        backgroundColor: COLORS.white,
        borderWidth: 1.5,
        borderColor: COLORS.terracotta,
        borderStyle: "dashed",
        borderRadius: 18,
        padding: 25,
        alignItems: "center",
        marginBottom: 28,
    },

    uploadIconContainer: {
        width: 65,
        height: 65,
        borderRadius: 35,
        backgroundColor: COLORS.cream,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },

    uploadTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    uploadDescription: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 7,
        textAlign: "center",
    },

    imagePreview: {
        width: "100%",
        height: 200,
        borderRadius: 12,
        resizeMode: "cover",
    },

    imageButton: {
        backgroundColor: COLORS.terracotta,
        paddingVertical: 11,
        paddingHorizontal: 20,
        borderRadius: 9,
        marginTop: 18,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    imageButtonText: {
        color: COLORS.white,
        fontWeight: "600",
        fontSize: 13,
    },

    label: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 9,
        marginTop: 17,
    },

    input: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 11,
        padding: 15,
        fontSize: 14,
        color: COLORS.dark,
    },

    descriptionInput: {
        height: 115,
        textAlignVertical: "top",
    },

    categoryContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 3,
    },

    categoryChip: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    selectedCategory: {
        backgroundColor: COLORS.terracotta,
        borderColor: COLORS.terracotta,
    },

    categoryText: {
        color: COLORS.dark,
        fontSize: 13,
        fontWeight: "500",
    },

    selectedCategoryText: {
        color: COLORS.white,
    },

    shareButton: {
        backgroundColor: COLORS.terracotta,
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 10,
        marginTop: 30,
    },

    disabledButton: {
        opacity: 0.7,
    },

    shareButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },

    bottomText: {
        color: COLORS.gray,
        fontSize: 12,
        textAlign: "center",
        marginTop: 18,
    },
});