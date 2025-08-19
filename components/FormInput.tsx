import { Input, Text, XStack } from "tamagui";
import { FC, useState } from "react";
import { Eye, EyeOff } from "@tamagui/lucide-icons";

interface FormInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric";
  error?: string | null;
}

export const FormInput: FC<FormInputProps> = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <XStack
        justify="center"
        items="center"
        bg="#ffffff"
        borderWidth={1}
        borderColor="#cccccc"
        borderTopLeftRadius={8}
        borderTopRightRadius={8}
        borderBottomLeftRadius={8}
        borderBottomRightRadius={8}
        p={4}
      >
        <Input
          flex={1}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#999999"
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          bg="transparent"
          color="#111111"
          p={12}
          borderWidth={0}
        />

        {secureTextEntry && (
          <XStack
            onPress={() => setShowPassword(!showPassword)}
            px={8}
          >
            {showPassword ? (
              <EyeOff size={20} color="#11111182" />
            ) : (
              <Eye size={20} color="#11111182" />
            )}
          </XStack>
        )}
      </XStack>

      {error && (
        <Text color="red" fontSize={14} text="center" mt={10}>
          {error}
        </Text>
      )}
    </>
  );
};
