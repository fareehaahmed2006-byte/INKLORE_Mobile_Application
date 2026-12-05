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

export default function ArtworkDetailsScreen() {

    const router = useRouter();
    const { id } = useLocalSearchParams();

    const artworks = {
        1: {
            title: "The Beauty of Nature",
            artist: "Emma",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
            description: "A beautiful glimpse of nature, capturing the peaceful charm of the outdoors."
        },
        2: {
            title: "Morning Serenity",
            artist: "Emma",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
            description: "A peaceful natural scene inspired by the beauty of an early morning."
        },
        3: {
            title: "Quiet Moments",
            artist: "Olivia",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
            description: "A quiet forest scene that celebrates the calm and beauty of nature."
        },
        4: {
            title: "Nature's Beauty",
            artist: "Sophia",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
            description: "An inspiring landscape filled with natural beauty and peaceful scenery."
        },
        5: {
            title: "Into the Woods",
            artist: "Emma",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
            description: "Explore the peaceful atmosphere of a beautiful woodland landscape."
        },
        6: {
            title: "Mountain Dreams",
            artist: "Olivia",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
            description: "A stunning mountain landscape that inspires creativity and wonder."
        },
        7: {
            title: "Floral Beauty",
            artist: "Sophia",
            category: "Flowers",
            image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
            description: "A celebration of flowers, delicate details and natural colours."
        },
        8: {
            title: "Pencil Sketch",
            artist: "Mia",
            category: "Sketch",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900",
            description: "A creative piece celebrating the charm of traditional art and sketching."
        }
    };

    const artwork = artworks[id];

    if (!artwork) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Artwork not found.</Text>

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
                source={{ uri: artwork.image }}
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
                            {artwork.category}
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.heartButton}>
                        <Ionicons
                            name="heart-outline"
                            size={25}
                            color={COLORS.terracotta}
                        />
                    </TouchableOpacity>

                </View>


                {/* ARTIST */}
                <View style={styles.artistCard}>

                    <View style={styles.artistAvatar}>
                        <Text style={styles.avatarText}>
                            {artwork.artist.charAt(0)}
                        </Text>
                    </View>

                    <View style={styles.artistInfo}>
                        <Text style={styles.artistLabel}>
                            Created by
                        </Text>

                        <Text style={styles.artistName}>
                            {artwork.artist}
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.followButton}
                        onPress={() => {
                            const artistIds = {
                                Emma: 1,
                                Olivia: 2,
                                Sophia: 3,
                                Mia: 4
                            };

                            router.push(`/artist/${artistIds[artwork.artist]}`);
                        }}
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
                        {artwork.description}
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