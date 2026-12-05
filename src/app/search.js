import { useState } from "react";

import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../constants/colors";

export default function SearchScreen() {

    const router = useRouter();
    const [searchText, setSearchText] = useState("");

    const artworks = [
        {
            id: 5,
            title: "Into the Woods",
            artist: "Emma",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
        },
        {
            id: 6,
            title: "Mountain Dreams",
            artist: "Olivia",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
        },
        {
            id: 7,
            title: "Floral Beauty",
            artist: "Sophia",
            category: "Flowers",
            image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
        },
        {
            id: 8,
            title: "Pencil Sketch",
            artist: "Mia",
            category: "Sketch",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
        }
    ];

    const filteredArtworks = artworks.filter((artwork) =>
        artwork.title.toLowerCase().includes(searchText.toLowerCase()) ||
        artwork.artist.toLowerCase().includes(searchText.toLowerCase()) ||
        artwork.category.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <View style={styles.container}>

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

                <Text style={styles.headerTitle}>Search</Text>

                <View style={{ width: 42 }} />

            </View>


            {/* SEARCH INPUT */}
            <View style={styles.searchContainer}>

                <Ionicons
                    name="search-outline"
                    size={21}
                    color={COLORS.gray}
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search artworks, artists or categories..."
                    placeholderTextColor={COLORS.gray}
                    value={searchText}
                    onChangeText={setSearchText}
                />

                {searchText.length > 0 && (
                    <TouchableOpacity
                        onPress={() => setSearchText("")}
                    >
                        <Ionicons
                            name="close-circle"
                            size={20}
                            color={COLORS.gray}
                        />
                    </TouchableOpacity>
                )}

            </View>


            {/* RESULTS */}
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.resultsContainer}
            >

                <Text style={styles.sectionTitle}>
                    {searchText ? "Search Results" : "Discover Artwork"}
                </Text>

                {filteredArtworks.length > 0 ? (

                    <View style={styles.artworkGrid}>

                        {filteredArtworks.map((artwork) => (

                            <TouchableOpacity
                                key={artwork.id}
                                style={styles.artworkCard}
                                activeOpacity={0.8}
                                onPress={() => router.push(`/artwork/${artwork.id}`)}
                            >

                                <Image
                                    source={{ uri: artwork.image }}
                                    style={styles.artworkImage}
                                />

                                <View style={styles.artworkInfo}>

                                    <Text style={styles.artworkTitle}>
                                        {artwork.title}
                                    </Text>

                                    <Text style={styles.artistName}>
                                        By {artwork.artist}
                                    </Text>

                                    <Text style={styles.category}>
                                        {artwork.category}
                                    </Text>

                                </View>

                            </TouchableOpacity>

                        ))}

                    </View>

                ) : (

                    <View style={styles.emptyContainer}>

                        <Ionicons
                            name="search-outline"
                            size={45}
                            color={COLORS.gray}
                        />

                        <Text style={styles.emptyTitle}>
                            No artworks found
                        </Text>

                        <Text style={styles.emptyText}>
                            Try searching with another title, artist or category.
                        </Text>

                    </View>

                )}

            </ScrollView>

        </View>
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
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        marginHorizontal: 22,
        paddingHorizontal: 15,
        height: 53,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: 15,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 14,
        color: COLORS.dark,
    },

    resultsContainer: {
        paddingHorizontal: 22,
        paddingBottom: 30,
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: COLORS.dark,
        marginBottom: 17,
        marginTop: 10,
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
        marginBottom: 17,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    artworkImage: {
        width: "100%",
        height: 135,
    },

    artworkInfo: {
        padding: 11,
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

    category: {
        fontSize: 11,
        color: COLORS.terracotta,
        marginTop: 6,
        fontWeight: "600",
    },

    emptyContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 30,
        paddingTop: 80,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.dark,
        marginTop: 15,
    },

    emptyText: {
        fontSize: 13,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 20,
        marginTop: 8,
    },

});