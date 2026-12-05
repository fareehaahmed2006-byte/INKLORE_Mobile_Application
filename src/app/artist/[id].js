import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import COLORS from "../../constants/colors";

export default function ArtistProfileScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const artists = {
        1: {
            name: "Emma",
            bio: "Nature lover and passionate artist. I find inspiration in the little details of the world around me.",
            artworks: [
                {
                    id: 1,
                    title: "Morning Serenity",
                    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600"
                },
                {
                    id: 5,
                    title: "Into the Woods",
                    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
                }
            ]
        },

        2: {
            name: "Olivia",
            bio: "Inspired by mountains, landscapes and the beauty of nature.",
            artworks: [
                {
                    id: 3,
                    title: "Quiet Moments",
                    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
                },
                {
                    id: 6,
                    title: "Mountain Dreams",
                    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
                }
            ]
        },

        3: {
            name: "Sophia",
            bio: "I love capturing flowers, colours and beautiful little moments through art.",
            artworks: [
                {
                    id: 4,
                    title: "Nature's Beauty",
                    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
                },
                {
                    id: 7,
                    title: "Floral Beauty",
                    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
                }
            ]
        },

        4: {
            name: "Mia",
            bio: "A sketching enthusiast who enjoys exploring creativity through pencil and paper.",
            artworks: [
                {
                    id: 8,
                    title: "Pencil Sketch",
                    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
                }
            ]
        }
    };

    const artist = artists[id];

    if (!artist) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Artist not found.</Text>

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
                    <Text style={styles.avatarText}>
                        {artist.name.charAt(0)}
                    </Text>
                </View>

                <Text style={styles.artistName}>
                    {artist.name}
                </Text>

                <Text style={styles.artistRole}>
                    InkLore Artist
                </Text>

                <Text style={styles.bio}>
                    {artist.bio}
                </Text>

            </View>


            {/* ARTIST STATS */}
            <View style={styles.statsContainer}>

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>
                        {artist.artworks.length}
                    </Text>
                    <Text style={styles.statLabel}>Artworks</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>120</Text>
                    <Text style={styles.statLabel}>Followers</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>85</Text>
                    <Text style={styles.statLabel}>Following</Text>
                </View>

            </View>


            {/* ARTWORK GALLERY */}
            <View style={styles.gallerySection}>

                <Text style={styles.sectionTitle}>
                    Artworks by {artist.name}
                </Text>

                <View style={styles.artworkGrid}>

                    {artist.artworks.map((artwork) => (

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

                            <Text style={styles.artworkTitle}>
                                {artwork.title}
                            </Text>

                        </TouchableOpacity>

                    ))}

                </View>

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

    divider: {
        width: 1,
        height: 35,
        backgroundColor: COLORS.border,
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