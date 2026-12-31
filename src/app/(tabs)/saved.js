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

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";

import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function SavedScreen() {

    const router = useRouter();

    const [savedArtworks, setSavedArtworks] = useState([]);
    const [loading, setLoading] = useState(true);

    // FETCH SAVED ARTWORKS
    const fetchSavedArtworks = async () => {

        try {

            setLoading(true);

            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                throw new Error("Please log in to view saved artworks.");
            }

            const { data, error } = await supabase
                .from("saved_artworks")
                .select(`
                    id,
                    artwork_id,
                    artworks (
                        id,
                        title,
                        image_url,
                        category,
                        profiles (
                            full_name
                        )
                    )
                `)
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            const formattedArtworks = (data || [])
                .filter(item => item.artworks)
                .map(item => ({
                    ...item.artworks,
                    savedId: item.id,
                    artistName:
                        item.artworks.profiles?.full_name || "InkLore Artist"
                }));

            setSavedArtworks(formattedArtworks);

        } catch (error) {

            console.log("Saved artworks error:", error.message);

            Alert.alert(
                "Error",
                error.message || "Could not load saved artworks."
            );

        } finally {
            setLoading(false);
        }
    };

    // REFRESH WHEN SCREEN OPENS
    useFocusEffect(
        useCallback(() => {
            fetchSavedArtworks();
        }, [])
    );

    // REMOVE SAVED ARTWORK
    const removeSavedArtwork = async (savedId) => {

        try {

            const { error } = await supabase
                .from("saved_artworks")
                .delete()
                .eq("id", savedId);

            if (error) {
                throw error;
            }

            setSavedArtworks(previous =>
                previous.filter(item => item.savedId !== savedId)
            );

        } catch (error) {

            Alert.alert(
                "Error",
                error.message || "Could not remove saved artwork."
            );

        }
    };

    // ARTWORK CARD
    const renderArtwork = ({ item }) => (

        <TouchableOpacity
            style={styles.artworkCard}
            activeOpacity={0.85}
            onPress={() =>
                router.push(`/artwork/${item.id}`)
            }
        >

            <Image
                source={{ uri: item.image_url }}
                style={styles.artworkImage}
            />

            <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeSavedArtwork(item.savedId)}
            >
                <Ionicons
                    name="heart"
                    size={20}
                    color={COLORS.terracotta}
                />
            </TouchableOpacity>

            <Text
                style={styles.artworkTitle}
                numberOfLines={1}
            >
                {item.title}
            </Text>

            <Text
                style={styles.artworkArtist}
                numberOfLines={1}
            >
                By {item.artistName}
            </Text>

        </TouchableOpacity>

    );

    return (

        <View style={styles.container}>

            {/* HEADER */}
            <Text style={styles.smallHeading}>
                YOUR COLLECTION
            </Text>

            <Text style={styles.heading}>
                Saved Artwork
            </Text>

            <Text style={styles.subtitle}>
                A little collection of things that inspire you.
            </Text>


            {/* LOADING */}
            {loading ? (

                <View style={styles.loadingContainer}>

                    <ActivityIndicator
                        size="large"
                        color={COLORS.terracotta}
                    />

                    <Text style={styles.loadingText}>
                        Loading your collection...
                    </Text>

                </View>

            ) : savedArtworks.length === 0 ? (

                /* EMPTY STATE */
                <View style={styles.emptyContainer}>

                    <View style={styles.iconBackground}>

                        <Ionicons
                            name="heart"
                            size={55}
                            color={COLORS.terracotta}
                        />

                        <View style={styles.smallHeart}>
                            <Ionicons
                                name="heart"
                                size={20}
                                color={COLORS.terracotta}
                            />
                        </View>

                    </View>

                    <Text style={styles.emptyTitle}>
                        Your collection is waiting
                    </Text>

                    <Text style={styles.emptyDescription}>
                        You haven't saved any artwork yet. Explore beautiful creations and keep your favorite pieces close.
                    </Text>

                    <TouchableOpacity
                        style={styles.exploreButton}
                        onPress={() => router.push("/(tabs)/explore")}
                    >

                        <Ionicons
                            name="compass-outline"
                            size={19}
                            color={COLORS.white}
                        />

                        <Text style={styles.buttonText}>
                            Explore Artwork
                        </Text>

                    </TouchableOpacity>

                </View>

            ) : (

                /* SAVED ARTWORK GALLERY */
                <FlatList
                    data={savedArtworks}
                    renderItem={renderArtwork}
                    keyExtractor={item => item.savedId}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.gallery}
                    columnWrapperStyle={styles.row}
                />

            )}

            {/* BOTTOM MESSAGE */}
            <Text style={styles.bottomText}>
                Collect inspiration, one artwork at a time.
            </Text>

        </View>
    );
}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        padding: 24,
        paddingTop: 55,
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
        marginTop: 9,
        lineHeight: 21,
        marginBottom: 20,
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    loadingText: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 12,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
    },

    iconBackground: {
        width: 125,
        height: 125,
        borderRadius: 65,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 28,
        position: "relative",
    },

    smallHeart: {
        position: "absolute",
        right: 12,
        top: 15,
        backgroundColor: COLORS.cream,
        borderRadius: 20,
        padding: 6,
    },

    emptyTitle: {
        fontSize: 21,
        fontWeight: "bold",
        color: COLORS.dark,
        textAlign: "center",
        marginBottom: 12,
    },

    emptyDescription: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 23,
        marginBottom: 25,
    },

    exploreButton: {
        backgroundColor: COLORS.terracotta,
        paddingVertical: 14,
        paddingHorizontal: 25,
        borderRadius: 11,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
    },

    buttonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: "bold",
    },

    gallery: {
        paddingBottom: 20,
    },

    row: {
        justifyContent: "space-between",
    },

    artworkCard: {
        width: "48%",
        backgroundColor: COLORS.white,
        borderRadius: 13,
        overflow: "hidden",
        marginBottom: 16,
        paddingBottom: 12,
    },

    artworkImage: {
        width: "100%",
        height: 145,
    },

    removeButton: {
        position: "absolute",
        top: 10,
        right: 10,
        width: 35,
        height: 35,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    artworkTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: COLORS.dark,
        marginHorizontal: 10,
        marginTop: 10,
    },

    artworkArtist: {
        fontSize: 12,
        color: COLORS.gray,
        marginHorizontal: 10,
        marginTop: 5,
    },

    bottomText: {
        color: COLORS.gray,
        fontSize: 12,
        textAlign: "center",
        marginTop: 10,
        marginBottom: 15,
    },

});