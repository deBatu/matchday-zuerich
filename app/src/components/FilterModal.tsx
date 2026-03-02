import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { MatchType, SkillLevel, TeamFilters } from "@/types/firestore";
import { colors } from "@/theme/colors";

interface FilterModalProps {
  visible: boolean;
  filters: TeamFilters;
  onClose: () => void;
  onChange: (next: TeamFilters) => void;
}

const matchTypes: MatchType[] = ["5v5", "6v6", "8v8", "11v11"];
const skillLevels: SkillLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function FilterModal({
  visible,
  filters,
  onClose,
  onChange
}: FilterModalProps): JSX.Element {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.content}>
          <Text style={styles.title}>Filters</Text>
          <Text style={styles.label}>Match Type</Text>
          <View style={styles.row}>
            {matchTypes.map((type) => (
              <Pressable
                key={type}
                onPress={() => onChange({ ...filters, matchType: type })}
                style={[
                  styles.chip,
                  filters.matchType === type && styles.chipActive
                ]}
              >
                <Text style={styles.chipText}>{type}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Skill Level</Text>
          <View style={styles.row}>
            {skillLevels.map((level) => (
              <Pressable
                key={level}
                onPress={() => onChange({ ...filters, skillLevel: level })}
                style={[
                  styles.chip,
                  filters.skillLevel === level && styles.chipActive
                ]}
              >
                <Text style={styles.chipText}>{level}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>Apply</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end"
  },
  content: {
    backgroundColor: colors.surface,
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12
  },
  label: {
    color: colors.textSecondary,
    marginBottom: 8,
    marginTop: 10
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted
  },
  chipText: {
    color: colors.text
  },
  closeButton: {
    marginTop: 18,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center"
  },
  closeText: {
    color: "#031108",
    fontWeight: "700"
  }
});
