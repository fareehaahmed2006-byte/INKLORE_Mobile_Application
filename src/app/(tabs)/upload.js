import { StyleSheet, Text, View } from "react-native";
import COLORS from "../../constants/colors";

export default function UploadScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Upload Artwork</Text>
            <Text style={styles.description}>
                Share your creativity with InkLore.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        justifyContent: "center",
        alignItems: "center",
    },

    heading: {
        fontSize: 26,
        fontWeight: "bold",
        color: COLORS.terracotta,
    },

    description: {
        fontSize: 14,
        color: COLORS.gray,
        marginTop: 10,
    },
});