import React, { useEffect } from "react";
import { Button, Text, XStack } from "tamagui";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { auth } from "../services/firebaseConfig";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { Image } from "react-native";

WebBrowser.maybeCompleteAuthSession();

interface GoogleLoginButtonProps {
  onSuccess?: (user: any) => void;
  onError?: (error: any) => void;
}

export const GoogleLoginButton: React.FC<GoogleLoginButtonProps> = ({
  onSuccess,
  onError,
}) => {
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId:
      "997395027802-aa2uue8pri9ptuqgtd95g10p9eogo1k6.apps.googleusercontent.com",
    iosClientId:
      "997395027802-u1dmeq4i1bcb1ucmumjocuuvhqg19voo.apps.googleusercontent.com",
  });

  useEffect(() => {
    const signInWithGoogle = async () => {
      if (response?.type === "success") {
        try {
          const { id_token } = response.params;
          const credential = GoogleAuthProvider.credential(id_token);
          const userCredential = await signInWithCredential(auth, credential);
          onSuccess?.(userCredential.user);
        } catch (err) {
          console.error("Error login Google:", err);
          onError?.(err);
        }
      }
    };

    signInWithGoogle();
  }, [response]);

  return (
    <Button
      onPress={() => promptAsync()}
      disabled={!request}
      bg="#ffffff"
      borderColor="#dddddd"
      borderWidth={1}
      mt={10}
      px={16}
      py={12}
      borderTopLeftRadius={8}
      borderTopRightRadius={8}
      borderBottomLeftRadius={8}
      borderBottomRightRadius={8}
    >
      <XStack items="center" space={12}>
        <Image
          source={{
            uri: "https://i.pinimg.com/736x/16/8d/35/168d358d76fe4cc4d0a07672fa548053.jpg",
          }}
          style={{ width: 20, height: 20 }}
        />
        <Text color="#111111" fontWeight="600" fontSize={15}>
          Iniciar sesión con Google
        </Text>
      </XStack>
    </Button>
  );
};

