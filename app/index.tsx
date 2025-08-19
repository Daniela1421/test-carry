import { useState, useEffect } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { YStack, Stack, Input, Button, Text } from "tamagui";
import { useAuthStore } from "../store/authStore";
import { useRouter } from "expo-router";
import { GoogleLoginButton } from "components/GoogleLoginButton";
import { FormInput } from "components/FormInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error, user } = useAuthStore();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleLogin = async () => {
    await login(email, password);
  };

  useEffect(() => {
    if (user) {
      router.push("/home");
    }
  }, [user]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      <ScrollView
        contentContainerStyle={{ 
          flexGrow: 1, 
          justifyContent: "center", 
          paddingTop: insets.top,    
          paddingBottom: insets.bottom,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <YStack
          flex={1}
          justify="center"
          items="center"
          bg="#f2f2f2"
          p={24}
        >
          <Text
            fontSize={36}
            fontWeight="700"
            mb={32}
            color="#111111"
          >
            Iniciar Sesión
          </Text>

          <Stack space={16} width="100%" maxW={400}>
            <FormInput
              placeholder="Correo"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <FormInput
              value={password}
              onChangeText={setPassword}
              placeholder="Contraseña"
              secureTextEntry
              error={error}
            />
            <Button
              onPress={handleLogin}
              disabled={loading}
              bg="#007bff"
              borderTopLeftRadius={8}
              borderTopRightRadius={8}
              borderBottomLeftRadius={8}
              borderBottomRightRadius={8}
              pt={14}
              pb={10}
              mt={10}
            >
              <Text color="#ffffff" fontSize={16} fontWeight="600">
                {loading ? "Cargando..." : "Entrar"}
              </Text>
            </Button>
            <GoogleLoginButton
              onSuccess={(user) => {
                console.log("Usuario Google:", user);
                router.push("/home");
              }}
              onError={(err) => alert("Error al iniciar sesión con Google")}
            />
          </Stack>
        </YStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}


