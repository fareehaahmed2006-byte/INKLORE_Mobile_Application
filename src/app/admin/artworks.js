import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { supabase } from "../../lib/supabase";

export default function AdminArtworks() {

    const router = useRouter();

    const [artworks, setArtworks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchArtworks = async () => {
        const { data, error } = await supabase
            .from("artworks")
            .select(`
                id,
                title,
                description,
                image_url,
                category,
                created_at,
                profiles(full_name)
            `)
            .order("created_at", { ascending: false });

        if (error) {
            Alert.alert("Error", error.message);
            return;
        }

        setArtworks(data || []);
    };

    useFocusEffect(
        useCallback(() => {
            let active = true;

            const loadArtworks = async () => {
                setLoading(true);

                await fetchArtworks();

                if (active) {
                    setLoading(false);
                }
            };

            loadArtworks();

            return () => {
                active = false;
            };
        }, [])
    );

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchArtworks();
        setRefreshing(false);
    };

    const deleteArtwork = (item) => {
        Alert.alert(
            "Delete Artwork",
            `Are you sure you want to delete "${item.title}"? This action cannot be undone.`,
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => confirmDelete(item)
                }
            ]
        );
    };

    const confirmDelete = async (item) => {

        const { error } = await supabase
            .from("artworks")
            .delete()
            .eq("id", item.id);

        if (error) {
            Alert.alert("Delete Failed", error.message);
            return;
        }

        // Remove the artwork from the screen immediately.
        setArtworks(current =>
            current.filter(artwork => artwork.id !== item.id)
        );

        // Find and remove the image from Supabase Storage.
        const marker = "/artwork-images/";

        if (item.image_url?.includes(marker)) {
            const imagePath = decodeURIComponent(
                item.image_url
                    .split(marker)[1]
                    .split("?")[0]
            );

            const { error: storageError } = await supabase
                .storage
                .from("artwork-images")
                .remove([imagePath]);

            if (storageError) {
                Alert.alert(
                    "Artwork Deleted",
                    "The artwork was deleted, but its image could not be removed from Storage."
                );
                return;
            }
        }

        Alert.alert(
            "Success",
            "Artwork deleted successfully."
        );
    };

    const renderArtwork = ({ item }) => {

        const artistName =
            item.profiles?.full_name || "Unknown Artist";

        return (
            <View style={styles.card}>

                <Image
                    source={{ uri: item.image_url }}
                    style={styles.artworkImage}
                />

                <View style={styles.cardContent}>

                    <Text style={styles.title}>
                        {item.title}
                    </Text>

                    <Text style={styles.artist}>
                        By {artistName}
                    </Text>

                    <Text style={styles.category}>
                        {item.category || "Uncategorized"}
                    </Text>

                    {item.description ? (
                        <Text
                            style={styles.description}
                            numberOfLines={3}
                        >
                            {item.description}
                        </Text>
                    ) : null}

                    <Text style={styles.date}>
                        Uploaded:{" "}
                        {new Date(item.created_at).toLocaleDateString()}
                    </Text>

                    <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => deleteArtwork(item)}
                    >
                        <Ionicons
                            name="trash-outline"
                            size={18}
                            color="#FFFFFF"
                        />

                        <Text style={styles.deleteButtonText}>
                            Delete Artwork
                        </Text>
                    </TouchableOpacity>

                </View>

            </View>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator
                    size="large"
                    color="#A65D48"
                />

                <Text style={styles.loadingText}>
                    Loading artworks...
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backButton}
                >
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color="#292722"
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    Manage Artworks
                </Text>

            </View>

            <View style={styles.statsCard}>
                <Ionicons
                    name="images-outline"
                    size={28}
                    color="#A65D48"
                />

                <View style={styles.statsTextContainer}>
                    <Text style={styles.statsNumber}>
                        {artworks.length}
                    </Text>

                    <Text style={styles.statsLabel}>
                        Total Artworks
                    </Text>
                </View>
            </View>

            <FlatList
                data={artworks}
                keyExtractor={item => item.id}
                renderItem={renderArtwork}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#A65D48"
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons
                            name="images-outline"
                            size={55}
                            color="#8A867F"
                        />

                        <Text style={styles.emptyTitle}>
                            No Artworks Found
                        </Text>

                        <Text style={styles.emptyText}>
                            Uploaded artworks will appear here.
                        </Text>
                    </View>
                }
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F8F5F0"
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 20,
        paddingTop: 50
    },

    backButton: {
        marginRight: 15
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#292722"
    },

    statsCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        marginBottom: 15,
        padding: 18,
        borderRadius: 14,
        elevation: 2
    },

    statsTextContainer: {
        marginLeft: 15
    },

    statsNumber: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#292722"
    },

    statsLabel: {
        fontSize: 13,
        color: "#8A867F"
    },

    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 30
    },

    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        marginBottom: 18,
        overflow: "hidden",
        elevation: 2
    },

    artworkImage: {
        width: "100%",
        height: 190,
        backgroundColor: "#EAE3D9"
    },

    cardContent: {
        padding: 15
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#292722"
    },

    artist: {
        fontSize: 14,
        color: "#8A867F",
        marginTop: 5
    },

    category: {
        fontSize: 13,
        color: "#A65D48",
        fontWeight: "600",
        marginTop: 7
    },

    description: {
        fontSize: 13,
        color: "#55514B",
        marginTop: 8,
        lineHeight: 19
    },

    date: {
        fontSize: 12,
        color: "#8A867F",
        marginTop: 10
    },

    deleteButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#A65D48",
        padding: 12,
        borderRadius: 9,
        marginTop: 15
    },

    deleteButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
        marginLeft: 8
    },

    loadingContainer: {
        flex: 1,
        backgroundColor: "#F8F5F0",
        justifyContent: "center",
        alignItems: "center"
    },

    loadingText: {
        marginTop: 12,
        color: "#292722"
    },

    emptyContainer: {
        alignItems: "center",
        marginTop: 80
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#292722",
        marginTop: 15
    },

    emptyText: {
        fontSize: 13,
        color: "#8A867F",
        marginTop: 7
    }

});