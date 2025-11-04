import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Tabs } from "expo-router";
import { Image, ImageBackground, Text, View } from "react-native";
//New 
const Tabicon = ({ icon, label, focused }: any) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        className="flex flex-row w-full flex-1 min-w-[112px] 
                min-h-16 mt-5 justify-center items-center rounded-full overflow-hidden  "



      >
        <Image source={icon}
          tintColor="#151312" className="size-5"
        />
        <Text className="text-secondary text-base font-semibold ml-2">
          {label}

        </Text>

      </ImageBackground>

    )
  }
  else {
    return (
      <View className="items-center justify-center size-full mt-4 rounded-full">
        <Image source={icon} tintColor={"#A8B5DB"} className="size-5" />
      </View>
    )
  }
}
export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, 
      tabBarShowLabel:false,
      tabBarItemStyle:{
        width:"100%",
        height:"100%",
        alignItems:"center",
        justifyContent:"center"
      },
      tabBarStyle:{
        backgroundColor:"#0F0D23",
        borderRadius:50,
        marginHorizontal:20,
        marginBottom:36,
        height:52,
        position:"absolute",
        borderWidth:1,
        borderColor:"#0F0D23"
      }
    }}>
      <Tabs.Screen
        name="Home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <>
              <Tabicon
                icon={icons.home}
                label={"Home"}
                focused={focused}
              />

            </>)
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <>
              <Tabicon icon={icons.person} label={"profile"}
                focused={focused} />
            </>
          )


        }}
      />
      <Tabs.Screen
        name="Saved"
        options={{
          title: "Saved"
          , tabBarIcon: ({ focused }) => (
            <>
              <Tabicon icon={icons.save}
                label={"Saved"}
                focused={focused} />
            </>
          )

        }}
      />

      <Tabs.Screen
        name="Search"
        options={{
          title: "Search"
          , tabBarIcon: ({ focused }) => (
            <>
              <Tabicon
                icon={icons.search}
                label={"Search"}
                focused={focused} />
            </>)
        }} />
    </Tabs>
  );
}
