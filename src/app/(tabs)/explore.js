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
import COLORS from "../../constants/colors";

const categories = [
    "All",
    "Nature",
    "Animals",
    "Flowers",
    "Buildings",
    "Objects"
];

const artworks = [
    {
        id: 1,
        title: "Peaceful Landscape",
        artist: "Sarah Ahmed",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800"
    },
    {
        id: 2,
        title: "Little Moments",
        artist: "Ayesha Khan",
        category: "Animals",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800"
    },
    {
        id: 3,
        title: "Flower Study",
        artist: "Mariam Ali",
        category: "Flowers",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
    },
    {
        id: 4,
        title: "Quiet Architecture",
        artist: "Hiba Noor",
        category: "Buildings",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800"
    },
    {
        id: 5,
        title: "A Cup of Calm",
        artist: "Zara Malik",
        category: "Objects",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
    },
    {
        id: 6,
        title: "Into the Woods",
        artist: "Fatima Noor",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
    }
];

export default function ExploreScreen() {

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* HEADER */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.logo}>InkLore</Text>
                    <Text style={styles.tagline}>
                        DISCOVER SOMETHING BEAUTIFUL
                    </Text>
                </View>
            </View>

            {/* PAGE HEADING */}
            <View style={styles.headingContainer}>
                <Text style={styles.heading}>
                    Explore Art.
                </Text>

                <Text style={styles.description}>
                    Find inspiration in the creativity of others.
                </Text>
            </View>

            {/* SEARCH BAR */}
            <View style={styles.searchContainer}>
                <Ionicons
                    name="search-outline"
                    size={21}
                    color={COLORS.gray}
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search artworks or artists..."
                    placeholderTextColor={COLORS.gray}
                />
            </View>

            {/* CATEGORIES */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Browse Categories
                </Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryList}
            >
                {categories.map((category, index) => (
                    <TouchableOpacity
                        key={category}
                        style={[
                            styles.categoryButton,
                            index === 0 && styles.activeCategory
                        ]}
                    >
                        <Text
                            style={[
                                styles.categoryText,
                                index === 0 && styles.activeCategoryText
                            ]}
                        >
                            {category}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* ARTWORK SECTION */}
            <View style={styles.artworkHeading}>
                <View>
                    <Text style={styles.sectionTitle}>
                        Discover Artwork
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Creative work from our community
                    </Text>
                </View>
            </View>

            {/* ARTWORK GRID */}
            <View style={styles.artworkGrid}>

                {artworks.map((artwork) => (

                    <TouchableOpacity
                        key={artwork.id}
                        style={styles.artworkCard}
                        activeOpacity={0.85}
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

                            <Text style={styles.artworkCategory}>
                                {artwork.category}
                            </Text>
                        </View>

                    </TouchableOpacity>

                ))}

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
        paddingBottom: 20,
    },

    logo: {
        fontSize: 29,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    tagline: {
        fontSize: 8,
        letterSpacing: 1.5,
        color: COLORS.gray,
        marginTop: 3,
    },

    headingContainer: {
        paddingHorizontal: 22,
        marginTop: 12,
        marginBottom: 22,
    },

    heading: {
        fontSize: 32,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    description: {
        fontSize: 13,
        color: COLORS.gray,
        marginTop: 7,
    },

    searchContainer: {
        height: 52,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        marginHorizontal: 22,
        paddingHorizontal: 15,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 13,
        color: COLORS.dark,
    },

    sectionHeader: {
        marginTop: 28,
        marginBottom: 15,
        paddingHorizontal: 22,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    categoryList: {
        paddingHorizontal: 22,
        paddingBottom: 5,
    },

    categoryButton: {
        paddingHorizontal: 19,
        paddingVertical: 10,
        backgroundColor: COLORS.white,
        borderRadius: 22,
        marginRight: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
    },

    activeCategory: {
        backgroundColor: COLORS.terracotta,
        borderColor: COLORS.terracotta,
    },

    categoryText: {
        fontSize: 12,
        color: COLORS.dark,
        fontWeight: "600",
    },

    activeCategoryText: {
        color: COLORS.white,
    },

    artworkHeading: {
        paddingHorizontal: 22,
        marginTop: 30,
        marginBottom: 17,
    },

    sectionSubtitle: {
        fontSize: 12,
        color: COLORS.gray,
        marginTop: 5,
    },

    artworkGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        paddingHorizontal: 22,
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
        height: 145,
        backgroundColor: COLORS.beige,
    },

    artworkInfo: {
        padding: 11,
    },

    artworkTitle: {
        fontSize: 13,
        fontWeight: "bold",
        color: COLORS.dark,
    },

    artistName: {
        fontSize: 11,
        color: COLORS.gray,
        marginTop: 5,
    },

    artworkCategory: {
        fontSize: 10,
        color: COLORS.terracotta,
        marginTop: 8,
        fontWeight: "600",
    },

});