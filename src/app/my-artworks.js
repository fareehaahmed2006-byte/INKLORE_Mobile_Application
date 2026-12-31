import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";

import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import COLORS from "../constants/colors";
import { supabase } from "../lib/supabase";

export default function MyArtworksScreen() {
    const router = useRouter();

    const [artworks, setArtworks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useFocusEffect(
        useCallback(() => {
            fetchMyArtworks();
        }, [])
    );

    const fetchMyArtworks = async () => {
        try {
            setLoading(true);
            setError("");

            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                setError("Please log in to view your artworks.");
                return;
            }

            const { data, error } = await supabase
                .from("artworks")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            setArtworks(data || []);

        } catch (error) {
            console.log("My artworks error:", error.message);
            setError("Unable to load your artworks. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // DELETE ARTWORK
    const deleteArtwork = async (item) => {
        Alert.alert(
            "Delete Artwork",
            `Are you sure you want to delete "${item.title}"?`,
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            setDeletingId(item.id);

                            const {
                                data: { user },
                                error: authError
                            } = await supabase.auth.getUser();

                            if (authError || !user) {
                                throw new Error("Please log in again.");
                            }

                            // Delete the artwork record
                            const { error: deleteError } = await supabase
                                .from("artworks")
                                .delete()
                                .eq("id", item.id)
                                .eq("user_id", user.id);

                            if (deleteError) {
                                throw deleteError;
                            }

                            // Remove the image from Supabase Storage
                            let storageError = null;

                            if (item.image_url) {
                                try {
                                    const imagePath = decodeURIComponent(
                                        item.image_url.split("/artwork-images/")[1]
                                    );

                                    if (imagePath) {
                                        const { error } = await supabase.storage
                                            .from("artwork-images")
                                            .remove([imagePath]);

                                        storageError = error;
                                    }
                                } catch (error) {
                                    storageError = error;
                                }
                            }

                            // Immediately update the gallery
                            setArtworks(previous =>
                                previous.filter(artwork => artwork.id !== item.id)
                            );

                            if (storageError) {
                                console.log(
                                    "Image cleanup error:",
                                    storageError.message
                                );

                                Alert.alert(
                                    "Artwork Deleted",
                                    "Your artwork was deleted, but its image could not be removed from Storage."
                                );
                            } else {
                                Alert.alert(
                                    "Success",
                                    "Your artwork has been deleted successfully."
                                );
                            }

                        } catch (error) {
                            console.log("Delete artwork error:", error.message);

                            Alert.alert(
                                "Error",
                                error.message || "Unable to delete this artwork."
                            );
                        } finally {
                            setDeletingId(null);
                        }
                    }
                }
            ]
        );
    };

    const renderArtwork = ({ item }) => (
        <View style={styles.artworkCard}>

            <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => router.push(`/edit-artwork/${item.id}`)}
            >
                <Image
                    source={{ uri: item.image_url }}
                    style={styles.artworkImage}
                />

                <View style={styles.artworkInfo}>
                    <Text style={styles.artworkTitle} numberOfLines={1}>
                        {item.title}
                    </Text>

                    <Text style={styles.artworkCategory}>
                        {item.category || "Uncategorized"}
                    </Text>

                    <View style={styles.editRow}>
                        <Text style={styles.editText}>Edit Artwork</Text>
                        <Ionicons
                            name="chevron-forward"
                            size={16}
                            color={COLORS.terracotta}
                        />
                    </View>
                </View>
            </TouchableOpacity>

            {/* DELETE BUTTON */}
            <TouchableOpacity
                style={styles.deleteButton}
                activeOpacity={0.7}
                disabled={deletingId === item.id}
                onPress={() => deleteArtwork(item)}
            >
                {deletingId === item.id ? (
                    <ActivityIndicator
                        size="small"
                        color="#C0392B"
                    />
                ) : (
                    <>
                        <Ionicons
                            name="trash-outline"
                            size={17}
                            color="#C0392B"
                        />
                        <Text style={styles.deleteText}>Delete Artwork</Text>
                    </>
                )}
            </TouchableOpacity>

        </View>
    );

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

            {/* LOADING */}
            {loading ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator
                        size="large"
                        color={COLORS.terracotta}
                    />
                    <Text style={styles.statusText}>
                        Loading your artworks...
                    </Text>
                </View>

            ) : error ? (

                /* ERROR */
                <View style={styles.centerContainer}>
                    <Text style={styles.errorText}>{error}</Text>

                    <TouchableOpacity
                        style={styles.uploadButton}
                        onPress={fetchMyArtworks}
                    >
                        <Text style={styles.buttonText}>Try Again</Text>
                    </TouchableOpacity>
                </View>

            ) : artworks.length === 0 ? (

                /* EMPTY STATE */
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

                    <Text style={styles.footer}>
                        Every talent has a story.
                    </Text>

                </View>

            ) : (

                /* ARTWORK GALLERY */
                <FlatList
                    data={artworks}
                    renderItem={renderArtwork}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={styles.row}
                    contentContainerStyle={styles.gallery}
                    ListHeaderComponent={
                        <Text style={styles.galleryCount}>
                            {artworks.length}{" "}
                            {artworks.length === 1 ? "Artwork" : "Artworks"}
                        </Text>
                    }
                />
            )}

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

    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },

    statusText: {
        marginTop: 12,
        color: COLORS.gray,
        fontSize: 14
    },

    errorText: {
        color: COLORS.dark,
        textAlign: "center",
        marginBottom: 15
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

    gallery: {
        paddingBottom: 25
    },

    galleryCount: {
        fontSize: 15,
        color: COLORS.gray,
        marginBottom: 15,
        fontWeight: "600"
    },

    row: {
        justifyContent: "space-between"
    },

    artworkCard: {
        width: "48%",
        backgroundColor: COLORS.white,
        borderRadius: 12,
        marginBottom: 16,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: COLORS.border
    },

    artworkImage: {
        width: "100%",
        height: 145,
        backgroundColor: COLORS.beige
    },

    artworkInfo: {
        padding: 10
    },

    artworkTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: COLORS.dark
    },

    artworkCategory: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5
    },

    editRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10
    },

    editText: {
        fontSize: 12,
        color: COLORS.terracotta,
        fontWeight: "600"
    },

    deleteButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingVertical: 11
    },

    deleteText: {
        fontSize: 12,
        color: "#C0392B",
        fontWeight: "600"
    }
});