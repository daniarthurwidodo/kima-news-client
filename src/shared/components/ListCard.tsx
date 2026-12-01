import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Card, CardContent, CardTitle } from "@/shared/components/ui/card";

type ListCardProps = { title: string; leading?: ReactNode; onPress?: () => void; children?: ReactNode };

export function ListCard({ title, leading, onPress, children }: ListCardProps) {
  const body = (
    <>
      <CardTitle className="font-nunito-bold text-base leading-6">{title}</CardTitle>
      {children}
    </>
  );
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? "button" : undefined}>
      <Card className="gap-0 py-4">
        {leading ? (
          <CardContent className="flex-row items-center gap-3 px-4">
            {leading}
            <View className="flex-1 gap-1">{body}</View>
          </CardContent>
        ) : (
          <CardContent className="gap-1 px-4">{body}</CardContent>
        )}
      </Card>
    </Pressable>
  );
}
