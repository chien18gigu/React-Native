import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingRow({ label, description, theme, scale, children }) {
  return (
    <View style={[styles.row, { borderBottomColor: theme.border }]}>
      <View style={styles.textCol}>
        <Text style={[styles.label, { color: theme.text, fontSize: 15 * scale }]}>
          {label}
        </Text>
        {description ? (
          <Text style={[styles.desc, { color: theme.subtext, fontSize: 12 * scale }]}>
            {description}
          </Text>
        ) : null}
      </View>
      <View style={styles.controlCol}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  textCol: {
    flex: 1,
  },
  label: {
    fontWeight: '700',
  },
  desc: {
    marginTop: 2,
    lineHeight: 17,
  },
  controlCol: {
    flexShrink: 0,
  },
});
