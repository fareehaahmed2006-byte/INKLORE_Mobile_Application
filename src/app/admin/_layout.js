import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View
} from "react-native";

import { supabase } from "../../lib/supabase";

export default function AdminLayout() {

    const router = useRouter();

    const [isChecking, setIsChecking] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {

        let active = true;

        const checkAdmin = async (userId) => {

            if (!userId) {
                if (active) {
                    setIsAdmin(false);
                    setIsChecking(false);
                    router.replace("/auth/login");
                }
                return;
            }

            const { data, error } = await supabase
                .from("profiles")
                .select("role")
                .eq("id", userId)
                .single();

            if (!active) return;

            if (error || data?.role !== "admin") {
                console.log("Admin access denied:", error?.message);

                setIsAdmin(false);
                setIsChecking(false);
                router.replace("/");
                return;
            }

            setIsAdmin(true);
            setIsChecking(false);
        };

        const initialize = async () => {

            const { data, error } = await supabase.auth.getUser();

            if (error) {
                if (active) {
                    setIsChecking(false);
                    router.replace("/auth/login");
                }
                return;
            }

            await checkAdmin(data.user?.id);
        };

        initialize();

        const { data: authListener } =
            supabase.auth.onAuthStateChange((_event, session) => {

                setTimeout(() => {
                    if (active) {
                        checkAdmin(session?.user?.id);
                    }
                }, 0);

            });

        return () => {
            active = false;
            authListener.subscription.unsubscribe();
        };

    }, []);

    if (isChecking) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#A65D48" />
                <Text style={styles.loadingText}>
                    Checking admin access...
                </Text>
            </View>
        );
    }

    if (!isAdmin) {
        return null;
    }

    return (
        <Stack
            screenOptions={{
                headerShown: false
            }}
        />
    );
}

const styles = StyleSheet.create({

    loadingContainer: {
        flex: 1,
        backgroundColor: "#F8F5F0",
        justifyContent: "center",
        alignItems: "center"
    },

    loadingText: {
        marginTop: 12,
        color: "#292722",
        fontSize: 14
    }

});