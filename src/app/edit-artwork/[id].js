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

import { Ionicons } from "@expo/vector-icons";
import { decode } from "base64-arraybuffer";
import * as ImagePicker from "expo-image-picker";

import { useLocalSearchParams, useRouter } from "expo-router";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function EditArtworkScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Nature");

    const [imageUrl, setImageUrl] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const categories = [
        "Nature",
        "Animals",
        "Flowers",
        "Buildings",
        "Sketch",
        "Objects"
    ];

    useEffect(() => {
        fetchArtwork();
    }, [id]);

    // FETCH EXISTING ARTWORK
    const fetchArtwork = async () => {

        try {

            setLoading(true);

            const { data: { user }, error: userError } =
                await supabase.auth.getUser();

            if (userError || !user) {
                throw new Error("Please log in first.");
            }

            const { data, error } = await supabase
                .from("artworks")
                .select("id, title, description, category, image_url")
                .eq("id", id)
                .eq("user_id", user.id)
                .single();

            if (error) {
                throw error;
            }

            setTitle(data.title || "");
            setDescription(data.description || "");
            setCategory(data.category || "Nature");
            setImageUrl(data.image_url || "");

        } catch (error) {

            console.log("Fetch artwork error:", error.message);
            Alert.alert("Error", "Unable to load artwork.");

        } finally {

            setLoading(false);

        }
    };

    // SELECT NEW IMAGE
    const pickImage = async () => {

        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                "Permission Required",
                "Please allow gallery access to change your artwork image."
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
    };

    // UPLOAD REPLACEMENT IMAGE
    const uploadNewImage = async (userId) => {

        if (!selectedImage) {
            return imageUrl;
        }

        const fileExtension =
            selectedImage.mimeType?.split("/")[1] || "jpeg";

        const fileName =
            `${userId}/${Date.now()}.${fileExtension}`;

        const contentType =
            selectedImage.mimeType || "image/jpeg";

        const { error: uploadError } = await supabase.storage
            .from("artwork-images")
            .upload(
                fileName,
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
            .getPublicUrl(fileName);

        return data.publicUrl;
    };

    // SAVE CHANGES
    const saveChanges = async () => {

        if (!title.trim()) {
            Alert.alert(
                "Missing Title",
                "Please enter an artwork title."
            );
            return;
        }

        try {

            setSaving(true);

            const { data: { user }, error: userError } =
                await supabase.auth.getUser();

            if (userError || !user) {
                throw new Error("Please log in first.");
            }

            // Upload new image if one was selected
            const newImageUrl = await uploadNewImage(user.id);

            const { error } = await supabase
                .from("artworks")
                .update({
                    title: title.trim(),
                    description: description.trim(),
                    category: category,
                    image_url: newImageUrl
                })
                .eq("id", id)
                .eq("user_id", user.id);

            if (error) {
                throw error;
            }

            Alert.alert(
                "Success",
                "Your artwork has been updated!",
                [
                    {
                        text: "OK",
                        onPress: () => router.back()
                    }
                ]
            );

        } catch (error) {

            console.log("Update artwork error:", error.message);

            Alert.alert(
                "Error",
                error.message || "Unable to update artwork."
            );

        } finally {

            setSaving(false);

        }
    };

    if (loading) {

        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator
                    size="large"
                    color={COLORS.terracotta}
                />

                <Text style={styles.loadingText}>
                    Loading artwork...
                </Text>
            </View>
        );
    }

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
                    Edit Artwork
                </Text>

                <View style={{ width: 25 }} />

            </View>

            <View style={styles.content}>

                <Text style={styles.heading}>
                    Update your creation
                </Text>

                <Text style={styles.subheading}>
                    Make changes to your artwork details.
                </Text>

                {/* ARTWORK IMAGE */}
                <TouchableOpacity
                    style={styles.imageContainer}
                    onPress={pickImage}
                    activeOpacity={0.8}
                >

                    {(selectedImage || imageUrl) ? (

                        <Image
                            source={{
                                uri: selectedImage
                                    ? selectedImage.uri
                                    : imageUrl
                            }}
                            style={styles.artworkImage}
                        />

                    ) : (

                        <Ionicons
                            name="image-outline"
                            size={45}
                            color={COLORS.terracotta}
                        />

                    )}

                    <View style={styles.changeImageButton}>

                        <Ionicons
                            name="camera-outline"
                            size={18}
                            color={COLORS.white}
                        />

                        <Text style={styles.changeImageText}>
                            Change Artwork Image
                        </Text>

                    </View>

                </TouchableOpacity>

                {/* TITLE */}
                <Text style={styles.label}>
                    Artwork Title
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter artwork title"
                    placeholderTextColor={COLORS.gray}
                    value={title}
                    onChangeText={setTitle}
                />

                {/* DESCRIPTION */}
                <Text style={styles.label}>
                    Description
                </Text>

                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Tell us about your artwork..."
                    placeholderTextColor={COLORS.gray}
                    multiline
                    numberOfLines={4}
                    value={description}
                    onChangeText={setDescription}
                />

                {/* CATEGORY */}
                <Text style={styles.label}>
                    Select Category
                </Text>

                <View style={styles.categoryContainer}>

                    {categories.map((item) => (

                        <TouchableOpacity
                            key={item}
                            style={[
                                styles.categoryButton,
                                category === item && styles.selectedCategory
                            ]}
                            onPress={() => setCategory(item)}
                        >

                            <Text
                                style={[
                                    styles.categoryText,
                                    category === item && styles.selectedCategoryText
                                ]}
                            >
                                {item}
                            </Text>

                        </TouchableOpacity>

                    ))}

                </View>

                {/* SAVE BUTTON */}
                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        saving && { opacity: 0.7 }
                    ]}
                    onPress={saveChanges}
                    disabled={saving}
                >

                    {saving ? (

                        <ActivityIndicator color={COLORS.white} />

                    ) : (

                        <>
                            <Ionicons
                                name="checkmark"
                                size={21}
                                color={COLORS.white}
                            />

                            <Text style={styles.saveButtonText}>
                                Save Changes
                            </Text>
                        </>

                    )}

                </TouchableOpacity>

                {/* CANCEL */}
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => router.back()}
                >

                    <Text style={styles.cancelText}>
                        Cancel
                    </Text>

                </TouchableOpacity>

            </View>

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
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        marginBottom: 25
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.dark
    },

    content: {
        paddingHorizontal: 22,
        paddingBottom: 40
    },

    heading: {
        fontSize: 25,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 7
    },

    subheading: {
        fontSize: 14,
        color: COLORS.gray,
        marginBottom: 25
    },

    imageContainer: {
        height: 220,
        backgroundColor: COLORS.beige,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: COLORS.terracotta,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25,
        overflow: "hidden"
    },

    artworkImage: {
        width: "100%",
        height: "100%",
        position: "absolute"
    },

    changeImageButton: {
        position: "absolute",
        bottom: 12,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.terracotta,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        gap: 7
    },

    changeImageText: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: "600"
    },

    label: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 9,
        marginTop: 12
    },

    input: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        padding: 14,
        fontSize: 14,
        color: COLORS.dark
    },

    textArea: {
        height: 110,
        textAlignVertical: "top"
    },

    categoryContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 5,
        marginBottom: 25
    },

    categoryButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 20,
        backgroundColor: COLORS.beige
    },

    selectedCategory: {
        backgroundColor: COLORS.terracotta
    },

    categoryText: {
        color: COLORS.dark,
        fontSize: 13
    },

    selectedCategoryText: {
        color: COLORS.white,
        fontWeight: "600"
    },

    saveButton: {
        backgroundColor: COLORS.terracotta,
        padding: 15,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8
    },

    saveButtonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: "bold"
    },

    cancelButton: {
        alignItems: "center",
        padding: 15,
        marginTop: 5
    },

    cancelText: {
        color: COLORS.gray,
        fontSize: 14,
        fontWeight: "600"
    },

    loadingContainer: {
        flex: 1,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center"
    },

    loadingText: {
        color: COLORS.gray,
        marginTop: 12,
        fontSize: 14
    }

});