import React from 'react'
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native'
import { IncomingFile } from '../../hooks/useMobileTransfer'

type Props = {
  incomingFile: IncomingFile
  isDark: boolean
  onPress: () => void
}

export function BannerDeArchivoEntrante({ incomingFile, isDark, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.incomingBanner, { backgroundColor: isDark ? '#1a2e1a' : '#e8f5e9' }]}
      onPress={onPress}
    >
      <Text style={styles.incomingIcon}>📥</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.incomingTitle, { color: isDark ? '#81c784' : '#2e7d32' }]}>Archivo entrante desde la PC</Text>
        <Text style={[styles.incomingName, { color: isDark ? '#a5d6a7' : '#388e3c' }]} numberOfLines={1}>{incomingFile.name}</Text>
      </View>
      <Text style={styles.incomingAction}>Tocar</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  incomingBanner: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#4CAF50' },
  incomingIcon: { fontSize: 24, marginRight: 12 },
  incomingTitle: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  incomingName: { fontSize: 14, fontWeight: 'bold' },
  incomingAction: { color: '#4CAF50', fontWeight: 'bold', fontSize: 12, marginLeft: 8 }
})