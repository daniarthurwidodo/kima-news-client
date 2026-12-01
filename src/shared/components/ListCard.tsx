import type { ReactNode } from "react";
import { Pressable } from "react-native";
import { Card, CardContent, CardTitle } from "@/shared/components/ui/card";

type ListCardProps = { title: string; onPress?: () => void; children?: ReactNode };

export function ListCard({ title, onPress, children }: ListCardProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? "button" : undefined}>
      <Card className="gap-0 py-4">
        <CardContent className="gap-1 px-4">
          <CardTitle className="font-nunito-bold text-base leading-6">{title}</CardTitle>
          {children}
        </CardContent>
      </Card>
    </Pressable>
  );
}
