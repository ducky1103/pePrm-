import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export const FilterOptions = ({ onSortChange, onYearFilter }) => {
  const [selectedSort, setSelectedSort] = useState(null);
  const [selectedYear, setSelectedYear] = useState("All");

  const years = ["All", "1986", "1988", "1997", "2001", "2004", "2008", "2013"];

  const selectSort = (type) => {
    setSelectedSort(type);
    onSortChange(type);
  };

  const selectYear = (year) => {
    setSelectedYear(year);
    onYearFilter(year);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Sắp xếp</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.button,
            selectedSort === "rating" && styles.activeButton,
          ]}
          onPress={() => selectSort("rating")}
        >
          <Text
            style={[
              styles.btnText,
              selectedSort === "rating" && styles.activeText,
            ]}
          >
            ⭐ Rating
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            selectedSort === "year" && styles.activeButton,
          ]}
          onPress={() => selectSort("year")}
        >
          <Text
            style={[
              styles.btnText,
              selectedSort === "year" && styles.activeText,
            ]}
          >
            📅 Năm
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Lọc theo năm</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 6 }}
      >
        {years.map((y) => (
          <TouchableOpacity
            key={y}
            style={[
              styles.yearChip,
              selectedYear === y && styles.yearChipActive,
            ]}
            onPress={() => selectYear(y)}
          >
            <Text
              style={[styles.yearText, selectedYear === y && styles.activeText]}
            >
              {y}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#21262d",
    backgroundColor: "#0d1117",
    paddingHorizontal: 12,
  },
  label: {
    fontSize: 14,
    color: "#cbd5e1",
    marginBottom: 6,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#161b22",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#21262d",
  },
  activeButton: {
    backgroundColor: "#facc15",
    borderColor: "#facc15",
  },
  btnText: {
    color: "#8b949e",
    fontWeight: "600",
  },
  activeText: {
    color: "#000",
    fontWeight: "700",
  },
  yearChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#161b22",
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#21262d",
  },
  yearChipActive: {
    backgroundColor: "#facc15",
    borderColor: "#facc15",
  },
  yearText: {
    color: "#8b949e",
    fontWeight: "500",
  },
});
