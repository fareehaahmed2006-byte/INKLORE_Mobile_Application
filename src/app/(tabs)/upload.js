import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import COLORS from "../../constants/colors";

const categories = [
    "Nature",
    "Animals",
    "Flowers",
    "Buildings",
    "Sketch",
    "Objects"
];

export default function UploadScreen() {
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.content}>

                {/* Header */}
                <Text style={styles.smallHeading}>CREATE & SHARE</Text>

                <Text style={styles.heading}>
                    Share Your Artwork
                </Text>

                <Text style={styles.subtitle}>
                    Every creation has a story. Share yours with the InkLore community.
                </Text>

                {/* Image Upload Card */}
                <Text style={styles.sectionTitle}>Artwork Image</Text>

                <TouchableOpacity style={styles.uploadBox}>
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

                    <View style={styles.imageButton}>
                        <Ionicons
                            name="image-outline"
                            size={17}
                            color={COLORS.white}
                        />
                        <Text style={styles.imageButtonText}>
                            Choose Image
                        </Text>
                    </View>
                </TouchableOpacity>

                {/* Artwork Details */}
                <Text style={styles.sectionTitle}>Artwork Details</Text>

                <Text style={styles.label}>Artwork Title</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Give your artwork a title"
                    placeholderTextColor={COLORS.gray}
                />

                <Text style={styles.label}>Description</Text>

                <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Tell us the story behind your creation..."
                    placeholderTextColor={COLORS.gray}
                    multiline
                />

                {/* Category Selection */}
                <Text style={styles.label}>Choose a Category</Text>

                <View style={styles.categoryContainer}>
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={styles.categoryChip}
                        >
                            <Text style={styles.categoryText}>
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Share Button */}
                <TouchableOpacity style={styles.shareButton}>
                    <Ionicons
                        name="paper-plane-outline"
                        size={19}
                        color={COLORS.white}
                    />
                    <Text style={styles.shareButtonText}>
                        Share Artwork
                    </Text>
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

    categoryText: {
        color: COLORS.dark,
        fontSize: 13,
        fontWeight: "500",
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