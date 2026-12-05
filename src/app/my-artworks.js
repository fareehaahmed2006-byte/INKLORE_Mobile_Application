import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import COLORS from "../constants/colors";

export default function MyArtworksScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>My Artworks</Text>

                <View style={{ width: 24 }} />
            </View>

            {/* EMPTY STATE */}
            <View style={styles.emptyContainer}>
                

                <View style={styles.iconCircle}>
                    <Ionicons
                        name="images-outline"
                        size={55}
                        color={COLORS.terracotta}
                    />
                </View>

                <Text style={styles.title}>
                    Your gallery is waiting!
                </Text>

                <Text style={styles.description}>
                    You haven't shared any artwork yet.
                    Start creating your collection by
                    uploading your first artwork.
                </Text>

                <TouchableOpacity
                    style={styles.uploadButton}
                    activeOpacity={0.85}
                    onPress={() => router.push("/(tabs)/upload")}
                >
                    <Ionicons
                        name="add"
                        size={21}
                        color={COLORS.white}
                    />

                    <Text style={styles.buttonText}>
                        Upload Artwork
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.testButton}
                    onPress={() => router.push("/edit-artwork/1")}
                >
                    <Text style={styles.testButtonText}>
                        Test Edit Artwork Screen
                    </Text>
                </TouchableOpacity>

                <Text style={styles.footer}>
                    Every talent has a story.
                </Text>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingTop: 55,
        paddingHorizontal: 20
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
    },

    headerTitle: {
        fontSize: 23,
        fontWeight: "bold",
        color: COLORS.dark
    },

    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 15,
        paddingBottom: 60
    },

    iconCircle: {
        width: 125,
        height: 125,
        borderRadius: 65,
        backgroundColor: COLORS.beige,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 28
    },

    title: {
        fontSize: 23,
        fontWeight: "bold",
        color: COLORS.dark,
        textAlign: "center",
        marginBottom: 12
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 23,
        marginBottom: 25
    },

    uploadButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: COLORS.terracotta,
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 12,
        gap: 8
    },

    buttonText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: "bold"
    },

    footer: {
        color: COLORS.terracotta,
        fontSize: 12,
        marginTop: 35,
        fontWeight: "600"
    },
    testButton: {
    marginTop: 15,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.terracotta
    },

    testButtonText: {
    color: COLORS.terracotta,
    fontSize: 13,
    fontWeight: "600"
    },

    
});