import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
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
import COLORS from "../../constants/colors";
import { supabase } from "../../lib/supabase";

export default function HomeScreen() {

    const router = useRouter();

    const [artworks, setArtworks] = useState([]);
    const [loading, setLoading] = useState(true);

    const categories = [
        { name: "Nature", icon: "leaf-outline" },
        { name: "Animals", icon: "paw-outline" },
        { name: "Flowers", icon: "flower-outline" },
        { name: "Buildings", icon: "business-outline" },
        { name: "Sketch", icon: "pencil-outline" },
    ];

    // FETCH RECENT ARTWORKS FROM SUPABASE
    useFocusEffect(
        useCallback(() => {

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
                            created_at,
                            profiles(full_name)
                        `)
                        .order("created_at", { ascending: false })
                        .limit(10);

                    if (error) {
                        throw error;
                    }

                    setArtworks(data || []);

                } catch (error) {
                    console.log("Home artworks error:", error.message);
                    setArtworks([]);
                } finally {
                    setLoading(false);
                }
            };

            fetchArtworks();

        }, [])
    );

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* HEADER */}
            <View style={styles.header}>

                <View>
                    <Text style={styles.logo}>InkLore</Text>
                    <Text style={styles.logoSubtitle}>
                        A WORLD OF ART & INSPIRATION
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => router.push("/notifications")}
                >
                    <Ionicons
                        name="notifications-outline"
                        size={24}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

            </View>


            {/* WELCOME */}
            <View style={styles.welcomeSection}>

                <Text style={styles.greeting}>Hello, Artist!</Text>

                <Text style={styles.welcomeTitle}>
                    Discover something
                    {"\n"}
                    <Text style={styles.highlight}>beautiful today.</Text>
                </Text>

                <Text style={styles.welcomeDescription}>
                    Explore creativity, find inspiration and celebrate art.
                </Text>

            </View>


            {/* SEARCH BAR */}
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
                    Search artworks, artists...
                </Text>

            </TouchableOpacity>


            {/* FEATURED ARTWORK */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Featured Artwork</Text>

                <TouchableOpacity
                    onPress={() => router.push("/explore")}
                >
                    <Text style={styles.seeAll}>See all</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.featuredCard}
                activeOpacity={0.9}
                onPress={() => router.push("/artwork/1")}
            >

                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
                    }}
                    style={styles.featuredImage}
                />

                <View style={styles.featuredOverlay}>

                    <Text style={styles.featuredLabel}>
                        ART OF THE DAY
                    </Text>

                    <Text style={styles.featuredTitle}>
                        The Beauty of Nature
                    </Text>

                    <Text style={styles.featuredArtist}>
                        A little inspiration for your day.
                    </Text>

                </View>

                <TouchableOpacity style={styles.heartButton}>
                    <Ionicons
                        name="heart-outline"
                        size={21}
                        color={COLORS.white}
                    />
                </TouchableOpacity>

            </TouchableOpacity>


            {/* CATEGORIES */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Explore Categories</Text>

                <TouchableOpacity
                    onPress={() => router.push("/explore")}
                >
                    <Text style={styles.seeAll}>Explore</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.categoryContainer}>

                {categories.map((category) => (

                    <TouchableOpacity
                        key={category.name}
                        style={styles.categoryCard}
                        onPress={() => router.push("/explore")}
                    >

                        <View style={styles.categoryIcon}>
                            <Ionicons
                                name={category.icon}
                                size={25}
                                color={COLORS.terracotta}
                            />
                        </View>

                        <Text style={styles.categoryName}>
                            {category.name}
                        </Text>

                    </TouchableOpacity>

                ))}

            </View>


            {/* RECENT ARTWORK */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recently Inspired</Text>

                <TouchableOpacity
                    onPress={() => router.push("/explore")}
                >
                    <Text style={styles.seeAll}>See all</Text>
                </TouchableOpacity>
            </View>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color={COLORS.terracotta}
                    style={{ marginVertical: 30 }}
                />

            ) : artworks.length === 0 ? (

                <View style={styles.emptyContainer}>
                    <Ionicons
                        name="images-outline"
                        size={35}
                        color={COLORS.gray}
                    />

                    <Text style={styles.emptyText}>
                        No artworks available yet.
                    </Text>

                    <Text style={styles.emptySubtext}>
                        Be the first to share your creativity!
                    </Text>
                </View>

            ) : (

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.artworkList}
                >

                    {artworks.map((artwork) => (

                        <TouchableOpacity
                            key={artwork.id}
                            style={styles.artworkCard}
                            activeOpacity={0.8}
                            onPress={() =>
                                router.push(`/artwork/${artwork.id}`)
                            }
                        >

                            <Image
                                source={{ uri: artwork.image_url }}
                                style={styles.artworkImage}
                            />

                            <Text
                                style={styles.artworkTitle}
                                numberOfLines={1}
                            >
                                {artwork.title}
                            </Text>

                            <Text
                                style={styles.artworkArtist}
                                numberOfLines={1}
                            >
                                By {artwork.profiles?.full_name || "InkLore Artist"}
                            </Text>

                        </TouchableOpacity>

                    ))}

                </ScrollView>

            )}


            {/* BOTTOM MESSAGE */}
            <View style={styles.bottomMessage}>
                <Text style={styles.bottomMessageTitle}>
                    Every talent has a story.
                </Text>

                <Text style={styles.bottomMessageText}>
                    Let your creativity find its place at InkLore.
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

    header: {
        paddingHorizontal: 22,
        paddingTop: 55,
        paddingBottom: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    logo: {
        fontSize: 29,
        fontWeight: "bold",
        color: COLORS.terracotta,
        letterSpacing: 0.5,
    },

    logoSubtitle: {
        fontSize: 9,
        letterSpacing: 1.5,
        color: COLORS.gray,
        marginTop: 3,
    },

    notificationButton: {
        width: 45,
        height: 45,
        borderRadius: 25,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    welcomeSection: {
        paddingHorizontal: 22,
        marginTop: 15,
        marginBottom: 22,
    },

    greeting: {
        fontSize: 15,
        color: COLORS.terracotta,
        fontWeight: "600",
        marginBottom: 9,
    },

    welcomeTitle: {
        fontSize: 29,
        fontWeight: "bold",
        color: COLORS.dark,
        lineHeight: 38,
    },

    highlight: {
        color: COLORS.terracotta,
    },

    welcomeDescription: {
        fontSize: 14,
        color: COLORS.gray,
        marginTop: 10,
        lineHeight: 21,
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
        marginTop: 5,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    seeAll: {
        fontSize: 13,
        color: COLORS.terracotta,
        fontWeight: "600",
    },

    featuredCard: {
        marginHorizontal: 22,
        height: 210,
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 30,
    },

    featuredImage: {
        width: "100%",
        height: "100%",
        position: "absolute",
    },

    featuredOverlay: {
        flex: 1,
        justifyContent: "flex-end",
        padding: 20,
        backgroundColor: "rgba(0,0,0,0.30)",
    },

    featuredLabel: {
        color: COLORS.white,
        fontSize: 10,
        letterSpacing: 2,
        fontWeight: "bold",
        marginBottom: 7,
    },

    featuredTitle: {
        color: COLORS.white,
        fontSize: 23,
        fontWeight: "bold",
    },

    featuredArtist: {
        color: COLORS.white,
        fontSize: 13,
        marginTop: 5,
    },

    heartButton: {
        position: "absolute",
        top: 14,
        right: 14,
        backgroundColor: "rgba(0,0,0,0.35)",
        width: 38,
        height: 38,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },

    categoryContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginHorizontal: 22,
        marginBottom: 30,
    },

    categoryCard: {
        width: "48%",
        backgroundColor: COLORS.white,
        borderRadius: 13,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    categoryIcon: {
        width: 42,
        height: 42,
        backgroundColor: COLORS.lightGray,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },

    categoryName: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.dark,
    },

    artworkList: {
        paddingHorizontal: 22,
        paddingBottom: 10,
    },

    artworkCard: {
        width: 175,
        marginRight: 15,
        backgroundColor: COLORS.white,
        borderRadius: 13,
        overflow: "hidden",
        paddingBottom: 13,
    },

    artworkImage: {
        width: "100%",
        height: 135,
    },

    artworkTitle: {
        fontSize: 14,
        fontWeight: "bold",
        color: COLORS.dark,
        marginHorizontal: 11,
        marginTop: 10,
    },

    artworkArtist: {
        fontSize: 12,
        color: COLORS.gray,
        marginHorizontal: 11,
        marginTop: 4,
    },

    emptyContainer: {
        alignItems: "center",
        paddingVertical: 25,
        marginHorizontal: 22,
        backgroundColor: COLORS.white,
        borderRadius: 13,
    },

    emptyText: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
        marginTop: 10,
    },

    emptySubtext: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5,
    },

    bottomMessage: {
        marginHorizontal: 22,
        marginTop: 25,
        marginBottom: 35,
        padding: 22,
        backgroundColor: COLORS.beige,
        borderRadius: 15,
        alignItems: "center",
    },

    bottomMessageTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    bottomMessageText: {
        fontSize: 12,
        color: COLORS.dark,
        marginTop: 7,
        textAlign: "center",
    },

});