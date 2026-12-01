import { Search } from "lucide-react-native";
import { View } from "react-native";
import { Icon } from "@/shared/components/ui/icon";
import { Input } from "@/shared/components/ui/input";

type SearchBarProps = { value: string; onChangeText: (value: string) => void; placeholder: string };

export function SearchBar({ value, onChangeText, placeholder }: SearchBarProps) {
  return (
    <View className="h-11 flex-row items-center gap-2 rounded-full border border-input bg-card px-4">
      <Icon as={Search} size={16} className="text-muted-foreground" />
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        className="h-11 flex-1 border-0 bg-transparent px-0 shadow-none"
      />
    </View>
  );
}
