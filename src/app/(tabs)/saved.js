import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../../constants/colors";

export default function SavedScreen() {

    const router = useRouter();

    return (
        <View style={styles.container}>

            {/* Header */}
            <Text style={styles.smallHeading}>YOUR COLLECTION</Text>

            <Text style={styles.heading}>Saved Artwork</Text>

            <Text style={styles.subtitle}>
                A little collection of things that inspire you.
            </Text>

            {/* Empty State */}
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

            {/* Bottom Message */}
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

    bottomText: {
        color: COLORS.gray,
        fontSize: 12,
        textAlign: "center",
        marginBottom: 15,
    },

});
