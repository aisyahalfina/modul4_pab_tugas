import React from "react";
import { Pressable } from "react-native";
import { Box, HStack, Image } from "@gluestack-ui/themed";

const Header = (props) => {
    return (
        <Box bg="#AA0002" px="$4" py="$3">
            <HStack justifyContent="space-between" alignItems="center">
                {/* Tombol Menu */}
                <Pressable onPress={() => props.drawer.current.openDrawer()}>
                    <Image
                        source={require("../assets/menu.png")}
                        alt="menu"
                        w={18}
                        h={18}
                        resizeMode="contain"
                    />
                </Pressable>

                {/* Ikon Sosial */}
                <HStack space="$1" alignItems="center" justifyContent="center">
                    <Image
                        source={require("../assets/facebook.png")}
                        alt="facebook"
                        w={36}
                        h={16}
                        resizeMode="contain"
                    />
                    <Image
                        source={require("../assets/youtube.png")}
                        alt="youtube"
                        w={36}
                        h={16}
                        resizeMode="contain"
                    />
                    <Image
                        source={require("../assets/twitter.png")}
                        alt="twitter"
                        w={36}
                        h={16}
                        resizeMode="contain"
                    />
                    <Image
                        source={require("../assets/search.png")}
                        alt="search"
                        w={36}
                        h={16}
                        resizeMode="contain"
                    />
                </HStack>
            </HStack>
        </Box>
    );
};

export default Header;
