import { Pressable, Text } from 'react-native';

interface ButtonProps {
  title: string;
  onPress?: () => void;
}

export function Button({ title, onPress }: ButtonProps) {
  return (
    <Pressable
      className="rounded-lg bg-blue-600 px-4 py-2"
      onPress={onPress}
    >
      <Text className="text-center font-semibold text-white">{title}</Text>
    </Pressable>
  );
}
