import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { ClockIcon } from "@/assets/icons/clock-icon";
import { XIcon } from "@/assets/icons/x";
import { Colors } from "@/theme/colors";

type FilterPillItem =
  | string
  | {
      key?: string;
      label: string;
      count?: number;
    };

interface FilterPillProps {
  isVariantOne: boolean;
  pillsData: FilterPillItem[];
  onPillClick?: (pill: string) => void;
  onRemove?: (pill: string) => void;
  selectedKey?: string;
}

export const FilterPills: React.FC<FilterPillProps> = ({
  isVariantOne,
  pillsData,
  onPillClick,
  onRemove,
  selectedKey,
}) => {
  //   const { typography } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {pillsData.map((pill) => {
        const pillKey =
          typeof pill === "string" ? pill : (pill.key ?? pill.label);
        const pillLabel = typeof pill === "string" ? pill : pill.label;
        const pillCount = typeof pill === "string" ? undefined : pill.count;
        const isActive = selectedKey === pillKey;

        if (isVariantOne) {
          return (
            <TouchableOpacity
              key={pillKey}
              onPress={() => onPillClick?.(pillKey)}
              style={[
                styles.variantOnePill,
                isActive && styles.variantOnePillActive,
              ]}
            >
              <Text
                style={[
                  styles.variantOnePillText,
                  {
                    fontFamily: "xstoreSans",
                  },
                  isActive && styles.variantOnePillTextActive,
                ]}
              >
                {pillLabel}
                {typeof pillCount === "number" && ` (${pillCount})`}
              </Text>
            </TouchableOpacity>
          );
        }

        return (
          <View key={pillKey} style={styles.variantTwoPill}>
            <TouchableOpacity
              style={styles.variantTwoPillContent}
              onPress={() => onPillClick?.(pillKey)}
              activeOpacity={onPillClick ? 0.7 : 1}
            >
              <ClockIcon />
              <Text
                style={[
                  styles.variantTwoPillText,
                  {
                    fontFamily: "xstoreSans",
                    color: Colors.offBlack,
                  },
                ]}
              >
                {pillLabel}
              </Text>
            </TouchableOpacity>
            {onRemove ? (
              <TouchableOpacity
                onPress={(event) => {
                  event.stopPropagation();
                  onRemove(pillKey);
                }}
                style={styles.removeButton}
              >
                <XIcon />
              </TouchableOpacity>
            ) : (
              <View style={styles.removeButton}>
                <XIcon />
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 16,
  },
  // Variant One Styles
  variantOnePill: {
    flex: 1,
    alignItems: "center",
    gap: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.dravitGrey,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  variantOnePillActive: {
    backgroundColor: Colors.vividViolet,
    borderColor: Colors.vividViolet,
  },
  variantOnePillText: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: "500",
    color: Colors.offBlack,
  },
  variantOnePillTextActive: {
    color: Colors.white,
  },
  // Variant Two Styles
  variantTwoPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.dravitGrey,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  variantTwoPillContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  variantTwoPillText: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: "500",
    // whiteSpace: "nowrap",
  },
  removeButton: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
});
