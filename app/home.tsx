import { YStack, Button, Text, Stack } from "tamagui";
import { useAuthStore } from "store/authStore";
import { useRouter } from "expo-router";
import { UserLocationMap } from "components/UserLocationMap";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  return (
    <YStack
      flex={1}
      bg="#f9f9f9"
      px={20}
      pt={insets.top + 16}
      pb={insets.bottom + 16}
    >
      <YStack mb={20} items="center">
        <Text fontSize={26} fontWeight="700" color="#111111" text="center">
          Bienvenido
        </Text>
        <Text fontSize={16} color="#555">
          {user?.email}
        </Text>
      </YStack>
      <YStack
        flex={1}
        mb={20}
        borderTopLeftRadius={12}
        borderTopRightRadius={12}
        borderBottomLeftRadius={12}
        borderBottomRightRadius={12}
        overflow="hidden"
        shadowColor="#000"
        shadowOpacity={0.1}
        shadowRadius={6}
      >
        <View style={{ flex: 1, width: "100%" }}>
          <UserLocationMap />
        </View>
      </YStack>
      <Stack space={16} width="100%" maxW={400} alignSelf="center">
        <Button
          onPress={handleLogout}
          bg="#007bff"
          pt={14}
          pb={10}
          borderTopLeftRadius={8}
          borderTopRightRadius={8}
          borderBottomLeftRadius={8}
          borderBottomRightRadius={8}
          pressStyle={{ bg: "#0056b3" }}
        >
          <Text color="#ffffff" fontSize={16} fontWeight="600">
            Cerrar sesión
          </Text>
        </Button>
      </Stack>
    </YStack>
  );
}
