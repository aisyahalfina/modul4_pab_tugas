import React, { useRef, useState } from "react";
import { DrawerLayoutAndroid } from "react-native";
import { NativeBaseProvider, StatusBar } from "native-base";
import { GluestackUIProvider, Box } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";

import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";

const App = () => {
  const [page, setPage] = useState("list");
  const drawer = useRef(null);

  const changePage = (drawer, pageName) => {
    drawer.current.closeDrawer();
    setPage(pageName);
  };

  const navigationView = () => (
    <Box flex={1} bg="$black" p="$8">
      <Button text="List" onPress={() => changePage(drawer, "list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage(drawer, "article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
    </Box>
  );

  return (
    <GluestackUIProvider config={config}>
      <NativeBaseProvider>
        <DrawerLayoutAndroid
          ref={drawer}
          drawerWidth={300}
          drawerPosition="left"
          renderNavigationView={navigationView}
        >
          <StatusBar backgroundColor="#AA0002" barStyle="light-content" />
          <Box>
            <Header drawer={drawer} />
            {page === "list" ? <List /> : <Article />}
          </Box>
        </DrawerLayoutAndroid>
      </NativeBaseProvider>
    </GluestackUIProvider>
  );
};

export default App;
