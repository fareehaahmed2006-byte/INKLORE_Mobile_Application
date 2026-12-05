import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../../constants/colors";

export default function ExploreScreen() {

    const router = useRouter();

    const categories = [
        { name: "Nature", icon: "leaf-outline" },
        { name: "Animals", icon: "paw-outline" },
        { name: "Flowers", icon: "flower-outline" },
        { name: "Buildings", icon: "business-outline" },
        { name: "Sketch", icon: "pencil-outline" },
        { name: "Objects", icon: "cube-outline" },
    ];

    const artworks = [
        {
            title: "Into the Woods",
            artist: "By Emma",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
        },
        {
            title: "Mountain Dreams",
            artist: "By Olivia",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
        },
        {
            title: "Floral Beauty",
            artist: "By Sophia",
            image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
        },
        {
            title: "Pencil Sketch",
            artist: "By Mia",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
        },
    ];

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
                        style={styles.categoryCard}
                    >

                        <View style={styles.iconContainer}>
                            <Ionicons
                                name={category.icon}
                                size={27}
                                color={COLORS.terracotta}
                            />
                        </View>

                        <Text style={styles.categoryName}>
                            {category.name}
                        </Text>

                        <Ionicons
                            name="chevron-forward"
                            size={16}
                            color={COLORS.gray}
                        />

                    </TouchableOpacity>

                ))}

            </View>


            {/* TRENDING */}
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>
                        Trending Artwork
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Art everyone is loving.
                    </Text>
                </View>

                <TouchableOpacity>
                    <Text style={styles.seeAll}>See all</Text>
                </TouchableOpacity>
            </View>


            {/* ARTWORK CARDS */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.artworkList}
            >

                {artworks.map((artwork, index) => (

                    <TouchableOpacity
                        key={index}
                        style={styles.artworkCard}
                        activeOpacity={0.8}
                        onPress={() => router.push(`/artwork/${index + 5}`)}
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
                                {artwork.artist}
                            </Text>
                        </View>

                    </TouchableOpacity>

                ))}

            </ScrollView>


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

    iconContainer: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    categoryName: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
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