import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function ArtistProfileScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const [artist, setArtist] = useState(null);
    const [artworks, setArtworks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        fetchArtistProfile();
    }, [id]);

    const fetchArtistProfile = async () => {

        try {

            setLoading(true);
            setErrorMessage("");

            // Get artist profile
            const { data: profileData, error: profileError } =
                await supabase
                    .from("profiles")
                    .select("id, full_name, username, bio, avatar_url")
                    .eq("id", id)
                    .single();

            if (profileError) {
                throw profileError;
            }

            setArtist(profileData);

            // Get artworks uploaded by this artist
            const { data: artworkData, error: artworkError } =
                await supabase
                    .from("artworks")
                    .select("id, title, image_url, category, created_at")
                    .eq("user_id", id)
                    .order("created_at", { ascending: false });

            if (artworkError) {
                throw artworkError;
            }

            setArtworks(artworkData || []);

        } catch (error) {

            console.log("Artist profile error:", error.message);
            setErrorMessage("Unable to load artist profile.");

        } finally {

            setLoading(false);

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
                    Loading artist profile...
                </Text>
            </View>
        );
    }

    if (errorMessage || !artist) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>
                    {errorMessage || "Artist not found."}
                </Text>

                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>Go Back</Text>
                </TouchableOpacity>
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

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={23}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Artist Profile</Text>

                <View style={{ width: 42 }} />

            </View>


            {/* PROFILE INFORMATION */}
            <View style={styles.profileSection}>

                <View style={styles.avatar}>
                    {artist.avatar_url ? (
                        <Image
                            source={{ uri: artist.avatar_url }}
                            style={styles.avatarImage}
                        />
                    ) : (
                        <Text style={styles.avatarText}>
                            {(artist.full_name || "A").charAt(0).toUpperCase()}
                        </Text>
                    )}
                </View>

                <Text style={styles.artistName}>
                    {artist.full_name || artist.username || "Artist"}
                </Text>

                <Text style={styles.artistRole}>
                    InkLore Artist
                </Text>

                <Text style={styles.bio}>
                    {artist.bio || "This artist hasn't added a bio yet."}
                </Text>

            </View>


            {/* ARTIST STATS */}
            <View style={styles.statsContainer}>

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>
                        {artworks.length}
                    </Text>

                    <Text style={styles.statLabel}>
                        Artworks
                    </Text>
                </View>

            </View>


            {/* ARTWORK GALLERY */}
            <View style={styles.gallerySection}>

                <Text style={styles.sectionTitle}>
                    Artworks by {artist.full_name || artist.username || "Artist"}
                </Text>

                {artworks.length === 0 ? (

                    <View style={styles.emptyContainer}>
                        <Ionicons
                            name="images-outline"
                            size={40}
                            color={COLORS.gray}
                        />

                        <Text style={styles.emptyText}>
                            This artist hasn't uploaded any artworks yet.
                        </Text>
                    </View>

                ) : (

                    <View style={styles.artworkGrid}>

                        {artworks.map((artwork) => (

                            <TouchableOpacity
                                key={artwork.id}
                                style={styles.artworkCard}
                                activeOpacity={0.8}
                                onPress={() => router.push(`/artwork/${artwork.id}`)}
                            >

                                <Image
                                    source={{ uri: artwork.image_url }}
                                    style={styles.artworkImage}
                                />

                                <Text style={styles.artworkTitle}>
                                    {artwork.title}
                                </Text>

                            </TouchableOpacity>

                        ))}

                    </View>

                )}

            </View>

            <View style={{ height: 35 }} />

        </ScrollView>
    );
}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 22,
        paddingTop: 55,
        paddingBottom: 20,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    profileSection: {
        alignItems: "center",
        paddingHorizontal: 25,
        paddingTop: 15,
        paddingBottom: 25,
    },

    avatar: {
        width: 95,
        height: 95,
        borderRadius: 48,
        backgroundColor: COLORS.beige,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: COLORS.terracotta,
        overflow: "hidden",
    },

    avatarImage: {
        width: "100%",
        height: "100%",
    },

    avatarText: {
        fontSize: 38,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    artistName: {
        fontSize: 24,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 14,
    },

    artistRole: {
        fontSize: 13,
        color: COLORS.terracotta,
        marginTop: 5,
        fontWeight: "600",
    },

    bio: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 22,
        marginTop: 14,
    },

    statsContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: COLORS.white,
        marginHorizontal: 22,
        paddingVertical: 20,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    stat: {
        alignItems: "center",
        flex: 1,
    },

    statNumber: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    statLabel: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5,
    },

    gallerySection: {
        marginTop: 30,
        paddingHorizontal: 22,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 17,
    },

    artworkGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },

    artworkCard: {
        width: "48%",
        backgroundColor: COLORS.white,
        borderRadius: 13,
        overflow: "hidden",
        marginBottom: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    artworkImage: {
        width: "100%",
        height: 145,
    },

    artworkTitle: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.dark,
        padding: 11,
    },

    loadingContainer: {
        flex: 1,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
    },

    loadingText: {
        marginTop: 12,
        color: COLORS.gray,
        fontSize: 14,
    },

    emptyContainer: {
        alignItems: "center",
        paddingVertical: 35,
    },

    emptyText: {
        color: COLORS.gray,
        fontSize: 14,
        marginTop: 12,
        textAlign: "center",
    },

    errorContainer: {
        flex: 1,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
    },

    errorText: {
        fontSize: 18,
        color: COLORS.dark,
        marginBottom: 15,
    },

    backText: {
        color: COLORS.terracotta,
        fontWeight: "bold",
    },

});