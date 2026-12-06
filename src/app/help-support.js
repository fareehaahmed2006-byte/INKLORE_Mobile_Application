import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import COLORS from "../constants/colors";

export default function HelpSupportScreen() {

    const router = useRouter();

    const faqs = [
        {
            question: "How do I upload my artwork?",
            answer: "Go to the Upload tab, enter your artwork details, select a category, and add your artwork."
        },
        {
            question: "How can I save an artwork?",
            answer: "Open an artwork and tap the save icon to add it to your Saved collection."
        },
        {
            question: "How do I edit my profile?",
            answer: "Open your Profile tab and select Edit Profile to update your information."
        },
        {
            question: "How can I report inappropriate content?",
            answer: "You can report content that does not follow InkLore's community guidelines."
        }
    ];

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons
                        name="arrow-back"
                        size={25}
                        color={COLORS.dark}
                    />
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Help & Support</Text>

                <View style={{ width: 25 }} />
            </View>

            {/* Introduction */}
            <View style={styles.intro}>
                <View style={styles.iconCircle}>
                    <Ionicons
                        name="help-buoy-outline"
                        size={35}
                        color={COLORS.terracotta}
                    />
                </View>

                <Text style={styles.title}>How can we help?</Text>

                <Text style={styles.subtitle}>
                    Find answers to common questions about using InkLore.
                </Text>
            </View>

            {/* FAQs */}
            <Text style={styles.sectionTitle}>
                Frequently Asked Questions
            </Text>

            {faqs.map((faq, index) => (
                <View style={styles.faqCard} key={index}>
                    <Text style={styles.question}>
                        {faq.question}
                    </Text>

                    <Text style={styles.answer}>
                        {faq.answer}
                    </Text>
                </View>
            ))}

            {/* Contact Support */}
            <View style={styles.contactCard}>
                <Ionicons
                    name="mail-outline"
                    size={30}
                    color={COLORS.terracotta}
                />

                <Text style={styles.contactTitle}>
                    Still need help?
                </Text>

                <Text style={styles.contactText}>
                    Have a question or facing an issue?
                    Our support team is here to help.
                </Text>

                <Text style={styles.supportNote}>
                    Support contact details will be provided here.
                </Text>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    InkLore | Every Talent Has a Story
                </Text>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.cream,
        paddingHorizontal: 20
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 55,
        marginBottom: 25
    },

    headerTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: COLORS.dark
    },

    intro: {
        alignItems: "center",
        marginBottom: 30
    },

    iconCircle: {
        width: 75,
        height: 75,
        borderRadius: 40,
        backgroundColor: COLORS.lightGray,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15
    },

    title: {
        fontSize: 25,
        fontWeight: "700",
        color: COLORS.dark,
        marginBottom: 8
    },

    subtitle: {
        fontSize: 14,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 21
    },

    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: COLORS.dark,
        marginBottom: 15
    },

    faqCard: {
        backgroundColor: COLORS.white,
        borderRadius: 14,
        padding: 17,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.border
    },

    question: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.dark,
        marginBottom: 8
    },

    answer: {
        fontSize: 13,
        color: COLORS.gray,
        lineHeight: 20
    },

    contactCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 22,
        alignItems: "center",
        marginTop: 18,
        borderWidth: 1,
        borderColor: COLORS.border
    },

    contactTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: COLORS.dark,
        marginTop: 12,
        marginBottom: 8
    },

    contactText: {
        fontSize: 13,
        color: COLORS.gray,
        textAlign: "center",
        lineHeight: 20
    },

    supportNote: {
        fontSize: 12,
        color: COLORS.terracotta,
        textAlign: "center",
        marginTop: 12
    },

    footer: {
        alignItems: "center",
        marginTop: 30,
        marginBottom: 35
    },

    footerText: {
        fontSize: 12,
        color: COLORS.gray
    }

});