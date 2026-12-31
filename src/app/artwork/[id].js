import {
    ActivityIndicator,
    Alert,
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

export default function ArtworkDetailsScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const [artwork, setArtwork] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        fetchArtwork();
    }, [id]);

    const fetchArtwork = async () => {

        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("artworks")
                .select(`
                    id,
                    user_id,
                    title,
                    description,
                    image_url,
                    category,
                    profiles (
                        full_name,
                        bio
                    )
                `)
                .eq("id", id)
                .single();

            if (error) {
                throw error;
            }

            setArtwork(data);

            const {
                data: { user }
            } = await supabase.auth.getUser();

            if (user) {

                const { data: savedData, error: savedError } =
                    await supabase
                        .from("saved_artworks")
                        .select("id")
                        .eq("user_id", user.id)
                        .eq("artwork_id", id)
                        .maybeSingle();

                if (savedError) {
                    throw savedError;
                }

                setIsSaved(!!savedData);
            }

        } catch (error) {

            console.log("Artwork details error:", error.message);

            Alert.alert(
                "Error",
                "Could not load this artwork."
            );

        } finally {
            setLoading(false);
        }
    };

    const toggleSave = async () => {

        try {

            const {
                data: { user },
                error: authError
            } = await supabase.auth.getUser();

            if (authError || !user) {
                Alert.alert(
                    "Login Required",
                    "Please log in to save artworks."
                );
                return;
            }

            if (isSaved) {

                const { error } = await supabase
                    .from("saved_artworks")
                    .delete()
                    .eq("user_id", user.id)
                    .eq("artwork_id", id);

                if (error) {
                    throw error;
                }

                setIsSaved(false);

            } else {

                const { error } = await supabase
                    .from("saved_artworks")
                    .insert({
                        user_id: user.id,
                        artwork_id: id
                    });

                if (error) {
                    throw error;
                }

                setIsSaved(true);
            }

        } catch (error) {

            console.log("Save artwork error:", error.message);

            Alert.alert(
                "Error",
                error.message || "Could not update saved artwork."
            );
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

    if (!artwork) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>
                    Artwork not found.
                </Text>

                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>
                        Go Back
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    const artistName =
        artwork.profiles?.full_name || "Artist";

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

                <Text style={styles.headerTitle}>
                    Artwork Details
                </Text>

                <TouchableOpacity style={styles.moreButton}>
                    <Ionicons
                        name="ellipsis-horizontal"
                        size={23}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

            </View>

            {/* ARTWORK IMAGE */}
            <Image
                source={{ uri: artwork.image_url }}
                style={styles.artworkImage}
                resizeMode="cover"
            />

            {/* ARTWORK INFORMATION */}
            <View style={styles.content}>

                <View style={styles.titleRow}>

                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>
                            {artwork.title}
                        </Text>

                        <Text style={styles.category}>
                            {artwork.category || "Artwork"}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.heartButton}
                        onPress={toggleSave}
                    >
                        <Ionicons
                            name={isSaved ? "heart" : "heart-outline"}
                            size={25}
                            color={COLORS.terracotta}
                        />
                    </TouchableOpacity>

                </View>

                {/* ARTIST */}
                <View style={styles.artistCard}>

                    <View style={styles.artistAvatar}>
                        <Text style={styles.avatarText}>
                            {artistName.charAt(0).toUpperCase()}
                        </Text>
                    </View>

                    <View style={styles.artistInfo}>
                        <Text style={styles.artistLabel}>
                            Created by
                        </Text>

                        <Text style={styles.artistName}>
                            {artistName}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.followButton}
                        onPress={() =>
                            router.push(`/artist/${artwork.user_id}`)
                        }
                    >
                        <Text style={styles.followText}>
                            View Profile
                        </Text>
                    </TouchableOpacity>

                </View>

                {/* DESCRIPTION */}
                <View style={styles.descriptionSection}>

                    <Text style={styles.sectionTitle}>
                        About this artwork
                    </Text>

                    <Text style={styles.description}>
                        {artwork.description || "No description provided."}
                    </Text>

                </View>

                {/* FOOTER */}
                <View style={styles.footer}>
                    <Ionicons
                        name="color-palette-outline"
                        size={20}
                        color={COLORS.terracotta}
                    />

                    <Text style={styles.footerText}>
                        Every artwork has a story.
                    </Text>
                </View>

            </View>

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
        paddingHorizontal: 20,
        paddingTop: 55,
        paddingBottom: 18,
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

    moreButton: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    artworkImage: {
        width: "100%",
        height: 330,
        backgroundColor: COLORS.lightGray,
    },

    content: {
        padding: 22,
    },

    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },

    titleContainer: {
        flex: 1,
        marginRight: 12,
    },

    title: {
        fontSize: 25,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    category: {
        fontSize: 13,
        color: COLORS.terracotta,
        marginTop: 7,
        fontWeight: "600",
    },

    heartButton: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    artistCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    artistAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.beige,
        justifyContent: "center",
        alignItems: "center",
    },

    avatarText: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    artistInfo: {
        flex: 1,
        marginLeft: 12,
    },

    artistLabel: {
        fontSize: 11,
        color: COLORS.gray,
    },

    artistName: {
        fontSize: 15,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 3,
    },

    followButton: {
        backgroundColor: COLORS.beige,
        paddingHorizontal: 13,
        paddingVertical: 9,
        borderRadius: 9,
    },

    followText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.terracotta,
    },

    descriptionSection: {
        marginTop: 28,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 10,
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        lineHeight: 23,
    },

    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 35,
        marginBottom: 20,
    },

    footerText: {
        fontSize: 13,
        color: COLORS.gray,
        marginLeft: 8,
    },

    loadingContainer: {
        flex: 1,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
    },

    loadingText: {
        color: COLORS.gray,
        marginTop: 12,
        fontSize: 14,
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