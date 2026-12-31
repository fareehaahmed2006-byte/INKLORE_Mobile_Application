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

import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function ExploreScreen() {

    const router = useRouter();

    const [artworks, setArtworks] = useState([]);
    const [savedIds, setSavedIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const categories = [
        { name: "Nature", icon: "leaf-outline" },
        { name: "Animals", icon: "paw-outline" },
        { name: "Flowers", icon: "flower-outline" },
        { name: "Buildings", icon: "business-outline" },
        { name: "Sketch", icon: "pencil-outline" },
        { name: "Objects", icon: "cube-outline" },
    ];

    const fetchArtworks = async () => {

        try {
            setLoading(true);

            const { data, error } = await supabase
                .from("artworks")
                .select(`
                    id,
                    title,
                    image_url,
                    category,
                    profiles (
                        full_name
                    )
                `)
                .order("created_at", { ascending: false });

            if (error) {
                throw error;
            }

            setArtworks(data || []);

            const {
                data: { user }
            } = await supabase.auth.getUser();

            if (user) {

                const { data: savedData, error: savedError } =
                    await supabase
                        .from("saved_artworks")
                        .select("artwork_id")
                        .eq("user_id", user.id);

                if (savedError) {
                    throw savedError;
                }

                setSavedIds(
                    (savedData || []).map(item => item.artwork_id)
                );
            }

        } catch (error) {

            console.log("Explore loading error:", error.message);

            Alert.alert(
                "Error",
                "Could not load artworks. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchArtworks();
        }, [])
    );

    // FILTER ARTWORKS BY CATEGORY
    const filteredArtworks = selectedCategory
        ? artworks.filter(
            artwork =>
                artwork.category?.toLowerCase() ===
                selectedCategory.toLowerCase()
        )
        : artworks;

    // SELECT CATEGORY
    const handleCategoryPress = (categoryName) => {
        setSelectedCategory(previous =>
            previous === categoryName ? null : categoryName
        );
    };

    // SHOW ALL ARTWORKS
    const showAllArtworks = () => {
        setSelectedCategory(null);
    };

    const toggleSave = async (artworkId) => {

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

            const isSaved = savedIds.includes(artworkId);

            if (isSaved) {

                const { error } = await supabase
                    .from("saved_artworks")
                    .delete()
                    .eq("user_id", user.id)
                    .eq("artwork_id", artworkId);

                if (error) {
                    throw error;
                }

                setSavedIds(previous =>
                    previous.filter(id => id !== artworkId)
                );

            } else {

                const { error } = await supabase
                    .from("saved_artworks")
                    .insert({
                        user_id: user.id,
                        artwork_id: artworkId
                    });

                if (error) {
                    throw error;
                }

                setSavedIds(previous => [
                    ...previous,
                    artworkId
                ]);
            }

        } catch (error) {

            console.log("Save artwork error:", error.message);

            Alert.alert(
                "Error",
                error.message || "Could not update saved artwork."
            );
        }
    };

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.heading}>Explore</Text>

                <Text style={styles.subtitle}>
                    Discover art, creativity and inspiration.
                </Text>
            </View>

            {/* SEARCH */}
            <TouchableOpacity
                style={styles.searchContainer}
                activeOpacity={0.8}
                onPress={() => router.push("/search")}
            >
                <Ionicons
                    name="search-outline"
                    size={21}
                    color={COLORS.gray}
                />

                <Text style={styles.searchInput}>
                    Search artworks or artists...
                </Text>
            </TouchableOpacity>

            {/* CATEGORIES */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Explore Categories
                </Text>
            </View>

            <View style={styles.categoryContainer}>

                {categories.map((category) => (

                    <TouchableOpacity
                        key={category.name}
                        style={[
                            styles.categoryCard,
                            selectedCategory === category.name &&
                            styles.selectedCategoryCard
                        ]}
                        onPress={() =>
                            handleCategoryPress(category.name)
                        }
                        activeOpacity={0.8}
                    >

                        <View style={[
                            styles.iconContainer,
                            selectedCategory === category.name &&
                            styles.selectedIconContainer
                        ]}>
                            <Ionicons
                                name={category.icon}
                                size={27}
                                color={COLORS.terracotta}
                            />
                        </View>

                        <Text style={[
                            styles.categoryName,
                            selectedCategory === category.name &&
                            styles.selectedCategoryName
                        ]}>
                            {category.name}
                        </Text>

                        <Ionicons
                            name={
                                selectedCategory === category.name
                                    ? "checkmark-circle"
                                    : "chevron-forward"
                            }
                            size={18}
                            color={COLORS.terracotta}
                        />

                    </TouchableOpacity>

                ))}

            </View>

            {/* ARTWORK SECTION HEADER */}
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>
                        {selectedCategory
                            ? `${selectedCategory} Artworks`
                            : "Trending Artwork"}
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        {selectedCategory
                            ? "Discover artworks in this category."
                            : "Art everyone is loving."}
                    </Text>
                </View>

                {selectedCategory ? (
                    <TouchableOpacity onPress={showAllArtworks}>
                        <Text style={styles.seeAll}>See all</Text>
                    </TouchableOpacity>
                ) : (
                    <Text style={styles.seeAll}>
                        {artworks.length} Artworks
                    </Text>
                )}
            </View>

            {/* ARTWORK CARDS */}
            {loading ? (

                <ActivityIndicator
                    size="large"
                    color={COLORS.terracotta}
                    style={{ marginVertical: 35 }}
                />

            ) : filteredArtworks.length === 0 ? (

                <Text style={styles.emptyText}>
                    {selectedCategory
                        ? `No artworks available in ${selectedCategory} yet.`
                        : "No artworks available yet."}
                </Text>

            ) : (

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.artworkList}
                >

                    {filteredArtworks.map((artwork) => (

                        <View
                            key={artwork.id}
                            style={styles.artworkCard}
                        >

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() =>
                                    router.push(`/artwork/${artwork.id}`)
                                }
                            >

                                <Image
                                    source={{ uri: artwork.image_url }}
                                    style={styles.artworkImage}
                                />

                                <View style={styles.artworkInfo}>

                                    <Text
                                        style={styles.artworkTitle}
                                        numberOfLines={1}
                                    >
                                        {artwork.title}
                                    </Text>

                                    <Text style={styles.artistName}>
                                        By {artwork.profiles?.full_name || "Artist"}
                                    </Text>

                                </View>

                            </TouchableOpacity>

                            {/* SAVE BUTTON */}
                            <TouchableOpacity
                                style={styles.heartButton}
                                onPress={() => toggleSave(artwork.id)}
                            >
                                <Ionicons
                                    name={
                                        savedIds.includes(artwork.id)
                                            ? "heart"
                                            : "heart-outline"
                                    }
                                    size={22}
                                    color={COLORS.terracotta}
                                />
                            </TouchableOpacity>

                        </View>

                    ))}

                </ScrollView>

            )}

            {/* INSPIRATION BANNER */}
            <View style={styles.banner}>

                <Ionicons
                    name="color-palette-outline"
                    size={30}
                    color={COLORS.terracotta}
                />

                <Text style={styles.bannerTitle}>
                    Find Your Inspiration
                </Text>

                <Text style={styles.bannerText}>
                    Every artwork begins with an idea.
                    Explore, discover and create.
                </Text>

            </View>

            <View style={{ height: 30 }} />

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
    },

    header: {
        paddingHorizontal: 22,
        paddingTop: 55,
        marginBottom: 22,
    },

    heading: {
        fontSize: 30,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        marginTop: 7,
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        marginHorizontal: 22,
        paddingHorizontal: 15,
        height: 52,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 30,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: COLORS.dark,
    },

    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 22,
        marginBottom: 15,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    sectionSubtitle: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5,
    },

    categoryContainer: {
        marginHorizontal: 22,
        marginBottom: 30,
    },

    categoryCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 13,
        marginBottom: 11,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    selectedCategoryCard: {
        backgroundColor: COLORS.beige,
        borderColor: COLORS.terracotta,
        borderWidth: 1.5,
    },

    iconContainer: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    selectedIconContainer: {
        backgroundColor: COLORS.white,
    },

    categoryName: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
    },

    selectedCategoryName: {
        color: COLORS.terracotta,
        fontWeight: "bold",
    },

    seeAll: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.terracotta,
    },

    artworkList: {
        paddingHorizontal: 22,
        paddingBottom: 15,
    },

    artworkCard: {
        width: 185,
        backgroundColor: COLORS.white,
        borderRadius: 13,
        overflow: "hidden",
        marginRight: 15,
        position: "relative",
    },

    artworkImage: {
        width: "100%",
        height: 145,
    },

    artworkInfo: {
        padding: 12,
    },

    artworkTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    artistName: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5,
    },

    heartButton: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: COLORS.white,
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: "center",
        alignItems: "center",
    },

    emptyText: {
        textAlign: "center",
        color: COLORS.gray,
        marginVertical: 35,
        marginHorizontal: 22,
        fontSize: 14,
    },

    banner: {
        marginHorizontal: 22,
        marginTop: 15,
        padding: 22,
        backgroundColor: COLORS.beige,
        borderRadius: 15,
        alignItems: "center",
    },

    bannerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.terracotta,
        marginTop: 10,
    },

    bannerText: {
        fontSize: 13,
        color: COLORS.dark,
        textAlign: "center",
        lineHeight: 20,
        marginTop: 7,
    },

});