import { useState } from "react";
import { View } from "react-native";
import { avatarBackgroundOf, initialsOf } from "@/screens/contacts/models/avatar";
import { Image } from "@/shared/components/ui/image";
import { Text } from "@/shared/components/ui/text";
import { resolveImageUrl } from "@/shared/lib/imageUrl";
import { cn } from "@/shared/lib/utils";

type ContactAvatarProps = { name: string; photoUrl: string | null };

// Decorative: the card already reads the name, so the avatar is hidden from screen readers.
export function ContactAvatar({ name, photoUrl }: ContactAvatarProps) {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const shownPhotoUrl = photoUrl && photoUrl !== failedPhotoUrl ? photoUrl : null;

  return (
    <View testID="contact-avatar" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {shownPhotoUrl ? (
        <Image testID="contact-photo" source={{ uri: resolveImageUrl(shownPhotoUrl) }} className="h-12 w-12 rounded-full"
          onError={() => setFailedPhotoUrl(shownPhotoUrl)} />
      ) : (
        <View className={cn("h-12 w-12 items-center justify-center rounded-full", avatarBackgroundOf(name))}>
          <Text className="font-nunito-bold text-base text-avatar-foreground">{initialsOf(name)}</Text>
        </View>
      )}
    </View>
  );
}
