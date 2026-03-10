import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { FilterType } from "../types/task";

interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  currentFilter,
  onFilterChange,
  counts,
}) => {
  const tabs: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "active", label: "Active", count: counts.active },
    { key: "completed", label: "Completed", count: counts.completed },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[styles.tab, currentFilter === tab.key && styles.tabActive]}
          onPress={() => onFilterChange(tab.key)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              currentFilter === tab.key && styles.tabTextActive,
            ]}
          >
            {tab.label}
          </Text>
          <View
            style={[
              styles.badge,
              currentFilter === tab.key && styles.badgeActive,
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                currentFilter === tab.key && styles.badgeTextActive,
              ]}
            >
              {tab.count}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
    gap: 6,
  },
  tabActive: {
    backgroundColor: "#6366f1",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#6b7280",
  },
  tabTextActive: {
    color: "#fff",
  },
  badge: {
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  badgeActive: {
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
  },
  badgeTextActive: {
    color: "#fff",
  },
});
