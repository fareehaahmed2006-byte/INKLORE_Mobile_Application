import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import COLORS from "../../constants/colors";

export default function EditArtworkScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Nature");

    const categories = [
        "Nature",
        "Animals",
        "Flowers",
        "Buildings",
        "Sketch",
        "Objects"
    ];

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

                {/* IMAGE PLACEHOLDER */}
                <TouchableOpacity style={styles.imageContainer}>

                    <Ionicons
                        name="image-outline"
                        size={45}
                        color={COLORS.terracotta}
                    />

                    <Text style={styles.imageText}>
                        Change Artwork Image
                    </Text>

                    <Text style={styles.imageSubtext}>
                        Tap to select a new image
                    </Text>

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
                    style={styles.saveButton}
                    onPress={() => router.back()}
                >

                    <Ionicons
                        name="checkmark"
                        size={21}
                        color={COLORS.white}
                    />

                    <Text style={styles.saveButtonText}>
                        Save Changes
                    </Text>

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
        height: 180,
        backgroundColor: COLORS.beige,
        borderRadius: 15,
        borderWidth: 1,
        borderStyle: "dashed",
        borderColor: COLORS.terracotta,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 25
    },

    imageText: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
        marginTop: 10
    },

    imageSubtext: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5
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
    }

});