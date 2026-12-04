import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import COLORS from "../../constants/colors";

export default function TabLayout() {

    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: COLORS.terracotta,
                tabBarInactiveTintColor: COLORS.gray,

                tabBarStyle: {
                    backgroundColor: COLORS.white,
                    height: 75,
                    paddingTop: 10,
                    paddingBottom: 10,
                    borderTopColor: COLORS.border,
                    borderTopWidth: 1,
                    elevation: 5,
                },

                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                },
            }}
        >

            {/* HOME */}
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            {/* EXPLORE */}
            <Tabs.Screen
                name="explore"
                options={{
                    title: "Explore",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="search-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            {/* UPLOAD */}
            <Tabs.Screen
                name="upload"
                options={{
                    title: "Upload",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="add-circle"
                            size={30}
                            color={color}
                        />
                    ),
                }}
            />

            {/* SAVED */}
            <Tabs.Screen
                name="saved"
                options={{
                    title: "Saved",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="heart-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            {/* PROFILE */}
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

        </Tabs>
    );
}